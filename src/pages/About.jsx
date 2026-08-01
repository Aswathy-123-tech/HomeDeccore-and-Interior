import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const About = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full bg-gray-50">
      {/* Navbar */}
      <div className="bg-transparent p-6 flex justify-between items-center shadow-md">
        <h1 className="font-bold text-black text-2xl sm:text-3xl md:text-4xl tracking-wide">
          DREAM NEST
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden sm:flex items-center text-black gap-8">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>

          <li>
            <Link
              to="/login"
              className="border border-white px-4 py-1 rounded hover:bg-white hover:text-black transition"
            >
              Login
            </Link>
          </li>
          <li>
            <Link
              to="/signup"
              className="bg-white border border-black text-black px-4 py-1 rounded hover:bg-black hover:text-white transition"
            >
              SignUp
            </Link>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <div className="sm:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-black text-3xl">
            <div className="space-y-1">
              <span className="block w-8 h-0.5 bg-black"></span>
              <span className="block w-8 h-0.5 bg-black"></span>
              <span className="block w-8 h-0.5 bg-black"></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="sm:hidden bg-gray-900 text-white flex flex-col items-center gap-4 py-4">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative w-full h-[350px] sm:h-[450px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/736x/de/bf/92/debf9294ccd0d68f088788be34649149.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-wide">
            Crafting Spaces That Tell Your Story
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl">
            Innovative ideas + Personalized designs = A home that reflects YOU.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-center text-4xl font-bold text-gray-800">
          Who We Are
        </h2>
        <p className="text-center text-xl text-gray-600 mt-6 max-w-3xl mx-auto leading-relaxed">
          At DreamNest, we transform everyday living spaces into modern, elegant, and practical interiors.
          Whether you want expert décor suggestions or complete home transformation, we bring your vision to life with creativity and precision.
        </p>
      </section>

      {/* Image + Stats Section */}
      <section className="flex flex-col lg:flex-row items-center justify-center px-6 lg:px-16 mb-20 gap-12">
        <img
          src="https://i.pinimg.com/1200x/fb/1b/7f/fb1b7fc8048fbda0618b0c132ca0f0ad.jpg"
          alt="Interior"
          className="w-full lg:w-[450px] rounded-3xl shadow-lg"
        />

        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center bg-black text-white p-6 rounded-3xl shadow-xl">
            <div>
              <h1 className="text-3xl font-bold">200+</h1>
              <p className="text-gray-300">Success Projects</p>
            </div>
            <div>
              <h1 className="text-3xl font-bold">300+</h1>
              <p className="text-gray-300">Fresh Designs</p>
            </div>
            <div>
              <h1 className="text-3xl font-bold">200+</h1>
              <p className="text-gray-300">Happy Customers</p>
            </div>
          </div>

          <p className="text-gray-700 mt-6 leading-relaxed text-lg">
            From cozy bedrooms to luxurious living spaces, our design experts ensure perfection in every detail.
            Tell us your ideas—together we’ll create a home that feels truly yours.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
