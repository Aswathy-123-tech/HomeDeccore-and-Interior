import { faFacebook, faSquareInstagram, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import BookConsultation from './Booking'
import { faCouch, faKitchenSet, faShirt } from "@fortawesome/free-solid-svg-icons";
import UserSideBar from './component/UserSidebar'
import { getApprovedTestiApi } from '../services/allApis'

const UserHome = () => {
  const navigate = useNavigate()
  const [testimony, setTestimony] = useState([])


  const cards = [
    {
      icon: faCouch,
      title: "Full Home Interior",
      desc: "Know the estimated price for your full home interiors.",
      link: "/estimate/fullhome",
    },
    {
      icon: faKitchenSet,
      title: "Kitchen",
      desc: "Get an approximate costing for your kitchen interior.",
      link: "/estimate/kitchen",
    },
    {
      icon: faShirt,
      title: "Wardrobe",
      desc: "Our estimate for your dream wardrobe design.",
      link: "/estimate/wardrobe",
    },
  ];
  const categories = [
    {
      title: "Decor items",
      desc: "Bring your walls to life with stunning art pieces.",
      img: "https://www.homesake.in/cdn/shop/files/IH0E062.jpg?v=1755861768&width=1445",
      link: "wallart",
    },
    {
      title: "Furniture",
      desc: "Modern and timeless pieces for every space.",
      img: "https://interio.com/media/catalog/product/cache/492d93e82bd714043910b2e2742f7e32/d/i/dinchr034_feature_a2_413_440.jpg",
      link: "furniture",
    },
    {
      title: "Lighting",
      desc: "Brighten your home with our stylish lighting range.",
      img: "https://urbandrapes.in/wp-content/uploads/2024/05/816gIaUMfEL._SX522_.jpg",
      link: "lighting",
    },
  ]; const packages = [
    {
      name: "Basic Plan",
      price: "₹1,499 / room",
      features: [
        "2D Design Layout",
        "Color Scheme Selection",
        "Basic Furniture Suggestions",
        "Online Consultation (1 hour)",
      ],
      color: "bg-red-50",
    },
    {
      name: "Premium Plan",
      price: "₹3,499 / room",
      features: [
        "3D Visualization",
        "Customized Furniture Ideas",
        "Lighting & Decor Plan",
        "Two Revisions",
        "Dedicated Designer Support",
      ],
      color: "bg-red-50",
    },
    {
      name: "Luxury Plan",
      price: "₹6,999 / room",
      features: [
        "Full Interior Design Package",
        "On-site Visit (optional)",
        "Material & Vendor Recommendations",
        "Unlimited Revisions",
        "Priority Support & Execution Help",
      ],
      color: "bg-red-50",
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
      <div className=" w-full">
        <div className="flex min-h-screen">
          <UserSideBar />

          <div className="flex-1 lg:ml-20 mt-0 lg:mt-0">
            <section className="relative flex items-center justify-center text-center h-screen bg-black text-white">
              <img
                src="https://i.pinimg.com/736x/32/70/19/327019fcf88b1464c76ff6e4a214f4ed.jpg"
                alt="Home Design"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50"></div>

              <div className="relative z-10 px-4">
                <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-snug">
                  Discover. Design. Decorate.
                  <br />
                  Your Home, Your Style.
                </h2>
                <a
                  href="#section"
                  className="inline-block bg-white text-black px-6 py-3 rounded-md font-semibold hover:bg-transparent hover:text-white border border-white transition"
                >
                  Learn More →
                </a>
              </div>
            </section>
          </div>
        </div>
        <h1 id='section' className='text-center text-4xl pt-10'>Welcome to DreamNest</h1>
        <p className='text-center text-xl ms-10 text-gray-700 px-5 md:px-20 py-10'>
          At DreamNest, we bring you creative home décor ideas and personalized design solutions. From exploring inspiring room designs to sharing your own photos for tailored décor suggestions, we make designing your dream space simple, interactive, and fun.
        </p>

        <div className="mt-20 mb-24 px-6 sm:px-10 md:px-16 lg:px-24">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12">
            Explore Our <span className='text-amber-900'>Design Categories</span>
          </h2>

          <div className="grid grid-cols-1 mt-20 sm:grid-cols-2 md:grid-cols-3 ms-15 lg:grid-cols-5 gap-6 sm:gap-8">
            {[
              {
                title: "Living Rooms",
                img: "https://i.pinimg.com/1200x/ee/8a/66/ee8a663db335f57e05e132c9aeb15e6b.jpg",
              },
              {
                title: "Bedrooms",
                img: "https://i.pinimg.com/1200x/d9/f5/08/d9f508c7eb80a88ba1775db4262f007e.jpg",
              },
              {
                title: "Kitchen",
                img: "https://i.pinimg.com/1200x/47/e2/48/47e248d904ad7c985437491b4eb48da0.jpg",
              },
              {
                title: "Bathroom",
                img: "https://i.pinimg.com/1200x/db/a1/ed/dba1ed2969832a54cb1e641f500646ac.jpg",
              },
              {
                title: "Dining Hall",
                img: "https://i.pinimg.com/1200x/bb/0f/4e/bb0f4e91fce2c428674e1d5cac09cb0a.jpg",
              },
            ].map((cat, i) => (
              <div
                key={i}
                onClick={() => navigate(`/user-design/${cat.title}`, { state: { category: cat.title } })} className="relative group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-500 cursor-pointer"
              >
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-56 sm:h-64 md:h-72 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition duration-500"></div>

                <div className="absolute bottom-5 left-0 right-0 text-center">
                  <h2 className="text-xl sm:text-2xl font-semibold text-white  drop-shadow-md group-hover:scale-105 transition-transform duration-300">
                    {cat.title}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        </div>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-6">Our Services</h2>
            <p className="text-gray-600  mb-12">We provide premium interior design services tailored to your style and space.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-orange-50 p-6 rounded-lg lg:ms-20 shadow-xl hover:shadow-lg transition">
                <h3 className="text-xl text-amber-900 font-semibold mb-2">Living Room Designs</h3>
                <p className="text-gray-500">Modern, cozy, and elegant designs to make your living space inviting.</p>
              </div>
              <div className="bg-orange-50 p-6 rounded-lg shadow-xl hover:shadow-lg transition">
                <h3 className="text-xl text-amber-900 font-semibold mb-2">Bedroom Makeovers</h3>
                <p className="text-gray-500">Stylish and relaxing bedroom layouts for a perfect night’s sleep.</p>
              </div>
              <div className="bg-orange-50 p-6 rounded-lg shadow-xl hover:shadow-lg transition">
                <h3 className="text-xl text-amber-900 font-semibold mb-2">Wardrobe & Storage</h3>
                <p className="text-gray-500">Custom wardrobes and smart storage solutions to maximize space.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 ms-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
              Elegant <span className="text-amber-900">Wardrobe Designs</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto mb-10">
              Discover sleek, space-saving, and luxury wardrobe designs that perfectly
              blend style and functionality. From modern sliding doors to elegant
              wooden finishes — we bring your dream storage space to life.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  id: 1,
                  category: "Wardrobe",
                  title: "Modern Sliding Wardrobe",
                  img: "https://i.pinimg.com/1200x/e8/7d/a0/e87da07ed332d93a6e0dd2da2df59a07.jpg",
                },
                {
                  id: 2,
                  category: "Wardrobe",

                  title: "Classic Wooden Wardrobe",
                  img: "https://i.pinimg.com/736x/0c/1d/90/0c1d90f1c86a3c6c9d21e3d014f47094.jpg",
                },
                {
                  id: 3,
                  category: "Wardrobe",
                  title: "Minimalist Glass Wardrobe",
                  img: "https://i.pinimg.com/1200x/fc/5b/18/fc5b18ec29902ebdda134c04ea92bb07.jpg",
                },
              ].map((cat) => (
                <div
                  key={cat.id}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-transform transform hover:-translate-y-1"
                >
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="w-full h-60 object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-5 text-center">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      {cat.title}
                    </h3>
                    <button
                      onClick={() => navigate(`/user-design/${cat.category}`, { state: { category: cat.category } })}
                      className="bg-amber-900 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition"
                    >
                      View Designs
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        <div className="p-6">
          <p className="text-amber-800 text-center text-2xl mb-12">Take a look at some of our recent interior projects.</p>

          <div className="flex flex-wrap justify-center gap-10">
            <img
              className="w-70 h-44 object-cover  hover:scale-105 transition-transform duration-300"
              src="https://i.pinimg.com/1200x/14/8f/3d/148f3da6023293f07f33695577231ef0.jpg"
              alt=""
            />
            <img
              className="w-70 h-44 object-cover  hover:scale-105 transition-transform duration-300"
              src="https://i.pinimg.com/1200x/df/f7/96/dff7964b13a41e36a12e38777a5adc64.jpg"
              alt=""
            />
            <img
              className="w-70 h-44 object-cover  hover:scale-105 transition-transform duration-300"
              src="https://i.pinimg.com/1200x/f3/4c/a5/f34ca531f4c7c6ea2b9dc68d69522604.jpg"
              alt=""
            />
          </div>

          <div className="flex flex-wrap justify-center gap-10 mt-10">
            <img
              className="w-70 h-44 object-cover  hover:scale-105 transition-transform duration-300"
              src="https://i.pinimg.com/1200x/e3/c7/13/e3c7131ea53be4ee7012c6cf7ee558e4.jpg"
              alt=""
            />
            <div className="bg-gray-100 shadow-lg flex items-center justify-center w-70 h-44  hover:bg-gray-200 transition">
              <h1 className="text-lg font-semibold">Featured designs</h1>
            </div>
            <img
              className="w-70 h-44 object-cover  hover:scale-105 transition-transform duration-300"
              src="https://i.pinimg.com/736x/73/17/13/73171343bd0325ff27a8d0f700a4f4dd.jpg"
              alt=""
            />
          </div>

          <div className="flex flex-wrap justify-center gap-10 mt-10">
            <img
              className="w-70 h-44 object-cover  hover:scale-105 transition-transform duration-300"
              src="https://i.pinimg.com/736x/b3/de/de/b3dede6bfcf627f9d83c0ab415b5f97a.jpg"
              alt=""
            />
            <img
              className="w-70 h-44 object-cover  hover:scale-105 transition-transform duration-300"
              src="https://i.pinimg.com/736x/44/d2/58/44d2582cc30370d09c2763d45d3f2c3a.jpg"
              alt=""
            />
            <img
              className="w-70 h-44 object-cover  hover:scale-105 transition-transform duration-300"
              src="https://i.pinimg.com/1200x/74/8d/bb/748dbb1c05e1acf784db3e2a804b4b87.jpg"
              alt=""
            />
          </div>
        </div>

        <div className="min-h-screen bg-gray-50 lg:ms-30 py-12 px-6">

          <div className="text-center  mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-3">
              Compare Our Packages
            </h1>
            <p className="text-gray-600">
              Choose a design plan that fits your style, space, and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`${pkg.color} rounded-2xl shadow-lg p-8 flex flex-col justify-between hover:scale-105 transition-transform`}
              >
                <div>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-2 text-center">
                    {pkg.name}
                  </h2>
                  <p className="text-3xl font-bold text-gray-700 text-center mb-6">
                    {pkg.price}
                  </p>
                  <ul className="space-y-3 text-gray-700">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-green-600 font-bold">✔</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => navigate("/book")}
                  className="mt-8 bg-amber-900 text-white py-2 rounded-lg hover:bg-amber-800 transition"
                >
                  Book Consultation
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="py-30 bg-white">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">
              Get the estimate for your <span className="text-amber-800">Home</span>
            </h2>
            <p className="text-gray-600 mt-2">
              Calculate the approximate cost of doing up your home interiors
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 px-6">
            {cards.map((card, index) => (
              <div
                key={index}
                className="bg-white shadow-md hover:shadow-xl rounded-2xl p-6 w-[300px] transition-all duration-300 border border-gray-100"
              >
                <div className="flex justify-center items-center mb-4">
                  <div className="bg-gray-200 text-amber-800 p-4 rounded-full">
                    <FontAwesomeIcon icon={card.icon} className="text-2xl" />
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-center mb-2">
                  {card.title}
                </h3>

                <p className="text-gray-600 text-center mb-6 text-sm">
                  {card.desc}
                </p>

                <div className="flex justify-center">
                  <button
                    onClick={() => (window.location.href = card.link)}
                    className="bg-amber-900 text-white px-8 py-2 rounded-full hover:bg-amber-800 transition-all"
                  >
                    CALCULATE →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>


        <section className=" ms-20 py-20 bg-gradient-to-r from-gray-50 to-white">
          <div className="max-w-7xl  mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-8">
              Shop  <span className="text-amber-800">Now</span>
            </h2>

            <p className="text-gray-600 mb-12">
              Discover elegant pieces from our exclusive décor collections.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {categories.map((cat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
                >
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="w-full h-64 object-cover rounded-t-2xl"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">
                      {cat.title}
                    </h3>
                    <p className="text-gray-600 mb-5">{cat.desc}</p>
                    <button
                      onClick={() => navigate(`/shop/${cat.title}`, { state: { category: cat.title } })} className="bg-amber-900 text-white px-6 py-2 rounded-full shadow hover:bg-amber-800 transition"
                    >
                      Shop Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <button
                onClick={() => navigate("/allproduct")}
                className="bg-black text-white px-8 py-3 rounded-lg shadow-md hover:bg-gray-800 transform hover:scale-105 transition"
              >
                View All Products →
              </button>
            </div>
          </div>
        </section>
        <section className="bg-gray-50 py-20 px-6 md:px-16">
          <div className="max-w-6xl ms-20 gap-10 items-center">

            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-800">
                Transform Your Space with Our Experts
              </h2>
              <p className="text-gray-600 ">
                Ready to give your home a new look? At <span className="font-semibold text-amber-700">DreamNest</span>,
                we connect you with professional designers who turn your ideas into elegant, functional designs.
                Whether you’re remodeling a single room or designing a whole home, our team will guide you every step of the way.
              </p>
              <p className="text-gray-600 ">
                Book a personalized consultation to discuss your preferences,
                get design recommendations, and receive a project estimate tailored just for you.
              </p>

            </div>
          </div>
        </section>
        <BookConsultation />
        <section className="py-20 bg-white lg:ms-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-6">What Our Clients Say</h2>
            <p className="text-gray-600 mb-12">
              We value every client and their experience with DreamNest.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {testimony.length > 0 ? (
                testimony.map((t, index) => (
                  <div
                    key={index}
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
      </div>

      <div className="bg-gray-300 p-10 lg:ms-30 sm:p-20 m-4 sm:m-10 shadow rounded-lg">
        <h1 className="text-center text-2xl sm:text-3xl font-bold mb-5">Contact Us</h1>
        <p className="text-center text-gray-700 mb-5 px-4 sm:px-20">
          We’d love to hear from you! Whether you have questions, need design assistance,
          or want to share your feedback, we’re here to help.
        </p>


        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 p-8 bg-gray-50 rounded-xl shadow-md">
          <div className="flex flex-col gap-4 text-gray-700 text-center lg:text-left">
            <p>📍 <span className="font-semibold">Address:</span> DreamNest, Kochi</p>
            <p>📞 <span className="font-semibold">Phone:</span> +91 9646882452</p>
            <p>✉️ <span className="font-semibold">Email:</span> support@DreamNest.com</p>

            <div className="flex justify-center lg:justify-start gap-6 text-black text-2xl mt-4">
              <FontAwesomeIcon icon={faFacebook} className="hover:text-blue-600 cursor-pointer" />
              <FontAwesomeIcon icon={faSquareInstagram} className="hover:text-pink-500 cursor-pointer" />
              <FontAwesomeIcon icon={faXTwitter} className="hover:text-sky-500 cursor-pointer" />
              <FontAwesomeIcon icon={faEnvelope} className="hover:text-red-500 cursor-pointer" />
            </div>
          </div>

          <div className="w-full lg:w-2/3 h-[400px] rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2007012.4760307001!2d73.3908972391203!3d11.24968336477791!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba669b06b0e7db5%3A0x1fe98c0e5124c13a!2sAvasa%20Designs%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1759465879625!5m2!1sen!2sin"
              style={{ border: 0, width: "100%", height: "100%" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
      <div className='ms-0 lg:ms-25'>
        <Footer />

      </div>    </>
  )
}

export default UserHome
