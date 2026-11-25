import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// A faded car photo that sits behind the hero text
export default function HeroBackdrop({ src = "/cars/hero-car.jpg", alt = "" }) {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <div className="hero-backdrop" aria-hidden="true">
      <motion.img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        initial={reduce ? false : { opacity: 0, scale: 1.12 }}
        animate={{ opacity: 0.75, scale: 1 }}
        transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}