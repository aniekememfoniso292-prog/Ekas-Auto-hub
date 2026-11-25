import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal";
import { listServices } from "../../lib/services";
import { useList } from "../../lib/api";
import { sampleServices } from "../../data/sample";

export default function ServiceList() {
  const { items, demo } = useList(listServices, sampleServices);

  return (
    <section className="page container">
      <Reveal className="head">
        <p className="eyebrow">Services</p>
        <h2 className="gold-text">Maintenance, handled</h2>
        <p>Book any service with a vetted shop near you.</p>
      </Reveal>

      <div className="gold-rule" />

      {demo && <p className="hint">Showing sample services until you add some.</p>}

      {items.map((s, i) => (
        <Reveal key={s._id || s.id} delay={i * 0.08} y={20}>
          <div className="row">
            <div>
              <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.name}</h3>
              <p>{s.description}</p>
            </div>
            <div className="svc-side">
              {s.price != null && (
                <span className="price">From ${Number(s.price).toLocaleString()}</span>
              )}
              <Link
                className="btn btn-ghost small"
                to={`/services/book?service=${encodeURIComponent(s.name)}`}
              >
                Book service
              </Link>
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}