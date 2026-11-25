import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

const links = [
  ["/", "Home"],
  ["/cars", "Buy a car"],
  ["/rides", "Book a ride"],
  ["/shop", "Shop"],
  ["/services", "Services"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

const ease = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the phone menu when the page changes
  useEffect(() => setOpen(false), [pathname]);

  return (
    <motion.header
      className={`nav ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
    >
      <div className="container nav-inner">
        <Link to="/" className="logo">
          Ekas<span>Auto</span>
        </Link>

        <button
          className="burger"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "×" : "≡"}
        </button>

        <nav className={`links ${open ? "open" : ""}`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className="nav-link">
              {({ isActive }) => (
                <>
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="nav-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {user?.role === "admin" && (
            <NavLink to="/admin/cars" className="nav-link">Admin</NavLink>
          )}
          {user?.role === "admin" && (
            <NavLink to="/admin/products" className="nav-link">Products</NavLink>
          )}

          {user ? (
            <button className="btn btn-ghost small" onClick={logout}>Log out</button>
          ) : (
            <Link className="btn btn-gold small" to="/login">Log in</Link>
          )}
        </nav>
      </div>
    </motion.header>
  );
}