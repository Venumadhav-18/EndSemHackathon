import { useEffect, useState } from "react";
import api, { errMsg } from "../../api";
import { Badge, Empty, Loading, date, toast } from "../../ui";

export default function AllSubscriptions() {
  const [rows, setRows] = useState(null);
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    api.get("/api/subscriptions").then((r) => setRows(r.data)).catch((e) => { toast(errMsg(e), "err"); setRows([]); });
  }, []);

  if (!rows) return <Loading />;
  const shown = filter === "ALL" ? rows : rows.filter((s) => s.status === filter);
  return (
    <>
      <h1>All subscriptions</h1>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        {["ALL", "ACTIVE", "EXPIRED", "CANCELLED"].map((s) => <option key={s}>{s}</option>)}
      </select>
      {shown.length === 0 ? <Empty text="No subscriptions found." /> : (
        <table className="card">
          <thead><tr><th>#</th><th>User</th><th>Plan</th><th>Start</th><th>Expiry</th><th>Status</th><th>Auto-renew</th></tr></thead>
          <tbody>
            {shown.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td><td>User {s.userId}</td><td>Plan {s.planId}</td><td>{date(s.startDate)}</td><td>{date(s.expiryDate)}</td>
                <td><Badge s={s.status} /></td><td>{s.autoRenew ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
