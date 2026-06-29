import { BarChart3, BookOpen, CheckSquare, LayoutDashboard, LogOut, Menu, Timer as TimerIcon, X } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { logout } from "../store/authSlice";

const links = [
  ["/dashboard", LayoutDashboard, "Dashboard"],
  ["/subjects", BookOpen, "Subjects"],
  ["/tasks", CheckSquare, "Tasks"],
  ["/timer", TimerIcon, "Focus timer"],
  ["/statistics", BarChart3, "Statistics"],
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const username = useSelector((s) => s.auth.username);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const signOut = () => { dispatch(logout()); navigate("/login"); };
  return <div className="app-shell">
    <aside className={open ? "sidebar open" : "sidebar"}>
      <div className="brand"><span className="brand-mark">S</span><span>StudySprint</span></div>
      <button className="mobile-close" onClick={() => setOpen(false)}><X /></button>
      <nav>{links.map(([to, Icon, label]) =>
        <NavLink key={to} to={to} onClick={() => setOpen(false)}><Icon size={19} />{label}</NavLink>)}</nav>
      <div className="profile">
        <div className="avatar">{username?.[0]?.toUpperCase() || "U"}</div>
        <div><strong>{username}</strong><small>Study enthusiast</small></div>
        <button className="icon-btn" onClick={signOut} title="Log out"><LogOut size={18} /></button>
      </div>
    </aside>
    <main className="main">
      <button className="menu-btn" onClick={() => setOpen(true)}><Menu /></button>
      <Outlet />
    </main>
    {open && <div className="backdrop" onClick={() => setOpen(false)} />}
  </div>;
}
