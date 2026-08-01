import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { bookingApi } from "../services/allApis";

const BookConsultation = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    emailid: "",
    number: "",
    date: "",
    time: "",
    note: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, emailid, number, date, time } = formData;

    if (!name || !emailid || !number || !date || !time) {
      toast.info("Please fill in all required fields!");
      return;
    }

    try {
      setIsSubmitting(true);
      const token = sessionStorage.getItem("token");

      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const result = await bookingApi(formData, reqHeader);

      if (result?.status === 200) {

        setIsSuccess(true);

        setFormData({
          name: "",
          emailid: "",
          number: "",
          date: "",
          time: "",
          note: "",
        });
      } else {
        toast.error("Something went wrong!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Server error!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 flex flex-col items-center justify-center min-h-screen bg-gray-100">

      <ToastContainer position="top-center" autoClose={2000} />

      {isSuccess && (
        <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg text-center animate-fadeIn">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center text-4xl animate-bounce">
              ✓
            </div>
          </div>

          <h2 className="text-3xl font-bold text-green-700 mb-2">
            Booking Confirmed!
          </h2>

          <p className="text-gray-600">
            Thank you for booking your consultation.  
            Our team will contact you shortly!
          </p>

        </div>
      )}

      {!isSuccess && (
        <div className="bg-white shadow-lg rounded-2xl w-full max-w-3xl p-8">
          <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Book Your <span className="text-amber-900">Consultation</span>
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-gray-700 font-medium mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Email Address</label>
              <input
                type="email"
                name="emailid"
                value={formData.emailid}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Contact Number</label>
              <input
                type="text"
                name="number"
                value={formData.number}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                placeholder="Enter your contact number"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">Preferred Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Preferred Time</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Notes</label>
              <textarea
                name="note"
                rows="3"
                value={formData.note}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                placeholder="Any special details?"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 rounded-lg text-white text-lg font-semibold transition ${
                isSubmitting ? "bg-gray-400" : "bg-amber-900 hover:bg-amber-800"
              }`}
            >
              {isSubmitting ? "Booking..." : "Book Consultation"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default BookConsultation;
