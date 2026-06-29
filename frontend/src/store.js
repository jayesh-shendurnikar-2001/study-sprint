import { configureStore } from "@reduxjs/toolkit";
import auth from "./store/authSlice";
import data from "./store/dataSlice";
import timer from "./store/timerSlice";

export default configureStore({ reducer: { auth, data, timer } });
