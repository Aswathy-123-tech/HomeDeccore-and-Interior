import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAProductApi, makePaymentApi } from "../services/allApis";
import { serverUrl } from "../services/serverUrl";
import { loadStripe } from "@stripe/stripe-js";
import { toast } from "react-toastify";

const ViewProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [token, setToken] = useState("");

  const fetchProduct = async () => {
    try {
      const result = await getAProductApi(id);
      if (result.status === 200) {
        setProduct(result.data);
      } else {
        console.error("Product not found:", result);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  useEffect(() => {
    const tok = sessionStorage.getItem("token");
    if (tok) setToken(tok);
  }, []);

  const handleBuy = async () => {
    if (!product) return;

    try {
      const stripe = await loadStripe(
        "pk_test_51SMqedFjGo0BUpcd6SjmBbOOB6vma820ynwtT0dpZSDtVBbuXtVYoLZJNgpS70lbaOEDmhPgwkvVlJ9YCIZJC0C300C5ghl68w"
      );

      const reqBody = { productDetails: product };
      const reqHeader = { Authorization: `Bearer ${token}` };


const result = await makePaymentApi(reqBody,reqHeader)
console.log(result);
const checkoutUrl = result?.data?.url;
if(checkoutUrl){
  window.location.href = checkoutUrl;
}else{
  toast.error("something went wrong")
}

    } catch (error) {
      console.error("Error during payment:", error);
      alert("Payment failed. Try again.");
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-gray-600">
        <h2 className="text-2xl font-semibold mb-4">Loading product...</h2>
        <button
          onClick={() => navigate("/allproduct")}
          className="bg-black text-white px-5 py-2 rounded-lg"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <button
        onClick={() => navigate("/allproduct")}
        className="mb-8 bg-gray-200 px-5 py-2 rounded-lg hover:bg-gray-300 transition"
      >
        ← Back to Shop
      </button>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="flex justify-center">
          <img
            src={
              product?.uploadImg?.[0]
                ? `${serverUrl}/uploads/${product.uploadImg[0]}`
                : "/placeholder.png"
            }
            alt={product?.Pname || "Product Image"}
            className="w-full max-w-md h-[450px] object-cover rounded-2xl shadow-md"
          />
        </div>

        <div className="flex flex-col justify-start">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            {product?.Pname}
          </h1>
          <p className="text-gray-500 text-lg mb-2">{product?.category}</p>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            {product?.description}
          </p>

          <p className="text-3xl font-semibold text-gray-900 mb-8">
            ₹{product?.price}
          </p>

          <div className="flex gap-4">
            <button
              onClick={handleBuy}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewProduct;
