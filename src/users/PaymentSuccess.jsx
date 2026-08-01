import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { paySuccessApi } from "../services/allApis";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const productId = searchParams.get("pid");
    const email = searchParams.get("email");
    const token = sessionStorage.getItem("token");

    if (productId && email && token) {
      const recordPurchase = async () => {
        try {
          await paySuccessApi(
            { productId, email },
            { Authorization: `Bearer ${token}` }
          );
          setLoading(false);
        } catch (err) {
          console.error("Failed to record purchase:", err);
          setLoading(false);
        }
      };
      recordPurchase();
    } else {
      setLoading(false);
    }
  }, [location]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-xl">Processing your payment...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 px-6">
      <FontAwesomeIcon
        icon={faCheckCircle}
        className="text-green-600 text-9xl mb-8"
      />
      <h1 className="text-4xl font-bold text-green-700 mb-4">
        Payment Successful!
      </h1>
      <p className="text-gray-600 mb-8 text-center max-w-md">
        Your payment has been processed successfully. Thank you for your
        purchase!
      </p>
      <button
        onClick={() => navigate("/allproduct")}
        className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition"
      >
        Continue Shopping
      </button>
    </div>
  );
};

export default PaymentSuccess;
