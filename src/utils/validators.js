export const isValidEmail = (value) => {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
};

export const isValidPassword = (value) => {
	return String(value || "").length >= 6;
};
