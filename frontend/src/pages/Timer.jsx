import { CheckCircle2, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, saveSession } from "../store/dataSlice";
import { pause, reset, selectTask, setDuration, start, tick } from "../store/timerSlice";

export default function Timer() {
  const dispatch = useDispatch();
  const timer = useSelector((s) => s.timer);
  const tasks = useSelector((s) => s.data.tasks);
  const [saved, setSaved] = useState(false);
  const completedRef = useRef(false);
  useEffect(() => { dispatch(fetchTasks({ completed: "false" })); }, [dispatch]);
  useEffect(() => {
    if (!timer.running) return;
    const id = setInterval(() => dispatch(tick()), 1000);
    return () => clearInterval(id);
  }, [timer.running, dispatch]);
  useEffect(() => {
    if (timer.running && timer.secondsLeft === 0 && !completedRef.current) {
      completedRef.current = true;
      dispatch(pause());
      complete();
    }
    if (timer.secondsLeft > 0) completedRef.current = false;
  }, [timer.secondsLeft, timer.running]);
  const complete = async () => {
    if (timer.secondsLeft === timer.duration * 60 && !timer.running && !confirm("Save this session as completed?")) return;
    await dispatch(saveSession({ task: timer.taskId ? Number(timer.taskId) : null, duration: timer.duration }));
    setSaved(true); dispatch(reset()); setTimeout(() => setSaved(false), 3000);
  };
  const progress = 1 - timer.secondsLeft / (timer.duration * 60);
  const mins = String(Math.floor(timer.secondsLeft / 60)).padStart(2, "0");
  const secs = String(timer.secondsLeft % 60).padStart(2, "0");
  return <div className="page timer-page"><header className="page-head"><div><span className="eyebrow">DEEP WORK MODE</span><h1>Focus timer</h1><p>One task. One session. No noise.</p></div></header>
    <div className="timer-layout"><section className="timer-card"><div className="duration-tabs">{[15, 25, 45, 60].map((m) => <button className={timer.duration === m ? "active" : ""} disabled={timer.running} onClick={() => dispatch(setDuration(m))} key={m}>{m} min</button>)}</div>
      <div className="clock" style={{ "--progress": `${progress * 360}deg` }}><div><span>{mins}:{secs}</span><small>{timer.running ? "Stay focused" : "Ready when you are"}</small></div></div>
      <div className="timer-controls"><button className="round secondary" onClick={() => dispatch(reset())}><RotateCcw /></button><button className="round main" onClick={() => dispatch(timer.running ? pause() : start())}>{timer.running ? <Pause /> : <Play />}</button><button className="round secondary complete" onClick={complete}><CheckCircle2 /></button></div>
      {saved && <div className="success-toast">Session saved — nice work!</div>}
    </section>
    <aside className="card timer-side"><h2>Session details</h2><p>Choose what you’re working on. You can also run an open focus session.</p><label>Focus task<select value={timer.taskId} onChange={(e) => dispatch(selectTask(e.target.value))}><option value="">Open focus</option>{tasks.map((t) => <option key={t.id} value={t.id}>{t.title} — {t.subject_name}</option>)}</select></label><div className="focus-note"><span>Focus tip</span><p>Put your phone out of reach. A little friction makes distraction much less tempting.</p></div></aside></div>
  </div>;
}
