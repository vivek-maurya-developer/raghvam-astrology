import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getProjects } from "./projectService";

const initialState = {
	items: [],
	loading: false,
	error: null,
};

export const fetchProjects = createAsyncThunk("project/fetchProjects", async () => {
	return getProjects();
});

const projectSlice = createSlice({
	name: "project",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchProjects.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchProjects.fulfilled, (state, action) => {
				state.loading = false;
				state.items = action.payload;
			})
			.addCase(fetchProjects.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message || "Unable to fetch projects";
			});
	},
});

export default projectSlice.reducer;
