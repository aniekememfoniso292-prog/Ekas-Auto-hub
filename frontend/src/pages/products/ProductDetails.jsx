import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import CarImage from "../../components/CarImage";
import Reveal from "../../components/Reveal";
import { getProduct } from "../../lib/products";
import { WHATSAPP } from "../../lib/contact";
import { sampleProducts } from "../../data/sample";

const buySteps = [
  { n: "01", t: "Choose your quantity", d: "Pick how many you need. The total updates as you change it." },
  { n: "02", t: "Send your order", d: "Tap the WhatsApp button and your order is already written for you." },
  { n: "03", t: "Confirm and pay", d: "We confirm stock and send payment details by WhatsApp." },
  { n: "04", t: "Collect or deliver", d: "Pick it up, or we arrange delivery once payment is confirmed." },
];

const ease = [0.22, 1, 0.36, 1];

const money = (n) => `$${Number(n).toLocaleString()}`;

// Builds the order text. It is encoded once, below, when the link is made.
function buildOrderMessage(product, quantity, total) {
  return [
    "Hello Ekas Auto, I'd like to place an order.",
    "",
    `Product: ${product.name}`,
    `Quantity: ${quantity}`,
    `Price each: ${money(product.price)}`,
    `Total: ${money(total)}`,
  ].join("\n");
}

function findSample(id) {
  return sampleProducts.find((p) => String(p.id) === String(id)) || null;
}

export default function ProductDetail() {
  const { id } = useParams();
  const [state, setState] = useState({ product: null, loading: true });
  const [qty, setQty] = useState(1);

  useEffect(() => {
    let live = true;
    setState({ product: null, loading: true });
    setQty(1);
    getProduct(id)
      .then((p) => live && setState({ product: p || findSample(id), loading: false }))
      .catch(() => live && setState({ product: findSample(id), loading: false }));
    return () => {
      live = false;
    };
  }, [id]);

  const { product, loading } = state;

  if (loading) {
    return (
      <section className="page container">
        <p className="hint">Loading product…</p>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="page container">
        <div className="notice">
          That product could not be found. <Link to="/shop">Back to the shop</Link>
        </div>
      </section>
    );
  }

  // Products without a stock number are treated as available, up to 10 at a time
  const max = product.stock != null ? Number(product.stock) : 10;
  const inStock = max > 0;
  const quantity = Math.min(qty, Math.max(max, 1));
  const total = Number(product.price) * quantity;

  const orderLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    buildOrderMessage(product, quantity, total)
  )}`;

  const stockLabel = !inStock ? "Out of stock" : max <= 5 ? `Only ${max} left` : "In stock";

  const specs = [
    ["Category", product.category || "—"],
    ["Price each", money(product.price)],
    ["Availability", stockLabel],
    ["Quantity", quantity],
    ["Total", money(total)],
  ];

  return (
    <section className="page container">
      <Link to="/shop" className="back">← Back to shop</Link>

      <div className="detail">
        <motion.div
          className="detail-media"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <CarImage src={product.image} alt={product.name} from="left" />
        </motion.div>

        <motion.div
          className="detail-info"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
        >
          <p className="eyebrow">{product.category}</p>
          <h1 className="gold-text">{product.name}</h1>
          <p className="detail-price">{money(product.price)}</p>
          <p className="product-desc">
            {product.description || "A quality product, chosen to look after every build."}
          </p>

          <span className="stock-tag">{stockLabel}</span>

          {inStock && (
            <div className="qty-row">
              <span className="qty-label">Quantity</span>
              <div className="qty">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQty(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQty(Math.min(max, quantity + 1))}
                  disabled={quantity >= max}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
          )}

          <div className="product-total">
            <span>Total</span>
            <strong>{money(total)}</strong>
          </div>

          <div className="btn-row">
            {inStock ? (
              <a className="btn btn-gold" href={orderLink} target="_blank" rel="noreferrer">
                Order on WhatsApp <span className="arrow">→</span>
              </a>
            ) : (
              <button className="btn btn-gold" disabled>Out of stock</button>
            )}
            <Link className="btn btn-ghost" to="/contact">Ask a question</Link>
          </div>
        </motion.div>
      </div>

      <Reveal className="product-specs">
        <h3>Product details</h3>
        <table className="specs">
          <tbody>
            {specs.map(([k, v]) => (
              <tr key={k}>
                <th>{k}</th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>

      <Reveal className="how-to-buy">
        <p className="eyebrow">How to buy</p>
        <h3 className="gold-text">Four simple steps</h3>
        <div className="buy-steps">
          {buySteps.map((s, i) => (
            <motion.div
              key={s.n}
              className="buy-step"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease }}
            >
              <span className="num">{s.n}</span>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </motion.div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}