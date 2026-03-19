import React from "react";
import '../index.css';
import backtatts from '../images/backtatt.jpeg';

function About() {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-gray-300">
        <div className="aboutText p-10 text-lg leading-8">
          <img
            src={backtatts}
            alt="Tattooside"
            className="hidden md:block w-full h-[700px] object-cover"
          />
        </div>
        <div className=" p-10 text-lg leading-8">
          <h4 className="uppercase">welcome to</h4>
          <h1 className="text-4xl font-bold mb-6">NHAZZY EMPIRE TATTOO</h1>
          <p className="aboutempire mb-4">
            Established in the late summer of 2024 it was the first licensed
            tattoo studio in the borough of Bromley.
            <br />
            <br /> The studio is an evolving art space housing UK and
            international artists. It has been where up and coming tattoo
            artists have found a home and they have gone on to become some of
            the best talent in the industry.
            <br />
            <br /> Nhazzy Tattoo has also become well known for our body
            piercing and are sellers of high quality jewellery. Stockists of
            “industrial strength”.
            <br />
            <br /> “Nhazzy Tattoo was started on a far away journey in 1995.
            While in the Himalayan mountains. In India I was drawing a tattoo
            poster to advertise my travelling tattoo services, I was faced with
            what should I call myself. After thinking about what was happening
            around me and my lifestyle it came to me the expression of Avinit
            Tattoo fit the bill.” Warren Coates
          </p>
          <button className="bg-black text-white px-6 py-3 mt-4 hover:bg-gray-800 transition duration-300">
            Book an Appointment
          </button>
        </div>
      </div>
    </div>
  );
}
export default About;