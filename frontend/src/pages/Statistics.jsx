import { Award, CalendarDays, Clock3, Target } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { fetchDashboard } from "../store/dataSlice";

export default function Statistics() {
  const dispatch = useDispatch();
  const d = useSelector((s) => s.data.dashboard);
  useEffect(() => { dispatch(fetchDashboard()); }, [dispatch]);
  const total = d?.total_focus_minutes || 0;
  const week = d?.daily?.reduce((sum, day) => sum + day.minutes, 0) || 0;
  const activeDays = d?.daily?.filter((day) => day.minutes > 0).length || 0;
  return <div className="page"><header className="page-head"><div><span className="eyebrow">YOUR PROGRESS, MADE VISIBLE</span><h1>Statistics</h1><p>Consistency is a superpower. Here’s yours taking shape.</p></div></header>
    <div className="stat-grid">{[[Clock3, "All-time focus", `${Math.floor(total / 60)}h ${total % 60}m`, "violet"], [CalendarDays, "This week", `${week} min`, "blue"], [Award, "Active days", `${activeDays} / 7`, "orange"], [Target, "Tasks completed", d?.completed_tasks || 0, "green"]].map(([Icon, l, v, c]) => <div className="stat-card" key={l}><span className={`stat-icon ${c}`}><Icon /></span><div><small>{l}</small><strong>{v}</strong></div></div>)}</div>
    <section className="card stats-chart"><div className="section-head"><div><h2>Weekly focus</h2><p>Minutes studied each day</p></div></div><ResponsiveContainer width="100%" height={360}><BarChart data={d?.daily || []} barSize={42}><CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#eceaf3"/><XAxis dataKey="day" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip cursor={{ fill: "#f5f3fc" }}/><Bar dataKey="minutes" fill="#6759e8" radius={[8, 8, 0, 0]}/></BarChart></ResponsiveContainer></section>
  </div>;
}
