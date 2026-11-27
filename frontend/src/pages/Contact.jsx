import { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { request } from "../lib/api";

const CONTACT = {
  phone: "+234 902 317 1386",
  email: "aniekememfoniso292@gmail.com",
  address: "imo State, Nigeria",
  hours: "Mon-Fri 9am-6pm",
};

const WHATSAPP = "2349023171386"; 

const emptyForm = { name: "", email: "", message: "" };

function buildWhatsAppMessage(form) {
  return [
    "Hello Ekas Auto, I'd like to get in touch.",
    "",
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Message: ${form.message}`,
  ].join("\n");
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); 
  const [error, setError] = useState("");

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();

  
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(buildWhatsAppMessage(form))}`;
    window.open(url, "_blank", "noopener");

 
    setStatus("sending");
    setError("");
    try {
      await request("/messages", { method: "POST", body: form });
      setForm(emptyForm);
      setStatus("sent");
    } catch (err) {
      setError(err.message || "We could not save your message. It was still sent on WhatsApp.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <section className="page container">
        <Reveal className="thanks">
          <p className="eyebrow">Message received</p>
          <h2 className="gold-text">Thank you. We have your message.</h2>
          <p>We reply within one working day. If WhatsApp did not open, use the button below.</p>
        </Reveal>
        <div className="btn-row">
          <button className="btn btn-gold" onClick={() => setStatus("idle")}>Send another message</button>
          <a className="btn btn-ghost" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">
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

      <div className="contact-grid">
        <div className="contact-info">
          <div>
            <p className="label">Phone</p>
            <p>{CONTACT.phone}</p>
          </div>
          <div>
            <p className="label">Email</p>
            <p>{CONTACT.email}</p>
          </div>
          <div>
            <p className="label">Address</p>
            <p>{CONTACT.address}</p>
          </div>
          <div>
            <p className="label">Hours</p>
            <p>{CONTACT.hours}</p>
          </div>
          <div className="contact-actions">
            <a className="btn btn-ghost" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" value={form.name} onChange={set} disabled={status === "sending"} required />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={set} disabled={status === "sending"} required />
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} value={form.message} onChange={set} disabled={status === "sending"} required />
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