import { useEffect, useState } from "react";
import api, { errMsg } from "../../api";
import { Loading, toast } from "../../ui";

export default function Dashboard() {
  const [d, setD] = useState(null);
  useEffect(() => {
    Promise.all([api.get("/api/users"), api.get("/api/plans"), api.get("/api/subscriptions")])
      .then(([u, p, s]) => setD({
        users: u.data.length, plans: p.data.length, subs: s.data.length,
        active: s.data.filter((x) => x.status === "ACTIVE").length,
      }))
      .catch((e) => toast(errMsg(e), "err"));
  }, []);
  if (!d) return <Loading />;
  return (
    <>
      <h1>Admin dashboard</h1>
      <div className="grid">
        {[["Users", d.users], ["Plans", d.plans], ["Subscriptions", d.subs], ["Active subscriptions", d.active]].map(([k, v]) => (
          <div className="card stat" key={k}><div className="num">{v}</div><div className="muted">{k}</div></div>
        ))}
      </div>
    </>
  );
}
