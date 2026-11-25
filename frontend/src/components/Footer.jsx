import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot">
        <div>© {new Date().getFullYear()} Ekas Auto</div>
        <nav>
          <Link to="/cars">Buy a car</Link>
          <Link to="/rides">Book a ride</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}