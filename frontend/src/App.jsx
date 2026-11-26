import { useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CarList from "./pages/cars/CarList";
import CarDetail from "./pages/cars/CarDetails";
import CarAdmin from "./pages/cars/CarAdmin";
import ProductList from "./pages/products/ProductList";
import ServiceList from "./pages/services/ServiceList";
import RideBook from "./pages/rides/RideBook";
import Login from "./pages/users/Login";
import Register from "./pages/users/Register";
import Contact from "./pages/Contact";
import About from "./pages/About";
import ProductAdmin from "./pages/products/ProductAdmin";
import ProductDetail from "./pages/products/ProductDetails";
import ServiceBook from "./pages/services/ServiceBook";

function NotFound() {
  return (
    <section className="page container">
      <p className="eyebrow">Not found</p>
      <h1 className="gold-text">This page does not exist</h1>
      <div style={{ marginTop: 28 }}>
        <Link className="btn btn-ghost" to="/">Back home</Link>
      </div>
    </section>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/cars" element={<CarList />} />
            <Route path="/cars/:id" element={<CarDetail />} />
            <Route path="/admin/cars" element={<CarAdmin />} />
            <Route path="/shop" element={<ProductList />} />  
            <Route path="/shop/:id" element={<ProductDetail />} />
            <Route path="/services" element={<ServiceList />} />
            <Route path="/services/book" element={<ServiceBook />} />
            <Route path="/rides" element={<RideBook />} /> 
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/admin/products" element={<ProductAdmin />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  );
}