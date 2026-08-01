import {
  faFacebook,
  faSquareInstagram,
  faXTwitter,
  faPinterest,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faPhone, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#0e0e0e] text-white py-12 px-6 md:px-20">
      {/* 🌟 Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
        {/* 🏡 Logo + About */}
        <div>
          <h1
            style={{ fontFamily: "Instrument Serif" }}
            className="text-3xl font-bold mb-3 tracking-wide"
          >
            DREAM <span className="text-amber-900">NEST</span>
          </h1>
          <p className="text-gray-400 leading-relaxed text-sm">
            Transforming spaces into artistic expressions. At DreamNest, we bring
            creativity, comfort, and elegance to your home interiors.
          </p>
        </div>

        {/* 🔗 Quick Links */}
        <div>
          <h2 className="text-lg font-semibold mb-4 text-amber-900">Quick Links</h2>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Book Consultation</li>
            <li className="hover:text-white cursor-pointer">Estimate Cost</li>
            <li className="hover:text-white cursor-pointer">Design Gallery</li>
          </ul>
        </div>

        {/* 🏠 Our Designs */}
        <div>
          <h2 className="text-lg font-semibold mb-4 text-amber-900">Designs</h2>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer">Living Room</li>
            <li className="hover:text-white cursor-pointer">Bedroom</li>
            <li className="hover:text-white cursor-pointer">Kitchen</li>
            <li className="hover:text-white cursor-pointer">Dining Room</li>
            <li className="hover:text-white cursor-pointer">Office Space</li>
          </ul>
        </div>

        {/* ✉️ Contact */}
        <div>
          <h2 className="text-lg font-semibold mb-4 text-amber-900">Contact Us</h2>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-center gap-3">
              <FontAwesomeIcon icon={faLocationDot} className="text-amber-900" />
              <span>123 Interior Ave, Cochin, Kerala</span>
            </li>
            <li className="flex items-center gap-3">
              <FontAwesomeIcon icon={faPhone} className="text-amber-900" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <FontAwesomeIcon icon={faEnvelope} className="text-amber-900" />
              <span>info@dreamnest.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* 💌 Newsletter */}
      <div className="text-center mb-10">
        <h2 className="text-xl font-semibold text-amber-900 mb-4">
          Subscribe to Our Newsletter
        </h2>
        <p className="text-gray-400 mb-4 text-sm">
          Get exclusive design tips, ideas, and offers straight to your inbox.
        </p>
        <div className="flex justify-center items-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 w-64 rounded-l-md bg-white outline-none text-black"
          />
          <button className="bg-amber-900 text-black px-4 py-2 rounded-r-md font-semibold hover:bg-white transition">
            Subscribe
          </button>
        </div>
      </div>

      {/* 🌐 Social Icons */}
      <div className="flex justify-center gap-6 text-2xl mb-6">
        <FontAwesomeIcon
          icon={faFacebook}
          className="hover:text-blue-500 cursor-pointer transition-transform hover:scale-110"
        />
        <FontAwesomeIcon
          icon={faSquareInstagram}
          className="hover:text-pink-500 cursor-pointer transition-transform hover:scale-110"
        />
        <FontAwesomeIcon
          icon={faPinterest}
          className="hover:text-red-500 cursor-pointer transition-transform hover:scale-110"
        />
        <FontAwesomeIcon
          icon={faXTwitter}
          className="hover:text-sky-400 cursor-pointer transition-transform hover:scale-110"
        />
      </div>

      {/* Divider */}
      <hr className="border-gray-700 my-6" />

      {/* ⚖️ Bottom */}
      <div className="text-center text-sm text-gray-500">
        © {new Date().getFullYear()} DreamNest Interiors. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
