import { createSlice } from "@reduxjs/toolkit";

const initialMinutes = 25;
const slice = createSlice({
  name: "timer",
  initialState: { duration: initialMinutes, secondsLeft: initialMinutes * 60, running: false, taskId: "" },
  reducers: {
    tick(state) { if (state.running && state.secondsLeft > 0) state.secondsLeft -= 1; },
    start(state) { state.running = true; },
    pause(state) { state.running = false; },
    reset(state) { state.running = false; state.secondsLeft = state.duration * 60; },
    setDuration(state, action) {
      state.duration = action.payload; state.secondsLeft = action.payload * 60; state.running = false;
    },
    selectTask(state, action) { state.taskId = action.payload; },
  },
});
export const { tick, start, pause, reset, setDuration, selectTask } = slice.actions;
export default slice.reducer;
