import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal";
import { useAuth } from "../../context/AuthContext";
import { request } from "../../lib/api";

const empty = { name: "", category: "Car care", description: "", price: "", stock: "1", image: "" };

const categories = ["Car care", "Interior", "Parts", "Accessories", "Lighting", "Electronics"];

export default function ProductAdmin() {
  const { token, user } = useAuth();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (user?.role !== "admin") return;
    request("/products")
      .then((r) => setProducts(r.data || []))
      .catch(() => setProducts([]));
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

  async function addProduct(e) {
    e.preventDefault();
    setStatus({ type: "", text: "" });
    setBusy(true);
    try {
      await request("/products", {
        method: "POST",
        token,
        body: {
          name: form.name,
          category: form.category,
          description: form.description || undefined,
          price: Number(form.price),
          stock: Number(form.stock),
          image: form.image || undefined,
        },
      });
      setStatus({ type: "ok", text: `${form.name} added.` });
      setForm(empty);
      setVersion((v) => v + 1);
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    } finally {
      setBusy(false);
    }
  }

  async function removeProduct(id, name) {
    if (!window.confirm(`Delete ${name}?`)) return;
    try {
      await request(`/products/${id}`, { method: "DELETE", token });
      setVersion((v) => v + 1);
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    }
  }

  return (
    <section className="page container">
      <Reveal className="head">
        <p className="eyebrow">Admin</p>
        <h2 className="gold-text">Manage products</h2>
      </Reveal>

      <form className="form" onSubmit={addProduct}>
        <div>
          <label htmlFor="name">Product name</label>
          <input id="name" name="name" value={form.name} onChange={set} required />
        </div>

        <div className="row-2">
          <div>
            <label htmlFor="category">Category</label>
            <select id="category" name="category" value={form.category} onChange={set}>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="price">Price (USD)</label>
            <input id="price" name="price" type="number" value={form.price} onChange={set} required />
          </div>
        </div>

        <div>
          <label htmlFor="stock">Stock</label>
          <input id="stock" name="stock" type="number" min="0" value={form.stock} onChange={set} required />
        </div>

        <div>
          <label htmlFor="description">Description (optional)</label>
          <textarea id="description" name="description" rows={3} value={form.description} onChange={set} />
        </div>

        <div>
          <label htmlFor="image">Photo path or link</label>
          <input
            id="image"
            name="image"
            value={form.image}
            onChange={set}
            placeholder="/products/dash-camera.jpg"
          />
        </div>

        <button className="btn btn-gold" type="submit" disabled={busy}>
          {busy ? "Adding…" : "Add product"}
        </button>
        {status.text && <div className={`notice ${status.type}`}>{status.text}</div>}
      </form>

      <div className="admin-list">
        <h3 className="admin-title">Current products</h3>
        {products.length === 0 && <p className="hint">No products in the database yet.</p>}
        {products.map((p) => (
          <div className="admin-row" key={p._id}>
            <div>
              <strong>{p.name}</strong>
              <span className="meta"> · {p.category} · ${Number(p.price).toLocaleString()}</span>
            </div>
            <button className="btn btn-ghost small" onClick={() => removeProduct(p._id, p.name)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}