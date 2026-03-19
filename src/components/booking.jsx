import React, { useState } from "react";
import "../index.css";

function Booking() {
  const [preview, setPreview] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="p-8 text-lg leading-8 text-center mt-6">
      <h3 className="text-2xl">Contact Us</h3>
      <h1 className="bookingtext text-4xl font-extrabold">
        BOOK AN APPOINTMENT
      </h1>
      <div>
        <form className="max-w-[90%] mx-auto mt-6">
          <label className="block mb-2 text-left" htmlFor="name">
            Fullname:
          </label>
          <div className="grid grid-cols-2 gap-2 mb-4 text-left ">
            <input
              className="w-full p-2 border border-gray-300 shadow-xl rounded"
              type="text"
              placeholder="First name"
              id="name"
              name="name"
              required
            />
            <input
              className="w-full p-2 border border-gray-300 shadow-xl  rounded"
              type="text"
              placeholder="Surname"
              id="name"
              name="name"
              required
            />
          </div>
          <div className="flex gap-6">
            {/* Email */}
            <div className="w-1/2">
              <label className="block mb-4 font-medium text-left">
                Email Address:
              </label>
              <input
                type="email"
                className="w-full border border-gray-300 px-4 py-2 shadow-xl rounded"
              />
            </div>

            {/* Phone */}
            <div className="w-1/2">
              <label className="block mb-4 font-medium text-left">
                Phone Number:
              </label>
              <input
                type="tel"
                className="w-full border border-gray-300 px-4 py-2 shadow-xl rounded"
              />
            </div>
          </div>
          {/* Date and Time */}
          <div className="mt-4 text-left">
            <label className="block mb-2" htmlFor="date">
              Preferred Date
            </label>
            <input
              className="w-full p-2 border border-gray-100 shadow-xl rounded focus:outline-none focus:ring-2 focus:border-gray-400 focus:ring-gray-300"
              type="date"
              id="date"
              name="date"
              required
            />
          </div>
          {/* Time */}
          <div className="mt-4 text-left">
            <label className="block mb-2" htmlFor="time">
              Preferred Time
            </label>
            <input
              className="w-full p-2 border border-gray-300 shadow-xl rounded"
              type="time"
              id="time"
              name="time"
              required
            />
          </div>
          {/*find us*/}
          <div className="m-4 text-left">
            <label className="block mb-2" htmlFor="findus">
              How did you find us?
            </label>
            <select className="w-full p-2 border border-gray-300 rounded shadow-xl">
              <option value="">old Client</option>
              <option value="Google">Google</option>
              <option value="Facebook">Facebook</option>
              <option value="Instagram">Instagram</option>
              <option value="Friend">Friend</option>
              <option value="TikTok">TikTok</option>
            </select>
          </div>

          {/* Image Upload */}
          <label className="block mb-2 font-medium">Upload Photo</label>

          <label
            htmlFor="photo"
            className="cursor-pointer w-40 h-40 border-2 border-dashed
                   border-gray-300 flex items-center justify-center
                   rounded hover:border-blue-500 transition"
          >
            {preview ? (
              <img
                src={preview}
                alt="Preview"
                className="w-full h-full object-cover rounded"
              />
            ) : (
              <span className="text-gray-400">Click to upload</span>
            )}
          </label>

          <input
            type="file"
            id="photo"
            accept="image/*"
            className="hidden"
            onChange={handleImage}
          />

          {/* Submit Button */}
          <button
            className="w-full bg-black text-white px-4 py-2 rounded mt-6 hover:bg-gray-800 transition"
            type="submit"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
export default Booking;
