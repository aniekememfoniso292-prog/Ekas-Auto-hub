import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HeroBackdrop from "../components/HeroBackdrop";
import Card from "../components/Card";
import Reveal from "../components/Reveal";
import { listCars } from "../lib/cars";
import { useList } from "../lib/api";
import { carTitle, carMeta } from "../lib/format";
import { sampleCars } from "../data/sample";

const ease = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.4 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const entries = [
  { n: "01", to: "/cars", t: "Buy a car", d: "Inspected, verified vehicles with transparent pricing.", g: "Browse cars" },
  { n: "02", to: "/rides", t: "Book a ride", d: "Reserve a premium ride in a few taps.", g: "Book now" },
  { n: "03", to: "/shop", t: "Shop parts", d: "Accessories, care products and parts for every build.", g: "Visit the shop" },
];

export default function Home() {
  const { items } = useList(listCars, sampleCars);

  return (
    <>
      <section className="hero">
        <HeroBackdrop />

        <div className="container">
          <motion.div className="hero-copy" variants={container} initial="hidden" animate="show">
            <motion.div
              className="gold-rule"
              style={{ width: 90, margin: "0 0 24px", transformOrigin: "left" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease }}
            />
            <motion.h1 variants={item}>
              Own it. Ride it. <em className="gold-text">Maintain it.</em>
            </motion.h1>
            <motion.p className="lead" variants={item}>
              One place to buy exceptional cars, book premium rides and keep every vehicle in perfect condition.
            </motion.p>
            <motion.div className="btn-row" variants={item}>
              <Link className="btn btn-gold" to="/cars">
                Browse cars <span className="arrow">→</span>
              </Link>
              <Link className="btn btn-ghost" to="/rides">Book a ride</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section container">
        <Reveal className="head">
          <p className="eyebrow">Three ways in</p>
          <h2 className="gold-text">Everything automotive, under one roof</h2>
        </Reveal>
        <div className="entry-grid">
          {entries.map((e, i) => (
            <Reveal key={e.to} delay={i * 0.12}>
              <Link to={e.to} className="entry">
                <span className="num">{e.n}</span>
                <h3>{e.t}</h3>
                <p>{e.d}</p>
                <span className="go">{e.g} →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section container">
        <Reveal className="head">
          <p className="eyebrow">Just listed</p>
          <h2 className="gold-text">Find your next ride</h2>
        </Reveal>
        <div className="grid">
          {items.slice(0, 3).map((c, i) => (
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
        </div>
      </section>
    </>
  );
}