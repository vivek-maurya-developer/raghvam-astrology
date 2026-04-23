import { useDispatch, useSelector } from "react-redux";
import { login, logout, register } from "../features/auth/authSlice";

export function useAuth() {
	const dispatch = useDispatch();
	const authState = useSelector((state) => state.auth);

	return {
		...authState,
		login: (payload) => dispatch(login(payload)),
		register: (payload) => dispatch(register(payload)),
		logout: () => dispatch(logout()),
	};
}





