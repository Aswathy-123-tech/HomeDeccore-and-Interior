import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { getApprovedTestiApi } from "../services/allApis";

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const[testimony,setTestimony]=useState([])

  const designs = [
    {
      name: "Living Rooms",
      img: "https://i.pinimg.com/1200x/ee/8a/66/ee8a663db335f57e05e132c9aeb15e6b.jpg",
    },
    {
      name: "Bedrooms",
      img: "https://i.pinimg.com/1200x/d9/f5/08/d9f508c7eb80a88ba1775db4262f007e.jpg",
    },
    {
      name: "Kitchen",
      img: "https://i.pinimg.com/1200x/47/e2/48/47e248d904ad7c985437491b4eb48da0.jpg",
    },
    {
      name: "Bathroom",
      img: "https://i.pinimg.com/1200x/db/a1/ed/dba1ed2969832a54cb1e641f500646ac.jpg",
    },
    {
      name: "Dining Hall",
      img: "https://i.pinimg.com/1200x/bb/0f/4e/bb0f4e91fce2c428674e1d5cac09cb0a.jpg",
    },
  ];
const getAllTestimonies = async () => {
  try {
    const result = await getApprovedTestiApi();

    if (result.status === 200) {
      setTestimony(result.data); 
    }
  } catch (err) {
    console.log("Error loading testimonies", err);
  }
};



