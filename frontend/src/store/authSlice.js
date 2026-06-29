import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../api";

export const login = createAsyncThunk("auth/login", async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await api.post("/auth/token/", credentials);
    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
    localStorage.setItem("username", credentials.username);
    return { username: credentials.username };
  } catch (e) {
    return rejectWithValue(e.response?.data?.detail || "Unable to log in.");
  }
});

export const register = createAsyncThunk("auth/register", async (values, { dispatch, rejectWithValue }) => {
  try {
    await api.post("/auth/register/", values);
    return dispatch(login({ username: values.username, password: values.password })).unwrap();
  } catch (e) {
    const message = Object.values(e.response?.data || {})[0]?.[0] || "Unable to create account.";
    return rejectWithValue(message);
  }
});

const slice = createSlice({
  name: "auth",
  initialState: {
    authenticated: Boolean(localStorage.getItem("access")),
    username: localStorage.getItem("username") || "",
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      localStorage.clear();
      state.authenticated = false;
      state.username = "";
    },
  },
  extraReducers: (builder) => builder
    .addMatcher((a) => a.type.match(/^auth\/(login|register)\/pending$/), (state) => {
      state.loading = true; state.error = null;
    })
    .addMatcher((a) => a.type.match(/^auth\/(login|register)\/fulfilled$/), (state, action) => {
      state.loading = false; state.authenticated = true; state.username = action.payload.username;
    })
    .addMatcher((a) => a.type.match(/^auth\/(login|register)\/rejected$/), (state, action) => {
      state.loading = false; state.error = action.payload;
    }),
});

export const { logout } = slice.actions;
export default slice.reducer;
