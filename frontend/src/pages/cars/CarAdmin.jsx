import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal";
import { useAuth } from "../../context/AuthContext";
import { listCars, createCar, deleteCar } from "../../lib/cars";
import { carTitle } from "../../lib/format";

const empty = { make: "", model: "", year: "", mileage: "", price: "", body: "Sedan", image: "" };

export default function CarAdmin() {
  const { token, user } = useAuth();
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (user?.role !== "admin") return;
    listCars().then(setCars).catch(() => setCars([]));
  }, [user, version]);

  if (user?.role !== "admin") {
    return (
      <section className="page container">
        <div className="notice">
          This page is for admins only. <Link to="/login">Log in</Link>
        </div>
      </section>
    );
  }

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function addCar(e) {
    e.preventDefault();
    setStatus({ type: "", text: "" });
    setBusy(true);
    try {
      await createCar(token, {
        make: form.make,
        model: form.model,
        year: Number(form.year),
        mileage: Number(form.mileage),
        price: Number(form.price),
        body: form.body,
        image: form.image || undefined,
      });
      setStatus({ type: "ok", text: `${form.make} ${form.model} added.` });
      setForm(empty);
      setVersion((v) => v + 1);
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    } finally {
      setBusy(false);
    }
  }

  async function removeCar(id, name) {
    if (!window.confirm(`Delete ${name}?`)) return;
    try {
      await deleteCar(token, id);
      setVersion((v) => v + 1);
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    }
  }

  return (
    <section className="page container">
      <Reveal className="head">
        <p className="eyebrow">Admin</p>
        <h2 className="gold-text">Manage cars</h2>
      </Reveal>

      <form className="form" onSubmit={addCar}>
        <div className="row-2">
          <div>
            <label htmlFor="make">Make</label>
            <input id="make" name="make" value={form.make} onChange={set} required />
          </div>
          <div>
            <label htmlFor="model">Model</label>
            <input id="model" name="model" value={form.model} onChange={set} required />
          </div>
        </div>

        <div className="row-3">
          <div>
            <label htmlFor="year">Year</label>
            <input id="year" name="year" type="number" value={form.year} onChange={set} required />
          </div>
          <div>
            <label htmlFor="mileage">Mileage</label>
            <input id="mileage" name="mileage" type="number" value={form.mileage} onChange={set} required />
          </div>
          <div>
            <label htmlFor="price">Price (USD)</label>
            <input id="price" name="price" type="number" value={form.price} onChange={set} required />
          </div>
        </div>

        <div>
          <label htmlFor="body">Body type</label>
          <select id="body" name="body" value={form.body} onChange={set}>
            <option>Sedan</option>
            <option>SUV</option>
            <option>Coupe</option>
            <option>Truck</option>
            <option>Hatchback</option>
          </select>
        </div>

        <div>
          <label htmlFor="image">Photo path or link</label>
          <input id="image" name="image" value={form.image} onChange={set} placeholder="/cars/your-car.jpg" />
        </div>

        <button className="btn btn-gold" type="submit" disabled={busy}>
          {busy ? "Adding…" : "Add car"}
        </button>
        {status.text && <div className={`notice ${status.type}`}>{status.text}</div>}
      </form>

      <div className="admin-list">
        <h3 className="admin-title">Current listings</h3>
        {cars.length === 0 && <p className="hint">No cars in the database yet.</p>}
        {cars.map((c) => (
          <div className="admin-row" key={c._id}>
            <div>
              <strong>{carTitle(c)}</strong>
              <span className="meta"> · {c.year} · ${Number(c.price).toLocaleString()}</span>
            </div>
            <button className="btn btn-ghost small" onClick={() => removeCar(c._id, carTitle(c))}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}