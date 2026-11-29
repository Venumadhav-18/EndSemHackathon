import { useEffect, useState } from "react";
import api, { errMsg } from "../api";
import { useAuth } from "../auth";
import { Badge, Empty, Loading, date, money, toast } from "../ui";

export default function Payments() {
  const { user } = useAuth();
  const [rows, setRows] = useState(null);

  useEffect(() => {
    api.get(`/api/payments/user/${user.userId}`).then((r) => setRows(r.data)).catch((e) => { toast(errMsg(e), "err"); setRows([]); });
  }, []);

  if (!rows) return <Loading />;
  return (
    <>
      <h1>Payment history</h1>
      {rows.length === 0 ? <Empty text="No payments yet." /> : (
        <table className="card">
          <thead><tr><th>ID</th><th>Subscription</th><th>Amount</th><th>Status</th><th>Reference</th><th>Date</th></tr></thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.paymentId}>
                <td>{p.paymentId}</td><td>#{p.subscriptionId}</td><td>{money(p.amount)}</td>
                <td><Badge s={p.status} /></td><td className="mono">{p.transactionReference}</td><td>{date(p.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
