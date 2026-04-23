import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { register } from "./authSlice";
import { isValidEmail, isValidPassword } from "../../utils/validators";

function Register() {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const { loading, error } = useSelector((state) => state.auth);
	const [form, setForm] = useState({ name: "", email: "", password: "" });
	const [formError, setFormError] = useState("");

	const onSubmit = async (e) => {
		e.preventDefault();
		if (form.name.trim().length < 2) {
			setFormError("Name must be at least 2 characters.");
			return;
		}
		if (!isValidEmail(form.email)) {
			setFormError("Please enter a valid email address.");
			return;
		}
		if (!isValidPassword(form.password)) {
			setFormError("Password must be at least 6 characters.");
			return;
		}
		setFormError("");

		const result = await dispatch(register(form));
		if (!result.error) {
			navigate("/");
		}
	};

	return (
		<section style={{ maxWidth: 420, margin: "40px auto", padding: 24 }}>
			<h2>Register</h2>
			<form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
				<input
					type="text"
					placeholder="Name"
					value={form.name}
					onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
				/>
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
					{loading ? "Creating account..." : "Register"}
				</button>
			</form>
			{(formError || error) && <p style={{ color: "crimson" }}>{formError || error}</p>}
			<p>
				Already have an account? <Link to="/login">Login</Link>
			</p>
		</section>
	);
}

export default Register;
