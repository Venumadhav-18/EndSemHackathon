import { useEffect, useState } from "react";
import api, { errMsg } from "../../api";
import { useAuth } from "../../auth";
import { Badge, Loading, date, toast } from "../../ui";

export default function Users() {
  const { user } = useAuth();
  const [rows, setRows] = useState(null);
  const load = () => api.get("/api/users").then((r) => setRows(r.data)).catch((e) => { toast(errMsg(e), "err"); setRows([]); });
  useEffect(() => { load(); }, []);

  const del = async (u) => {
    if (!confirm(`Delete user ${u.email}?`)) return;
    try { await api.delete(`/api/users/${u.id}`); toast("User deleted"); load(); }
    catch (e) { toast(errMsg(e), "err"); }
  };

  if (!rows) return <Loading />;
  return (
    <>
      <h1>Users</h1>
      <table className="card">
        <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Created</th><th></th></tr></thead>
        <tbody>
          {rows.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td><td>{u.name}</td><td>{u.email}</td><td><Badge s={u.role} /></td><td>{date(u.createdAt)}</td>
              <td className="actions">{u.id !== user.userId && <button className="danger" onClick={() => del(u)}>Delete</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
