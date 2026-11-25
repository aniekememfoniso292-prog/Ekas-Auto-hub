import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Card from "../../components/Card";
import Reveal from "../../components/Reveal";
import { listCars } from "../../lib/cars";
import { useList } from "../../lib/api";
import { carTitle, carMeta } from "../../lib/format";
import { sampleCars } from "../../data/sample";

export default function CarList() {
  const { items, demo } = useList(listCars, sampleCars);
  const [body, setBody] = useState("All");
  const [sort, setSort] = useState("new");

  const bodies = useMemo(
    () => ["All", ...new Set(items.map((c) => c.body).filter(Boolean))],
    [items]
  );

  const shown = useMemo(() => {
    let list = body === "All" ? items : items.filter((c) => c.body === body);
    list = [...list];
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [items, body, sort]);

  return (
    <section className="page container">
      <Reveal className="head">
        <p className="eyebrow">Buy a car</p>
        <h2 className="gold-text">Every vehicle, verified before it is listed</h2>
        <p>{items.length} {items.length === 1 ? "vehicle" : "vehicles"} available.</p>
      </Reveal>

      <div className="gold-rule" />

      <div className="toolbar">
        <div className="chips">
          {bodies.map((b) => (
            <button
              key={b}
              className={`chip ${body === b ? "on" : ""}`}
              onClick={() => setBody(b)}
            >
              {body === b && <motion.span layoutId="chip-pill" className="pill" />}
              <span>{b}</span>
            </button>
          ))}
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort cars">
          <option value="new">Newest</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      {demo && <p className="hint">Showing sample listings until you add cars.</p>}

      {shown.length === 0 ? (
        <p className="hint">No vehicles match this filter.</p>
      ) : (
        <div className="grid">
          <AnimatePresence mode="popLayout">
            {shown.map((c, i) => (
              <Card
                key={c._id || c.id}
                title={carTitle(c)}
                eyebrow={c.body}
                meta={carMeta(c)}
                price={c.price}
                image={c.image}
                to={`/cars/${c._id || c.id}`}
                index={i}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}