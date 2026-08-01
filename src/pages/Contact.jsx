import { faFacebook, faSquareInstagram, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import Footer from '../components/Footer';
import { toast, ToastContainer } from "react-toastify";
import { addtestiApi } from '../services/allApis';
import UserSideBar from '../users/component/UserSidebar';

const Contact = () => {

  const [testimony, setTestimony] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleTestimonySubmit = async (e) => {
    e.preventDefault();
    if (!testimony.name || !testimony.email || !testimony.message) {
      toast.info("All fields required!");
      return;
    }

    const result = await addtestiApi(testimony);

    if (result.status === 200) {
      toast.success("Thanks for sharing your testimony!");
      setTestimony({ name: "", email: "", message: "" });
    } else {
      toast.error("Something went wrong!");
    }
  };


  return (
<div>
  <UserSideBar/>
      <div className="flex flex-col ms-20 min-h-screen">
  
        <div className="bg-gray-300 p-10 sm:p-20 m-4 sm:m-10 shadow rounded-lg">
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
  
          <div className="mt-16 p-8 bg-white shadow-lg rounded-xl">
            <h2 className="text-2xl font-bold text-center mb-6">Share Your Testimony</h2>
  
            <form onSubmit={handleTestimonySubmit} className="space-y-4 max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-2 border rounded-lg"
                value={testimony.name}
                onChange={(e) => setTestimony({ ...testimony, name: e.target.value })}
              />
  
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-2 border rounded-lg"
                value={testimony.email}
                onChange={(e) => setTestimony({ ...testimony, email: e.target.value })}
              />
  
              <textarea
                rows="4"
                placeholder="Write your testimony..."
                className="w-full px-4 py-2 border rounded-lg"
                value={testimony.message}
                onChange={(e) => setTestimony({ ...testimony, message: e.target.value })}
              ></textarea>
  
              <button
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
              >
                Submit Testimony
              </button>
            </form>
          </div>
        </div>
        <ToastContainer theme="colored" position="top-center" autoClose={2000}/>
        <Footer />
      </div>
  
</div>  );
};

export default Contact;
