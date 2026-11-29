import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth";
import Layout from "./Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Plans from "./pages/Plans";
import Subscriptions from "./pages/Subscriptions";
import Payments from "./pages/Payments";
import Profile from "./pages/Profile";
import Dashboard from "./pages/admin/Dashboard";
import Users from "./pages/admin/Users";
import ManagePlans from "./pages/admin/ManagePlans";
import AllSubscriptions from "./pages/admin/AllSubscriptions";

function Guard({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/plans" replace />;
  return children;
}

function Public({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to={user.role === "ADMIN" ? "/admin" : "/plans"} replace /> : children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Public><Login /></Public>} />
      <Route path="/register" element={<Public><Register /></Public>} />
      <Route element={<Guard><Layout /></Guard>}>
        <Route path="/plans" element={<Plans />} />
        <Route path="/subscriptions" element={<Subscriptions />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<Guard role="ADMIN"><Dashboard /></Guard>} />
        <Route path="/admin/users" element={<Guard role="ADMIN"><Users /></Guard>} />
        <Route path="/admin/plans" element={<Guard role="ADMIN"><ManagePlans /></Guard>} />
        <Route path="/admin/subscriptions" element={<Guard role="ADMIN"><AllSubscriptions /></Guard>} />
      </Route>
      <Route path="*" element={<Navigate to="/plans" replace />} />
    </Routes>
  );
}
