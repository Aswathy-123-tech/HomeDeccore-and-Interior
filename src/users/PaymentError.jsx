import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimesCircle } from "@fortawesome/free-solid-svg-icons";

const PaymentError = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-red-50 px-6">
      <FontAwesomeIcon
        icon={faTimesCircle}
        className="text-red-600 text-9xl mb-8"
      />
      <h1 className="text-4xl font-bold text-red-700 mb-4">
        Payment Failed!
      </h1>
      <p className="text-gray-600 mb-8 text-center max-w-md">
        There was an error processing your payment. Please try again or contact
        support if the problem persists.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => navigate("/")}
          className="bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition"
        >
          Retry Payment
        </button>
        <button
          onClick={() => navigate("/allproduct")}
          className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition"
        >
          Back to Shop
        </button>
      </div>
    </div>
  );
};

export default PaymentError;
