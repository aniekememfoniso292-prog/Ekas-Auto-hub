import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Reveal from "../../components/Reveal";
import { useAuth } from "../../context/AuthContext";
import { createRide } from "../../lib/rides";

const ease = [0.22, 1, 0.36, 1];

export default function RideBook() {
  const { token } = useAuth();
  const [form, setForm] = useState({ pickup: "", destination: "" });
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await createRide(token, form);
      setDone(true);
      setForm({ pickup: "", destination: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="page container">
      <Reveal className="head">
        <p className="eyebrow">Book a ride</p>
        <h2 className="gold-text">Arrive in style</h2>
        <p>Tell us where from and where to. We handle the rest.</p>
      </Reveal>

      <div className="gold-rule" />

      {!token ? (
        <div className="notice">
          Log in to book a ride. <Link to="/login">Log in</Link>
        </div>
      ) : done ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease }}
        >
          <div className="notice ok">Ride requested. We will confirm shortly.</div>
          <button className="btn btn-ghost" style={{ marginTop: 24 }} onClick={() => setDone(false)}>
            Book another ride
          </button>
        </motion.div>
      ) : (
        <form className="form" onSubmit={submit}>
          <div>
            <label htmlFor="pickup">Pickup</label>
            <input id="pickup" name="pickup" value={form.pickup} onChange={set} required />
          </div>
          <div>
            <label htmlFor="destination">Destination</label>
            <input id="destination" name="destination" value={form.destination} onChange={set} required />
          </div>
          <button className="btn btn-gold" type="submit" disabled={busy}>
            {busy ? "Requesting…" : "Request ride"} <span className="arrow">→</span>
          </button>
          {error && <div className="notice err">{error}</div>}
        </form>
      )}
    </section>
  );
}