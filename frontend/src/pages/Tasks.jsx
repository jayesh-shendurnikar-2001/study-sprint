import { Check, Edit3, Filter, ListTodo, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../components/Modal";
import { deleteTask, fetchSubjects, fetchTasks, saveTask, toggleTask } from "../store/dataSlice";

const blank = { title: "", description: "", subject: "", priority: "medium", due_date: "", completed: false };
export default function Tasks() {
  const dispatch = useDispatch();
  const { tasks, subjects } = useSelector((s) => s.data);
  const [editing, setEditing] = useState(null);
  const [filters, setFilters] = useState({ subject: "", priority: "", completed: "", due_date: "" });
  useEffect(() => { dispatch(fetchSubjects()); }, [dispatch]);
  useEffect(() => { dispatch(fetchTasks(filters)); }, [dispatch, filters]);
  const submit = async (e) => {
    e.preventDefault();
    await dispatch(saveTask({ ...editing, subject: Number(editing.subject), due_date: editing.due_date || null }));
    setEditing(null);
  };
  const edit = (task) => setEditing({ ...task, subject: String(task.subject), due_date: task.due_date || "" });
  return <div className="page"><header className="page-head"><div><span className="eyebrow">PLAN YOUR NEXT WIN</span><h1>Tasks</h1><p>Turn your study goals into clear, doable steps.</p></div><button className="primary" disabled={!subjects.length} onClick={() => setEditing({ ...blank, subject: String(subjects[0]?.id || "") })}><Plus />New task</button></header>
    <section className="filter-bar"><span><Filter size={18} />Filters</span><select value={filters.subject} onChange={(e) => setFilters({ ...filters, subject: e.target.value })}><option value="">All subjects</option>{subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select><select value={filters.priority} onChange={(e) => setFilters({ ...filters, priority: e.target.value })}><option value="">All priorities</option><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select><select value={filters.completed} onChange={(e) => setFilters({ ...filters, completed: e.target.value })}><option value="">Any status</option><option value="false">To do</option><option value="true">Completed</option></select><input aria-label="Due date filter" type="date" value={filters.due_date} onChange={(e) => setFilters({ ...filters, due_date: e.target.value })}/><button className="text-btn" onClick={() => setFilters({ subject: "", priority: "", completed: "", due_date: "" })}>Clear</button></section>
    <section className="task-list">{tasks.map((task) => <article className={task.completed ? "task-row done" : "task-row"} key={task.id}><button className="check-btn" onClick={() => dispatch(toggleTask(task.id))}>{task.completed && <Check />}</button><span className="subject-strip" style={{ background: task.subject_color }}/><div className="task-info"><h3>{task.title}</h3><p>{task.description}</p><div><span style={{ color: task.subject_color }}>{task.subject_name}</span><span className={`priority ${task.priority}`}>{task.priority}</span><span>{task.due_date ? `Due ${new Date(`${task.due_date}T00:00`).toLocaleDateString()}` : "No due date"}</span></div></div><div className="row-actions"><button className="icon-btn" onClick={() => edit(task)}><Edit3 /></button><button className="icon-btn danger" onClick={() => confirm("Delete this task?") && dispatch(deleteTask(task.id))}><Trash2 /></button></div></article>)}
      {!tasks.length && <div className="empty-state"><ListTodo /><h2>No tasks found</h2><p>{subjects.length ? "Create a task or adjust your filters." : "Create a subject first, then add your study tasks."}</p></div>}
    </section>
    {editing && <Modal title={editing.id ? "Edit task" : "Create a task"} onClose={() => setEditing(null)}><form className="modal-form" onSubmit={submit}><label>Task title<input required value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="What do you want to accomplish?" /></label><label>Description<textarea rows="3" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} placeholder="Add useful details…" /></label><div className="form-grid"><label>Subject<select required value={editing.subject} onChange={(e) => setEditing({ ...editing, subject: e.target.value })}>{subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label><label>Priority<select value={editing.priority} onChange={(e) => setEditing({ ...editing, priority: e.target.value })}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label></div><label>Due date<input type="date" value={editing.due_date} onChange={(e) => setEditing({ ...editing, due_date: e.target.value })}/></label><div className="form-actions"><button type="button" className="secondary" onClick={() => setEditing(null)}>Cancel</button><button className="primary">Save task</button></div></form></Modal>}
  </div>;
}
