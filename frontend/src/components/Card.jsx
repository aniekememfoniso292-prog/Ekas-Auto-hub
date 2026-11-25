import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];


export default function Card({
  title,
  eyebrow,
  meta = [],
  price,
  image,
  to,
  index = 0,
  children,
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const side = index % 2 === 0 ? -1 : 1;

  const inner = (
    <>
      <div className="card-media">
        {image && !failed ? (
          <>
            {!loaded && <div className="shimmer" />}
            <motion.img
              src={image}
              alt={title}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              initial={{ opacity: 0, x: side * -40, scale: 1.05 }}
              animate={loaded ? { opacity: 1, x: 0, scale: 1 } : {}}
              whileHover={loaded ? { scale: 1.07 } : undefined}
              transition={{ duration: 1, ease }}
            />
          </>
        ) : (
          <div className="ph">{title}</div>
        )}
      </div>

      <div className="card-body">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h3>{title}</h3>
        {meta.length > 0 && <p className="meta">{meta.join(" · ")}</p>}
        <div className="card-foot">
          {price != null && (
            <span className="price">${Number(price).toLocaleString()}</span>
          )}
          {children}
        </div>
      </div>
    </>
  );

  return (
    <motion.article
      className="card"
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -6 }}
    >
      {to ? (
        <Link to={to} className="card-link">
          {inner}
        </Link>
      ) : (
        inner
      )}
    </motion.article>
  );
}

