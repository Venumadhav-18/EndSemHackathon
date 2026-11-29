import { useEffect, useState } from "react";
import api, { errMsg } from "../api";
import { useAuth } from "../auth";
import { Loading, date, toast } from "../ui";

export default function Profile() {
  const { rename } = useAuth();
  const [me, setMe] = useState(null);
  const [f, setF] = useState({ name: "", password: "" });

  useEffect(() => {
    api.get("/api/users/me").then((r) => { setMe(r.data); setF({ name: r.data.name, password: "" }); }).catch((e) => toast(errMsg(e), "err"));
  }, []);

  const save = async (e) => {
    e.preventDefault();
    const body = { name: f.name };
    if (f.password) body.password = f.password;
    try {
      const { data } = await api.put(`/api/users/${me.id}`, body);
      setMe(data); rename(data.name); setF({ name: data.name, password: "" });
      toast("Profile updated");
    } catch (err) { toast(errMsg(err), "err"); }
  };

  if (!me) return <Loading />;
  return (
    <>
      <h1>My profile</h1>
      <form className="card form" onSubmit={save}>
        <p className="muted">{me.email} · {me.role} · member since {date(me.createdAt)}</p>
        <label>Name<input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label>New password (leave blank to keep current)<input type="password" minLength={6} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
        <button>Save changes</button>
      </form>
    </>
  );
}
