import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../../components/AuthShell";
import { useAuth } from "../../context/AuthContext";
import { registerUser } from "../../lib/users";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const data = await registerUser(form);
      login(data.token, data.user);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Join Ekas Auto"
      title="Your garage, managed."
      text="Create an account to book rides and manage your vehicle service."
      heading="Create account"
      footer={<>Already registered? <Link to="/login">Log in</Link></>}
    >
      <form className="form" onSubmit={submit}>
        <div>
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" value={form.name} onChange={set} required />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={set} required />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={set} required />
        </div>
        <button className="btn btn-gold" type="submit" disabled={busy}>
          {busy ? "Please wait…" : "Create account"}
        </button>
        {error && <div className="notice err">{error}</div>}
      </form>
    </AuthShell>
  );
}