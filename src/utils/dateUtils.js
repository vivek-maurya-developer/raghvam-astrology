export const formatDate = (date = new Date(), locale = "en-IN") => {
	return new Intl.DateTimeFormat(locale, {
		year: "numeric",
		month: "short",
		day: "numeric",
	}).format(date);
};

export const getTodayIso = () => new Date().toISOString().split("T")[0];
