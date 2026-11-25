import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export default function AuthShell({ eyebrow, title, text, heading, footer, children }) {
  const reduce = useReducedMotion();

  return (
    <section className="page container">
      <div className="auth-split">
        <motion.div
          className="auth-art"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <motion.div
            className="auth-glow"
            aria-hidden="true"
            animate={reduce ? {} : { y: [0, -18, 0], x: [0, 12, 0], opacity: [0.55, 0.95, 0.55] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="auth-glow auth-glow-2"
            aria-hidden="true"
            animate={reduce ? {} : { y: [0, 22, 0], x: [0, -14, 0], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />

          <div className="auth-art-copy">
            <div className="auth-rule" />
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="auth-title-big">
              <span className="gold-text">{title}</span>
            </h2>
            <p className="auth-text">{text}</p>
          </div>
        </motion.div>

        <motion.div
          className="auth-form"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
        >
          <h2 className="auth-title">{heading}</h2>
          {children}
          <p className="alt">{footer}</p>
        </motion.div>
      </div>
    </section>
  );
}