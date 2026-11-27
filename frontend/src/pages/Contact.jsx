import { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { request } from "../lib/api";

// Replace these with your real details
const CONTACT = {
  phone: "+234 8030957973",
  email: "aniekememfoniso292@gmail.com",
  address: "Owerri, Imo State, Nigeria",
  hours: "Mon – Friday, 9am – 6pm",
};

// Same WhatsApp number as the other pages
const WHATSAPP = "+234 9023171386";

const emptyForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle")
  const [error, setError] = useState("");

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    try {
      await request("/messages", { method: "POST", body: form });
      setForm(emptyForm);
      setStatus("sent");
    } catch (err) {
      setError(err.message || "Your message could not be sent. Please try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <section className="page container">
        <Reveal className="head">
          <p className="eyebrow">Message received</p>
          <h2 className="gold-text">Thank you. We have your message.</h2>
          <p>We reply within one working day. For faster help, message us on WhatsApp.</p>
        </Reveal>
        <div className="btn-row">
          <button className="btn btn-gold" onClick={() => setStatus("idle")}>Send another message</button>
          <a
            className="btn btn-ghost"
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noreferrer"
          >
            Open WhatsApp
          </a>
        </div>
        <div style={{ marginTop: 28 }}>
          <Link className="btn btn-ghost" to="/">Back home</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page container">
      <Reveal className="head">
        <p className="eyebrow">Contact</p>
        <h2 className="gold-text">Talk to us</h2>
        <p>Questions about a car, a ride or a service? We reply within one working day.</p>
      </Reveal>

      <div className="gold-rule" />

      <div className="row-2">
        <div>
          <h3>Reach us</h3>
          <p>Phone: {CONTACT.phone}</p>
          <p>Email: {CONTACT.email}</p>
          <p>Address: {CONTACT.address}</p>
          <p>Hours: {CONTACT.hours}</p>
          <div style={{ marginTop: 18 }}>
            <a
              className="btn btn-ghost"
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <form className="form" onSubmit={submit}>
          <div>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" value={form.name} onChange={set} required />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={set} required />
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} value={form.message} onChange={set} required />
          </div>

          {status === "error" && <div className="notice">{error}</div>}

          <button className="btn btn-gold" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"} <span className="arrow">→</span>
          </button>
        </form>
      </div>
    </section>
  );
}