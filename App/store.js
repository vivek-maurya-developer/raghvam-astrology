import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../src/features/auth/authSlice";
import projectReducer from "../src/features/project/projectSlice";

const store = configureStore({
	reducer: {
		auth: authReducer,
		project: projectReducer,
	},
});

export default store;
