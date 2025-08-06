import { Link } from "react-router-dom";
import Home from "../Comps/Home";
import AboutUs from "../Comps/AboutUs";
import ContactUs from "../Comps/ContactUs";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
const Navbar = () => {
  return (
    <>
      <h1>Navbar</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact Us</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
    </>
  );
};
export default Navbar;
