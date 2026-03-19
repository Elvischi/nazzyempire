import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./nav";
import Home from "./Home";
import Contact from "./contact";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      {/* <Header />
      <Testimonial />
      <About />
      <Booking />
      <Footer /> */}
    </div>
  );
}

export default App;
