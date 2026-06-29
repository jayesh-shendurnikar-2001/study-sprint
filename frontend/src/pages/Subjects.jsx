import { BookOpen, Edit3, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../components/Modal";
import { deleteSubject, fetchSubjects, saveSubject } from "../store/dataSlice";

const blank = { name: "", color: "#6759e8" };
export default function Subjects() {
  const dispatch = useDispatch();
  const subjects = useSelector((s) => s.data.subjects);
  const [editing, setEditing] = useState(null);
  useEffect(() => { dispatch(fetchSubjects()); }, [dispatch]);
  const submit = async (e) => { e.preventDefault(); await dispatch(saveSubject(editing)); setEditing(null); };
  return <div className="page"><header className="page-head"><div><span className="eyebrow">ORGANIZE YOUR LEARNING</span><h1>Subjects</h1><p>Create a home for every area you’re studying.</p></div><button className="primary" onClick={() => setEditing(blank)}><Plus />New subject</button></header>
    <div className="subject-grid">{subjects.map((s) => <article className="subject-card" key={s.id} style={{ "--subject": s.color }}><div className="subject-top"><span><BookOpen /></span><div><button className="icon-btn" onClick={() => setEditing(s)}><Edit3 /></button><button className="icon-btn danger" onClick={() => confirm(`Delete ${s.name}? Its tasks will also be deleted.`) && dispatch(deleteSubject(s.id))}><Trash2 /></button></div></div><h2>{s.name}</h2><p>{s.task_count} {s.task_count === 1 ? "task" : "tasks"}</p><div className="subject-line" /></article>)}
      {!subjects.length && <div className="empty-state"><BookOpen /><h2>No subjects yet</h2><p>Add your first subject to start organizing tasks.</p><button className="primary" onClick={() => setEditing(blank)}>Create subject</button></div>}
    </div>
    {editing && <Modal title={editing.id ? "Edit subject" : "New subject"} onClose={() => setEditing(null)}><form className="modal-form" onSubmit={submit}><label>Subject name<input required value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="e.g. Mathematics" /></label><label>Color<input className="color-input" type="color" value={editing.color} onChange={(e) => setEditing({ ...editing, color: e.target.value })} /></label><div className="form-actions"><button type="button" className="secondary" onClick={() => setEditing(null)}>Cancel</button><button className="primary">Save subject</button></div></form></Modal>}
  </div>;
}
