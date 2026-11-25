import { useState } from "react";
import { motion } from "framer-motion";
export default function CarImage({ src, alt, from = "left" }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <div className="ph">{alt}</div>;
  }

  return (
    <div className="car-img">
      {!loaded && <div className="shimmer" />}
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        initial={{ opacity: 0, x: from === "left" ? -60 : 60, scale: 1.04 }}
        animate={loaded ? { opacity: 1, x: 0, scale: 1 } : {}}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}