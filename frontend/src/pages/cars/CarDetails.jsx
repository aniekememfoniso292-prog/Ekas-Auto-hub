import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getCar } from "../../lib/cars";
import { sampleCars } from "../../data/sample";
import { carTitle } from "../../lib/format";

const ease = [0.22, 1, 0.36, 1];

// Monthly payment over 60 months at 9% APR
function monthlyPayment(amount, aprPct = 9, months = 60) {
  const r = aprPct / 100 / 12;
  return (amount * r) / (1 - Math.pow(1 + r, -months));
}

function findSample(id) {
  return sampleCars.find((c) => String(c.id) === String(id)) || null;
}

export default function CarDetail() {
  const { id } = useParams();
  const [state, setState] = useState({ car: null, loading: true });
  const [deposit, setDeposit] = useState(20);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    let live = true;
    setState({ car: null, loading: true });
    setImgFailed(false);
    getCar(id)
      .then((car) => live && setState({ car: car || findSample(id), loading: false }))
      .catch(() => live && setState({ car: findSample(id), loading: false }));
    return () => {
      live = false;
    };
  }, [id]);

  const { car, loading } = state;

  if (loading) {
    return (
      <section className="page container">
        <p className="hint">Loading car…</p>
      </section>
    );
  }

  if (!car) {
    return (
      <section className="page container">
        <div className="notice">
          That car could not be found. <Link to="/cars">Back to cars</Link>
        </div>
      </section>
    );
  }

  const financed = car.price * (1 - deposit / 100);
  const monthly = Math.round(monthlyPayment(financed));

  const specs = [
    ["Year", car.year || "—"],
    ["Mileage", car.mileage != null ? `${Number(car.mileage).toLocaleString()} mi` : "—"],
    ["Body", car.body || "—"],
    ["Price", `$${Number(car.price).toLocaleString()}`],
  ];

  return (
    <section className="page container">
      <Link to="/cars" className="back">← Back to cars</Link>

      <div className="detail">
        <motion.div
          className="detail-media"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          {car.image && !imgFailed ? (
            <motion.img
              src={car.image}
              alt={carTitle(car)}
              onError={() => setImgFailed(true)}
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 6, ease: "linear" }}
            />
          ) : (
            <div className="ph">{carTitle(car)}</div>
          )}
        </motion.div>

        <motion.div
          className="detail-info"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
        >
          <p className="eyebrow">{car.body}</p>
          <h1 className="gold-text">{carTitle(car)}</h1>
          <p className="detail-price">${Number(car.price).toLocaleString()}</p>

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

          <div className="btn-row">
            <Link className="btn btn-gold" to="/contact">
              Enquire about this car <span className="arrow">→</span>
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="calc">
        <h3>Monthly payment estimate</h3>
        <label htmlFor="deposit">Deposit: {deposit}%</label>
        <input
          id="deposit"
          type="range"
          min="0"
          max="60"
          step="5"
          value={deposit}
          onChange={(e) => setDeposit(Number(e.target.value))}
        />
        <div className="calc-out">
          <span className="price">${monthly.toLocaleString()}</span>
          <span className="meta">/ month over 60 months at 9% APR. Estimate only.</span>
        </div>
      </div>
    </section>
  );
}