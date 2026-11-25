import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export default function HeroCar({ src = "/cars/hero-car.jpg", alt = "Featured car" }) {
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="hero-car">
      <motion.div
        className="hero-car-frame"
        initial={reduce ? false : { opacity: 0, x: 120, filter: "blur(12px)" }}
        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.4, ease }}
      >
        {failed ? (
          <div className="ph">Add a photo at public/cars/hero-car.jpg</div>
        ) : (
          <>
            {!loaded && <div className="shimmer" />}
            <motion.img
              src={`./cars/hero-car.jpg`}
              alt={alt}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              initial={reduce ? false : { scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 6, ease: "linear" }}
            />
            {!reduce && loaded && (
              <motion.div
                className="hero-sweep"
                initial={{ x: "-120%" }}
                animate={{ x: "320%" }}
                transition={{ duration: 1.6, delay: 0.8, ease }}
              />
            )}
          </>
        )}
      </motion.div>

      <motion.div
        className="hero-glow"
        animate={reduce ? {} : { opacity: [0.5, 0.95, 0.5], scale: [1, 1.06, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}