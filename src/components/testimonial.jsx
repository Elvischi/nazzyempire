import React from "react";
import "../index.css";

function Testimonial() {
  return (
    <div>
      <div className="p-10 text-lg leading-8 text-center">
        <h4 className="uppercase">what our clients say</h4>
        <h1 className="text-4xl font-bold mb-6">TESTIMONIALS</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 testimonialSection p-10">
          <div className="border p-4 rounded-lg shadow-lg">
            <p>
              "Amazing experience! The artists are talented and the studio
              atmosphere is welcoming."
            </p>
            <h6 className="mt-4 font-bold">- Sarah L.</h6>
          </div>
          <div className="testimonialItem border p-4 rounded-lg shadow-lg">
            <p>
              "Amazing experience! The artists are talented and the studio
              atmosphere is welcoming."
            </p>
            <h6 className="mt-4 font-bold">- Sarah L.</h6>
          </div>
          <div className="testimonialItem border p-4 rounded-lg shadow-lg">
            <p>
              "Amazing experience! The artists are talented and the studio
              atmosphere is welcoming."
            </p>
            <h6 className="mt-4 font-bold">- Sarah L.</h6>
          </div>
          <div className="testimonialItem border p-4 rounded-lg shadow-lg">
            <p>
              "Amazing experience! The artists are talented and the studio
              atmosphere is welcoming."
            </p>
            <h6 className="mt-4 font-bold">- Sarah L.</h6>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Testimonial;