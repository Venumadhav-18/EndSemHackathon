import { useEffect, useState } from "react";
import api, { errMsg } from "../api";
import { useAuth } from "../auth";
import { Badge, Empty, Loading, date, toast } from "../ui";

export default function Subscriptions() {
  const { user } = useAuth();
  const [subs, setSubs] = useState(null);
  const [plans, setPlans] = useState({});

  const load = () =>
    api.get(`/api/subscriptions/user/${user.userId}`).then((r) => setSubs(r.data)).catch((e) => { toast(errMsg(e), "err"); setSubs([]); });

  useEffect(() => {
    load();
    api.get("/api/plans").then((r) => setPlans(Object.fromEntries(r.data.map((p) => [p.id, p.name])))).catch(() => {});
  }, []);

  const act = async (id, action) => {
    if (action === "cancel" && !confirm("Cancel this subscription?")) return;
    try {
      await api.post(`/api/subscriptions/${id}/${action}`);
      toast(action === "renew" ? "Subscription renewed" : "Subscription cancelled");
      load();
    } catch (e) { toast(errMsg(e), "err"); }
  };

  if (!subs) return <Loading />;
  return (
    <>
      <h1>My subscriptions</h1>
      {subs.length === 0 ? <Empty text="You have no subscriptions yet. Pick a plan to get started." /> : (
        <table className="card">
          <thead><tr><th>#</th><th>Plan</th><th>Start</th><th>Expiry</th><th>Status</th><th>Auto-renew</th><th></th></tr></thead>
          <tbody>
            {subs.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td><td>{plans[s.planId] || `Plan ${s.planId}`}</td>
                <td>{date(s.startDate)}</td><td>{date(s.expiryDate)}</td>
                <td><Badge s={s.status} /></td><td>{s.autoRenew ? "Yes" : "No"}</td>
                <td className="actions">
                  {s.status !== "CANCELLED" && <button onClick={() => act(s.id, "renew")}>Renew</button>}
                  {s.status !== "CANCELLED" && <button className="danger" onClick={() => act(s.id, "cancel")}>Cancel</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
