import { useState } from "react";
import Reveal from "../components/Reveal";

const CONTACT = {
  phone: "+234 8030957973",
  email: "aniekememfoniso292@gmail.com",
  whatsapp: "2349023171386",
  address: "owerri, imo state, Nigeria",
  hours: "Mon – friday, 9am – 6pm",
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Shows a confirmation for now. Connect it to email or the backend later.
  function submit(e) {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section className="page container">
      <Reveal className="head">
        <p className="eyebrow">Contact</p>
        <h2 className="gold-text">Talk to us</h2>
        <p>Questions about a car, a ride or a service? We reply within one working day.</p>
      </Reveal>

      <div className="gold-rule" />

      <div className="contact-grid">
        <form className="form" onSubmit={submit}>
          <div>
            <label htmlFor="name">Name</label>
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
          <button className="btn btn-gold" type="submit">
            Send message <span className="arrow">→</span>
          </button>
          {sent && <div className="notice ok">Thanks. We will get back to you shortly.</div>}
        </form>

        <div className="contact-info">
          <div className="info-row">
            <span>Phone</span>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a>
          </div>
          <div className="info-row">
            <span>Email</span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </div>
          <div className="info-row">
            <span>Address</span>
            <p>{CONTACT.address}</p>
          </div>
          <div className="info-row">
            <span>Hours</span>
            <p>{CONTACT.hours}</p>
          </div>
          <a
            className="btn btn-gold whatsapp"
            href={`https://wa.me/D6VPNENSTFZ5M1`}
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}