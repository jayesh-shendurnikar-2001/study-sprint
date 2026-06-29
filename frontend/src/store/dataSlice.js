import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../api";

export const fetchSubjects = createAsyncThunk("data/fetchSubjects", async () => (await api.get("/subjects/")).data);
export const saveSubject = createAsyncThunk("data/saveSubject", async (value) => {
  const { id, ...body } = value;
  return (await (id ? api.put(`/subjects/${id}/`, body) : api.post("/subjects/", body))).data;
});
export const deleteSubject = createAsyncThunk("data/deleteSubject", async (id) => {
  await api.delete(`/subjects/${id}/`); return id;
});
export const fetchTasks = createAsyncThunk("data/fetchTasks", async (filters = {}) =>
  (await api.get("/tasks/", { params: Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== "")) })).data);
export const saveTask = createAsyncThunk("data/saveTask", async (value) => {
  const { id, ...body } = value;
  return (await (id ? api.put(`/tasks/${id}/`, body) : api.post("/tasks/", body))).data;
});
export const deleteTask = createAsyncThunk("data/deleteTask", async (id) => {
  await api.delete(`/tasks/${id}/`); return id;
});
export const toggleTask = createAsyncThunk("data/toggleTask", async (id) => (await api.patch(`/tasks/${id}/toggle/`)).data);
export const fetchDashboard = createAsyncThunk("data/fetchDashboard", async () => (await api.get("/dashboard/")).data);
export const saveSession = createAsyncThunk("data/saveSession", async (payload, { dispatch }) => {
  const data = (await api.post("/sessions/", payload)).data;
  dispatch(fetchDashboard());
  return data;
});

const slice = createSlice({
  name: "data",
  initialState: { subjects: [], tasks: [], dashboard: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => builder
    .addCase(fetchSubjects.fulfilled, (s, a) => { s.subjects = a.payload; })
    .addCase(fetchTasks.fulfilled, (s, a) => { s.tasks = a.payload; })
    .addCase(fetchDashboard.fulfilled, (s, a) => { s.dashboard = a.payload; })
    .addCase(saveSubject.fulfilled, (s, a) => {
      const i = s.subjects.findIndex((x) => x.id === a.payload.id);
      i >= 0 ? s.subjects[i] = a.payload : s.subjects.push(a.payload);
    })
    .addCase(deleteSubject.fulfilled, (s, a) => { s.subjects = s.subjects.filter((x) => x.id !== a.payload); })
    .addCase(saveTask.fulfilled, (s, a) => {
      const i = s.tasks.findIndex((x) => x.id === a.payload.id);
      i >= 0 ? s.tasks[i] = a.payload : s.tasks.unshift(a.payload);
    })
    .addCase(toggleTask.fulfilled, (s, a) => {
      const i = s.tasks.findIndex((x) => x.id === a.payload.id); if (i >= 0) s.tasks[i] = a.payload;
    })
    .addCase(deleteTask.fulfilled, (s, a) => { s.tasks = s.tasks.filter((x) => x.id !== a.payload); })
    .addMatcher((a) => a.type.startsWith("data/") && a.type.endsWith("/pending"), (s) => { s.loading = true; s.error = null; })
    .addMatcher((a) => a.type.startsWith("data/") && a.type.endsWith("/fulfilled"), (s) => { s.loading = false; })
    .addMatcher((a) => a.type.startsWith("data/") && a.type.endsWith("/rejected"), (s, a) => {
      s.loading = false; s.error = a.error.message;
    }),
});
export default slice.reducer;
