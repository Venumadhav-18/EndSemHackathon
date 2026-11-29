import { useEffect, useState } from "react";
import api, { errMsg } from "../../api";
import { Badge, Loading, money, toast } from "../../ui";

const blank = { name: "", description: "", price: "", durationInDays: 30, active: true };

export default function ManagePlans() {
  const [plans, setPlans] = useState(null);
  const [f, setF] = useState(blank);
  const [editId, setEditId] = useState(null);

  const load = () => api.get("/api/plans").then((r) => setPlans(r.data)).catch((e) => { toast(errMsg(e), "err"); setPlans([]); });
  useEffect(() => { load(); }, []);

  const save = async (e) => {
    e.preventDefault();
    const body = { ...f, price: Number(f.price), durationInDays: Number(f.durationInDays) };
    try {
      if (editId) await api.put(`/api/plans/${editId}`, body); else await api.post("/api/plans", body);
      toast(editId ? "Plan updated" : "Plan created");
      setF(blank); setEditId(null); load();
    } catch (err) { toast(errMsg(err), "err"); }
  };

  const edit = (p) => {
    setEditId(p.id);
    setF({ name: p.name, description: p.description || "", price: p.price, durationInDays: p.durationInDays, active: p.active });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const del = async (p) => {
    if (!confirm(`Delete plan ${p.name}?`)) return;
    try { await api.delete(`/api/plans/${p.id}`); toast("Plan deleted"); load(); }
    catch (e) { toast(errMsg(e), "err"); }
  };

  if (!plans) return <Loading />;
  return (
    <>
      <h1>Manage plans</h1>
      <form className="card form row" onSubmit={save}>
        <label>Name<input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label>Price (₹)<input type="number" required min="0.01" step="0.01" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} /></label>
        <label>Duration (days)<input type="number" required min="1" value={f.durationInDays} onChange={(e) => setF({ ...f, durationInDays: e.target.value })} /></label>
        <label className="wide">Description<input value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></label>
        <label className="check"><input type="checkbox" checked={f.active} onChange={(e) => setF({ ...f, active: e.target.checked })} /> Active</label>
        <div className="actions">
          <button>{editId ? "Update plan" : "Add plan"}</button>
          {editId && <button type="button" className="ghost" onClick={() => { setEditId(null); setF(blank); }}>Cancel edit</button>}
        </div>
      </form>
      <table className="card">
        <thead><tr><th>ID</th><th>Name</th><th>Price</th><th>Days</th><th>Description</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {plans.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td><td>{p.name}</td><td>{money(p.price)}</td><td>{p.durationInDays}</td><td>{p.description}</td>
              <td><Badge s={p.active ? "ACTIVE" : "CANCELLED"} /></td>
              <td className="actions"><button onClick={() => edit(p)}>Edit</button><button className="danger" onClick={() => del(p)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
