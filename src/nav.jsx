import React from "react";
import "./index.css";
import logo from "./images/logo.jpeg";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <nav className="fixed top-4 inset-x-0 z-50 md:mr-10 md:ml-10 bg-white shadow-lg">
        <div className="flex items-center justify-between max-w-7xl m-auto px-4 sm:px-6 lg:px-8 py-3">
          <div>
            <img src={logo} alt="Logo" className="w-auto h-16" />
          </div>

          <ul className="flex items-center gap-8 px-5 py-3 text-black text-lg font-medium">
            <li>
              <Link to="/" className="hover:text-gray-400">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-gray-400">
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-gray-400">
                Services
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-gray-400">
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gray-400">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}
export default Navbar;
