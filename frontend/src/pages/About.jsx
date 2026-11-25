import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";

const ease = [0.22, 1, 0.36, 1];

const story = [
  {
    n: "01",
    t: "The idea",
    d: "It started as a simple question: why is buying a car, booking a ride and keeping a vehicle in good shape so scattered? Ekas Auto was the answer to bring all three under one roof.",
  },
  {
    n: "02",
    t: "The build",
    d: "The backend came first: accounts, cars, products, services and rides, all wired to a real database. Then the frontend, one page at a time, with every colour, motion and detail placed by hand.",
  },
  {
    n: "03",
    t: "The long nights",
    d: "Most of it was built late into the night, fixing one stubborn import or one missing file at a time. Every error taught something, and every working page was earned.",
  },
  {
    n: "04",
    t: "What it is now",
    d: "A luxury car site with a working login, a showroom that moves, a ride booking flow and an admin page to add real cars. Still growing, and built to keep growing.",
  },
];

export default function About() {
  return (
    <section className="page container">
      <Reveal className="head">
        <p className="eyebrow">About the project</p>
        <h2 className="gold-text">The story behind Ekas Auto</h2>
        <p>
          This site was built by one person, one page at a time, with a lot of debugging and more sleepless
          nights than I can count. Here is how it came together.
        </p>
      </Reveal>

      <div className="gold-rule" />

      <div className="story">
        {story.map((s, i) => (
          <motion.div
            key={s.n}
            className="story-item"
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease }}
          >
            <span className="story-num">{s.n}</span>
            <div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <Reveal delay={0.2} className="story-close">
        <p className="story-quote">
          “Every car on this site, every page and every button is here because someone kept going when it
          would have been easier to stop.”
        </p>
        <div className="btn-row" style={{ marginTop: 28 }}>
          <Link className="btn btn-gold" to="/cars">
            See the cars <span className="arrow">→</span>
          </Link>
          <Link className="btn btn-ghost" to="/contact">Get in touch</Link>
        </div>
      </Reveal>
    </section>
  );
}