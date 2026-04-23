import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login } from "./authSlice";
import { isValidEmail } from "../../utils/validators";

function Login() {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const { loading, error } = useSelector((state) => state.auth);
	const [form, setForm] = useState({ email: "", password: "" });
	const [formError, setFormError] = useState("");

	const onSubmit = async (e) => {
		e.preventDefault();
		if (!isValidEmail(form.email)) {
			setFormError("Please enter a valid email address.");
			return;
		}
		if (form.password.length < 6) {
			setFormError("Password must be at least 6 characters.");
			return;
		}

		setFormError("");
		const result = await dispatch(login(form));
		if (!result.error) {
			navigate("/");
		}
	};

	return (
		<section style={{ maxWidth: 420, margin: "40px auto", padding: 24 }}>
			<h2>Login</h2>
			<form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
				<input
					type="email"
					placeholder="Email"
					value={form.email}
					onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
				/>
				<input
					type="password"
					placeholder="Password"
					value={form.password}
					onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
				/>
				<button type="submit" disabled={loading}>
					{loading ? "Logging in..." : "Login"}
				</button>
			</form>
			{(formError || error) && <p style={{ color: "crimson" }}>{formError || error}</p>}
			<p>
				New here? <Link to="/register">Create account</Link>
			</p>
		</section>
	);
}

export default Login;
