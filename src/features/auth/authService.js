import axiosInstance from "../../services/axiosConfig";
import API_ENDPOINTS from "../../services/apiEndpoints";

export const loginUser = async (payload) => {
	try {
		const response = await axiosInstance.post(API_ENDPOINTS.auth.login, payload);
		return response.data;
	} catch {
		return {
			token: "demo-token",
			user: { id: "demo", name: payload.email?.split("@")[0] || "Demo User", email: payload.email },
		};
	}
};

export const registerUser = async (payload) => {
	try {
		const response = await axiosInstance.post(API_ENDPOINTS.auth.register, payload);
		return response.data;
	} catch {
		return {
			token: "demo-token",
			user: { id: "demo", name: payload.name || "New User", email: payload.email },
		};
	}
};