useEffect(() => {
  getAllTestimonies();
}, []);


  return (
    <>
      <div className="relative w-full h-[100vh] overflow-hidden">
        <img
          src="https://i.pinimg.com/1200x/cf/2b/37/cf2b37be4809aae7c995fc072e9fb019.jpg"
          alt="Hero Background"
          className="w-full h-full object-cover brightness-75"
        />

        <div className="absolute top-0 left-0 w-full flex items-center justify-between px-6 md:px-20 py-5 z-20">
          <h1 className="font-bold text-white text-2xl md:text-3xl tracking-wide">
            DREAM <span className="text-amber-900">NEST</span>
          </h1>

          <ul className="hidden md:flex items-center gap-8 text-white text-lg">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <button className="border border-white px-4 py-2 hover:bg-white hover:text-black rounded">
              <Link to="/login">Login</Link>
            </button>
            <button className="bg-white text-black px-4 py-2 rounded hover:bg-gray-800 hover:text-white">
              <Link to="/signup">Sign Up</Link>
            </button>
          </ul>

          <div
            className="md:hidden text-white text-2xl cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </div>
        </div>

        {menuOpen && (
          <div className=" absolute top-16  w-full bg-black bg-opacity-90 text-white flex flex-col items-center gap-6 py-6 z-30">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>AboutUs</Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
            <Link to="/signup" onClick={() => setMenuOpen(false)}>Sign Up</Link>
          </div>
        )}

        <div className="absolute inset-0 flex mt-30 flex-col justify-center items-center text-center text-white px-5 z-10">
          <h2 className="text-4xl md:text-6xl font-semibold leading-snug ">
            Discover. Design. Decorate. <br />
            <span className="text-amber-900">Your Home, Your Style</span>
          </h2>
          <button className="mt-10 bg-white text-black font-semibold px-6 py-3 rounded-full hover:bg-transparent border hover:text-white hover:border-white transition">
            <Link to="/signup">Get Started →</Link>
          </button>
        </div>
      </div>

      <section className="text-center px-6 py-20 bg-gray-50">
        <h2 className="text-4xl font-bold mb-6 text-gray-900">Welcome to DreamNest</h2>
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
          At DreamNest, we create stunning interiors that mirror your personality. 
          Whether it’s minimal, modern, or luxury — our experts design spaces that 
          make your home truly yours.
        </p>

        <div className="flex flex-wrap justify-center gap-10 mt-12">
          <div className="text-center">
            <p className="text-4xl font-bold text-amber-900">200+</p>
            <p className="text-gray-600">Projects Completed</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-amber-900">300+</p>
            <p className="text-gray-600">Design Concepts</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-amber-900">200+</p>
            <p className="text-gray-600">Happy Clients</p>
          </div>
        </div>
      </section>
 <section className="py-16 mt-0 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
          Discover stunning designs, expert advice, and decor ideas to make your dream home a reality.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 overflow-hidden">
            <img
              src="https://i.pinimg.com/736x/4c/7f/23/4c7f231dcb812fc2edf7f686fdf00e14.jpg"
              alt="Interior Design"
              className="h-48 w-full object-cover"
            />
            <div className="p-5">
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Interior Design</h2>
              <p className="text-gray-600 text-sm mb-4">
                Transform your space with modern and elegant interiors.
              </p>
   <Link to={'/login'}>
                <button className="bg-amber-700 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition">
                  Learn More
                </button>
  
    </Link>  
          </div>
          </div>

          <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 overflow-hidden">
            <img
              src="https://i.pinimg.com/736x/da/8f/e0/da8fe00c415efd98642fd98bd9f33d22.jpg"
              alt="Product Collection"
              className="h-48 w-full object-cover"
            />
            <div className="p-5">
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Product Collection</h2>
              <p className="text-gray-600 text-sm mb-4">
                Shop unique and premium decor pieces for your home.
              </p>
    <Link to={'/login'}>
                <button className="bg-amber-700 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition">
                  Explore
                </button>
  
  </Link>           
 </div>
          </div>

          <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 overflow-hidden">
            <img
              src="https://i.pinimg.com/1200x/d0/22/3b/d0223b7dc973321b8fe79c2007c8c285.jpg"
              alt="Book Consultation"
              className="h-48 w-full object-cover"
            />
            <div className="p-5">
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Book Consultation</h2>
              <p className="text-gray-600 text-sm mb-4">
                Get personalized design advice from our experts.
              </p>
<Link to={'/login'}>
               <button className="bg-amber-700 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition">
                  Book Now
                </button>
  
</Link>            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 overflow-hidden">
            <img
              src="https://i.pinimg.com/736x/89/17/67/891767a0c786441b601ce9159edb7640.jpg"
              alt="Estimate Cost"
              className="h-48 w-full object-cover"
            />
            <div className="p-5">
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Estimate Cost</h2>
              <p className="text-gray-600 text-sm mb-4">
                Plan your interiors smartly with our price estimator.
              </p>
<Link to={'/login'}>
                <button className="bg-amber-700 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition">
                  Calculate
                </button>
  
</Link>         </div>
          </div>

        </div>
      </div>
    </section>
      <section className="px-6 md:px-20 mb-20">
        <h2 className="text-4xl font-bold text-center mb-8 text-gray-900">Explore Our Designs</h2>
        <p className="text-center text-gray-600 mb-12">
          Elegant and functional interiors for every space in your home.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 justify-items-center">
          {designs.map((item) => (
            <div  className="text-center group">
              <img
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover mx-auto shadow-md transition-tansform duration-500 group-hover:scale-110"
                src={item.img}
                alt={item.name}
              />
              <h3 className="mt-3 text-lg font-semibold text-gray-800">{item.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="relative group w-full overflow-hidden rounded-2xl shadow-2xl max-w-6xl mx-auto mb-20">
        <img
          src="https://i.pinimg.com/1200x/25/44/a8/2544a87c85c36a744fe80e92edce1c88.jpg"
          alt="Living Room"
          className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"   />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center hover:bg-black/90 items-center text-white text-center p-6">
          <h3 className="text-3xl font-bold mb-3">Luxury Living Room</h3>
          <p className="max-w-xl text-gray-200">
            A balance of warmth and sophistication — experience comfort that feels premium.
          </p>
        </div>
      </section>
<section className="py-20 bg-white lg:ms-20">
  <div className="max-w-7xl mx-auto px-6 text-center">
    <h2 className="text-4xl font-bold mb-6">What Our Clients Say</h2>
    <p className="text-gray-600 mb-12">
      We value every client and their experience with DreamNest.
    </p>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      {testimony.length > 0 ? (
        testimony.map((t) => (
          <div
          
            className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition duration-300"
          >
            <div className="flex justify-center mb-4">
              <span className="text-5xl text-gray-300">❝</span>
            </div>

            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              {t.message}
            </p>

            <h4 className="font-semibold text-xl text-gray-800">– {t.name}</h4>
            <p className="text-sm text-gray-500 mt-1">{t.email}</p>
          </div>
        ))
      ) : (
        <p className="text-gray-500">No testimonials yet.</p>
      )}
    </div>
  </div>
</section>

      <section className="text-center px-6 py-16">
        <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Every home tells a story — let yours be designed by
          <span className="font-semibold text-gray-900">DreamNest</span>.
          From concept to creation, we turn your dream into a masterpiece.
        </p>
      </section>

      <Footer />
    </>
  );
};

export default Home;
