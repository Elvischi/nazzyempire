import React from "react";
import "../index.css";
import { IoLogoFacebook, IoLogoInstagram, IoLogoTiktok,IoLogoWhatsapp } from "react-icons/io5";

function Footer() {
  return (
    <>
      <div className="bg-gray-800 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">About Us</h3>
              <p className="text-gray-100">
                Nhazzy Empire Tattoo is dedicated to providing top-notch tattoo
                services with a focus on creativity and customer satisfaction.
              </p>
            </div>
            <div className="text-gray-100">
              <h3 className="text-xl font-bold mb-4">Contact Information</h3>
              <p>Email: info@nazzyempire.com</p>
              <p>Phone: +1 (555) 123-4567</p>
              <div className="flex gap-4 mt-4 text-xl">
                <IoLogoFacebook className="hover:text-blue-500 cursor-pointer" />
                <IoLogoInstagram className="hover:text-pink-500 cursor-pointer" />
                <a href="https://www.tiktok.com/@nazzyempire"><IoLogoTiktok className="hover:text-black cursor-pointer" /></a>
                <a href="https://wa.me/+2349127278047"><IoLogoWhatsapp className="hover:text-green-500 cursor-pointer" /></a>
              </div>
            </div> 
            <div>
              <h3 className="text-xl font-bold mb-4">Business Hours</h3>
              <p className="text-gray-100">
                Mon - Sat
                <span className="ml-9">9:00am - 6:00pm</span>
              </p>
              <p className="text-gray-100">
                Sunday
                <span className="ml-20">close</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black text-white text-center p-6">
        <p>&copy; 2024 NHAZZY EMPIRE TATTOO. All rights reserved.</p>
      </div>
    </>
  );
}
export default Footer;
