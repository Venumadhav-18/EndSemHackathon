import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { errMsg } from "../api";
import { Empty, Loading, money, toast } from "../ui";

export default function Plans() {
  const nav = useNavigate();
  const [plans, setPlans] = useState(null);
  const [auto, setAuto] = useState({});
  const [busy, setBusy] = useState(null);

  useEffect(() => {
    api.get("/api/plans").then((r) => setPlans(r.data)).catch((e) => { toast(errMsg(e), "err"); setPlans([]); });
  }, []);

  const subscribe = async (p) => {
    setBusy(p.id);
    try {
      await api.post("/api/subscriptions/activate", { planId: p.id, autoRenew: !!auto[p.id] });
      toast(`Subscribed to ${p.name}`);
      nav("/subscriptions");
    } catch (e) { toast(errMsg(e), "err"); }
    finally { setBusy(null); }
  };

  if (!plans) return <Loading />;
  return (
    <>
      <h1>Choose a plan</h1>
      {plans.length === 0 ? <Empty text="No plans available." /> : (
        <div className="grid">
          {plans.map((p) => (
            <div key={p.id} className={`card plan ${p.active ? "" : "off"}`}>
              <h3>{p.name}</h3>
              <div className="price">{money(p.price)}<small> / {p.durationInDays} days</small></div>
              <p className="muted">{p.description}</p>
              <label className="check">
                <input type="checkbox" checked={!!auto[p.id]} onChange={(e) => setAuto({ ...auto, [p.id]: e.target.checked })} /> Auto-renew
              </label>
              <button disabled={!p.active || busy === p.id} onClick={() => subscribe(p)}>
                {!p.active ? "Unavailable" : busy === p.id ? "Processing payment…" : "Subscribe"}
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
