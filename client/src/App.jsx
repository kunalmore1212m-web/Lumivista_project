import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import Work from "./pages/work.jsx";
import CaseStudies from "./pages/CaseStudies.jsx";
import Videos from "./pages/Videos.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";

export default function App() {
  return <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/work" element={<Work />} />
      <Route path="/case-studies" element={<CaseStudies />} />
      <Route path="/videos" element={<Videos />} />
      <Route path="/case-study" element={<CaseStudies />} />
      <Route path="/case-study/:slug" element={<CaseStudies />} />
    </Routes>
    <Footer />
  </BrowserRouter>;
}
