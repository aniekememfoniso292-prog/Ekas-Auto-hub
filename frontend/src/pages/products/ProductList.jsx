import Card from "../../components/Card";
import Reveal from "../../components/Reveal";
import { listProducts } from "../../lib/products";
import { useList } from "../../lib/api";
import { sampleProducts } from "../../data/sample";

export default function ProductList() {
  const { items, demo } = useList(listProducts, sampleProducts);

  return (
    <section className="page container">
      <Reveal className="head">
        <p className="eyebrow">Shop</p>
        <h2 className="gold-text">Parts and care for every Car</h2>
      </Reveal>

      <div className="gold-rule" />

      {demo && <p className="hint">Showing sample products .</p>}

      <div className="grid">
        {items.map((p, i) => (
          <Card
            key={p._id || p.id}
            title={p.name}
            eyebrow={p.category}
            price={p.price}
            image={p.image}
            to={`/shop/${p._id || p.id}`}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}