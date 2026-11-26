import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Reveal from "../../components/Reveal";
import { listServices } from "../../lib/services";
import { useList } from "../../lib/api";
import { sampleServices } from "../../data/sample";

// WhatsApp number, same as in Contact.jsx
const WHATSAPP = "2349023171386";

// Number that receives the text message, international format, no + sign
const SMS_NUMBER = "2348030957973";

function buildMessage(form) {
  return [
    "Hello Ekas Auto, I'd like to book a service.",
    "",
    `Service: ${form.service}`,
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Car: ${form.car}`,
    `Preferred date: ${form.date}`,
    `Preferred time: ${form.time}`,
    `Notes: ${form.notes || "None"}`,
  ].join("\n");
}

export default function ServiceBook() {
  const [params] = useSearchParams();
  const { items } = useList(listServices, sampleServices);

  const [form, setForm] = useState({
    service: params.get("service") || "",
    name: "",
    phone: "",
    car: "",
    date: "",
    time: "",
    notes: "",
  });
  const [sent, setSent] = useState(false);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

 
  function sendWhatsApp(e) {
    e.preventDefault();
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(buildMessage(form))}`;
    window.open(url, "_blank", "noopener");
    setSent(true);
  }

  function sendText(e) {
    const formEl = e.currentTarget.form;
    if (!formEl.reportValidity()) return;
    const body = encodeURIComponent(buildMessage(form));
    window.location.href = `sms:+${SMS_NUMBER}?body=${body}`;
  }

  if (sent) {
    return (
      <section className="page container">
        <Reveal className="head">
          <p className="eyebrow">Booking</p>
          <h2 className="gold-text">Thank you. Your request is on its way.</h2>
          <p>
            WhatsApp has opened with your details filled in. Send the message, and we will confirm your
            appointment shortly.
          </p>
        </Reveal>
        <div className="btn-row">
          <button className="btn btn-gold" onClick={() => setSent(false)}>Book another service</button>
          <Link className="btn btn-ghost" to="/services">Back to services</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page container">
      <Reveal className="head">
        <p className="eyebrow">Book a service</p>
        <h2 className="gold-text">Reserve your appointment</h2>
        <p>Tell us what your car needs and when suits you. We confirm by WhatsApp or text.</p>
      </Reveal>

      <div className="gold-rule" />

      <form className="form" onSubmit={sendWhatsApp}>
        <div>
          <label htmlFor="service">Service</label>
          <select id="service" name="service" value={form.service} onChange={set} required>
            <option value="">Choose a service</option>
            {items.map((s) => (
              <option key={s._id || s.id} value={s.name}>{s.name}</option>
            ))}
          </select>
        </div>

        <div className="row-2">
          <div>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" value={form.name} onChange={set} required />
          </div>
          <div>
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" type="tel" value={form.phone} onChange={set} required />
          </div>
        </div>

        <div>
          <label htmlFor="car">Car make and model</label>
          <input id="car" name="car" placeholder="e.g. Toyota Camry 2021" value={form.car} onChange={set} required />
        </div>

        <div className="row-2">
          <div>
            <label htmlFor="date">Preferred date</label>
            <input id="date" name="date" type="date" value={form.date} onChange={set} required />
          </div>
          <div>
            <label htmlFor="time">Preferred time</label>
            <input id="time" name="time" type="time" value={form.time} onChange={set} required />
          </div>
        </div>

        <div>
          <label htmlFor="notes">Notes (optional)</label>
          <textarea id="notes" name="notes" rows={3} value={form.notes} onChange={set} />
        </div>

        <button className="btn btn-gold" type="submit">
          Send on WhatsApp <span className="arrow">→</span>
        </button>

        <button className="btn btn-ghost" type="button" onClick={sendText}>
          Send by text
        </button>

        <Link className="btn btn-ghost" to="/services" style={{ justifyContent: "center" }}>
          Back to services
        </Link>
      </form>
    </section>
  );
}