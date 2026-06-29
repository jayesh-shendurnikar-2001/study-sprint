import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import Layout from "./components/Layout";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import Tasks from "./pages/Tasks";
import Timer from "./pages/Timer";
import Statistics from "./pages/Statistics";

function Protected() {
  const authenticated = useSelector((s) => s.auth.authenticated);
  return authenticated ? <Layout /> : <Navigate to="/login" replace />;
}

export default function App() {
  return <Routes>
    <Route path="/login" element={<AuthPage />} />
    <Route path="/register" element={<AuthPage registerMode />} />
    <Route element={<Protected />}>
      <Route index element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/subjects" element={<Subjects />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/timer" element={<Timer />} />
      <Route path="/statistics" element={<Statistics />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
