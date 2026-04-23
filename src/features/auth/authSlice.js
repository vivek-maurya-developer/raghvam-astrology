import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginUser, registerUser } from "./authService";

const tokenFromStorage = localStorage.getItem("token");

const initialState = {
	user: null,
	token: tokenFromStorage || null,
	isAuthenticated: Boolean(tokenFromStorage),
	loading: false,
	error: null,
};

export const login = createAsyncThunk("auth/login", async (payload) => {
	return loginUser(payload);
});

export const register = createAsyncThunk("auth/register", async (payload) => {
	return registerUser(payload);
});

const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		logout(state) {
			state.user = null;
			state.token = null;
			state.isAuthenticated = false;
			localStorage.removeItem("token");
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(login.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(login.fulfilled, (state, action) => {
				state.loading = false;
				state.user = action.payload.user;
				state.token = action.payload.token;
				state.isAuthenticated = true;
				localStorage.setItem("token", action.payload.token);
			})
			.addCase(login.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message || "Login failed";
			})
			.addCase(register.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(register.fulfilled, (state, action) => {
				state.loading = false;
				state.user = action.payload.user;
				state.token = action.payload.token;
				state.isAuthenticated = true;
				localStorage.setItem("token", action.payload.token);
			})
			.addCase(register.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message || "Registration failed";
			});
	},
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
