import axiosInstance from "../../services/axiosConfig";
import API_ENDPOINTS from "../../services/apiEndpoints";

const fallbackProjects = [
	{ id: 1, name: "Kundali Matching", status: "active" },
	{ id: 2, name: "Panchang Dashboard", status: "planned" },
	{ id: 3, name: "Astrologer Booking", status: "active" },
];

export const getProjects = async () => {
	try {
		const response = await axiosInstance.get(API_ENDPOINTS.projects.list);
		return response.data;
	} catch {
		return fallbackProjects;
	}
};
