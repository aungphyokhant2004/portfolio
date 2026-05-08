import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Project from "./pages/Project";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import Profile from "./pages/Profile";
// ... အခြား imports များ

function App() {
  return (
    <Router>
      {/* ၁။ အားလုံးရဲ့ အပြင်ဘက်မှာ Router ရှိရပါမယ် */}
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto md:px-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/project" element={<Project />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
