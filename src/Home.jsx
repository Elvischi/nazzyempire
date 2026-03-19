import React from "react";
import Header from "./components/header";
import About from "./components/about";
import Booking from "./components/booking";
import Footer from "./components/footer";
import Testimonial from "./components/testimonial";

function Home() {
  return (
    <div className="App">
      <Header />
      <Testimonial />
      <About />
      <Booking />
      <Footer />
    </div>
  );
}

export default Home;
