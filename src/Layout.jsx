import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "./auth";
import { ToastHost } from "./ui";

export default function Layout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const links =
    user.role === "ADMIN"
      ? [["/admin", "Dashboard"], ["/admin/users", "Users"], ["/admin/plans", "Manage Plans"],
         ["/admin/subscriptions", "All Subscriptions"], ["/plans", "Plans"], ["/profile", "Profile"]]
      : [["/plans", "Plans"], ["/subscriptions", "My Subscriptions"], ["/payments", "Payment History"], ["/profile", "Profile"]];

  return (
    <div className="app">
      <aside>
        <h2>Recurring<span>Flex</span></h2>
        <nav>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/admin"}>{label}</NavLink>
          ))}
        </nav>
        <div className="me">
          <b>{user.name}</b>
          <span className={`badge ${user.role}`}>{user.role}</span>
          <button className="ghost" onClick={() => { logout(); nav("/login"); }}>Logout</button>
        </div>
      </aside>
      <main><Outlet /></main>
      <ToastHost />
    </div>
  );
}
