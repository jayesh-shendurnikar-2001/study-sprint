import { CheckCircle2, Clock3, Flame, ListTodo, Play } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { fetchDashboard, fetchTasks } from "../store/dataSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { dashboard: d, tasks } = useSelector((s) => s.data);
  const username = useSelector((s) => s.auth.username);
  useEffect(() => { dispatch(fetchDashboard()); dispatch(fetchTasks({ completed: "false" })); }, [dispatch]);
  const stats = [
    [Clock3, "Total focus", `${Math.floor((d?.total_focus_minutes || 0) / 60)}h ${(d?.total_focus_minutes || 0) % 60}m`, "violet"],
    [Flame, "Today", `${d?.today_focus_minutes || 0} min`, "orange"],
    [CheckCircle2, "Completed tasks", d?.completed_tasks || 0, "green"],
    [ListTodo, "Tasks to do", d?.pending_tasks || 0, "blue"],
  ];
  return <div className="page">
    <header className="page-head"><div><span className="eyebrow">YOUR STUDY SPACE</span><h1>Good day, {username} 👋</h1><p>Small steps today. Big progress tomorrow.</p></div><Link className="primary" to="/timer"><Play size={17} />Start focusing</Link></header>
    <div className="stat-grid">{stats.map(([Icon, label, value, color]) => <div className="stat-card" key={label}><span className={`stat-icon ${color}`}><Icon /></span><div><small>{label}</small><strong>{value}</strong></div></div>)}</div>
    <div className="dashboard-grid">
      <section className="card chart-card"><div className="section-head"><div><h2>Study activity</h2><p>Your focus minutes over the last 7 days</p></div><span className="badge">This week</span></div>
        <ResponsiveContainer width="100%" height={260}><AreaChart data={d?.daily || []}><defs><linearGradient id="focus" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6759e8" stopOpacity={.32}/><stop offset="95%" stopColor="#6759e8" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eceaf3"/><XAxis dataKey="day" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="minutes" stroke="#6759e8" strokeWidth={3} fill="url(#focus)"/></AreaChart></ResponsiveContainer>
      </section>
      <section className="card"><div className="section-head"><div><h2>Up next</h2><p>Your pending priorities</p></div><Link to="/tasks">View all</Link></div>
        <div className="mini-list">{tasks.slice(0, 4).map((task) => <div className="mini-task" key={task.id}><span className="subject-dot" style={{ background: task.subject_color }} /><div><strong>{task.title}</strong><small>{task.subject_name} · {task.due_date || "No due date"}</small></div><span className={`priority ${task.priority}`}>{task.priority}</span></div>)}{!tasks.length && <Empty text="No pending tasks. Nicely done!" />}</div>
      </section>
    </div>
    <section className="card recent"><div className="section-head"><div><h2>Recent focus sessions</h2><p>Your latest deep-work wins</p></div></div>
      <div className="session-list">{d?.recent_sessions?.map((s) => <div key={s.id}><span className="session-icon"><Clock3 /></span><div><strong>{s.task_title || "Open focus"}</strong><small>{new Date(s.completed_at).toLocaleString()}</small></div><b>{s.duration} min</b></div>)}{!d?.recent_sessions?.length && <Empty text="Your completed focus sessions will appear here." />}</div>
    </section>
  </div>;
}

function Empty({ text }) { return <div className="empty">{text}</div>; }
