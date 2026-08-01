import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getProductApi } from "../services/allApis";
import { serverUrl } from "../services/serverUrl";

const Shope = () => {
  const navigate = useNavigate();
  const { category: paramCategory } = useParams(); // get from /shop/:name
  const location = useLocation();

  // get from either params or state
  const category = location.state?.category || paramCategory || "";

  const [products, setProducts] = useState([]);

  const getAProducts = async (tok) => {
    const reqHeader = {
      "Authorization":`Bearer ${tok}`
    }
    try {
      const result = await getProductApi(category,reqHeader); // ✅ fetch only by category
      if (result.status === 200) {
        setProducts(result.data);
      } else {
        console.error("Error fetching products:", result);
      }
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    if(sessionStorage.getItem("token")){
      const tok = sessionStorage.getItem("token")
    getAProducts(tok);
    }
  }, [category]);

  const handleViewDetails = (id) => {
    navigate(`/product/${id}`);
  };

  return (
<div>
      <div className="min-h-screen bg-gray-50 py-12 px-6">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-6 text-gray-800">
          🛋️ {category ? `${category} Collection` : "DreamNest Decor Store"}
        </h1>
        <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
          Discover stylish décor accessories to complete your home interiors.
        </p>
  
        {products.length === 0 ? (
          <p className="text-center text-gray-500">No products found for this category.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4 flex flex-col items-center"
              >
                <img
                  src={`${serverUrl}/uploads/${item.uploadImg[0]}`}
                  alt={item.Pname}
                  className="w-52 h-52 object-cover rounded-xl mb-4"
                />
                <h2 className="text-lg font-semibold">{item.Pname}</h2>
                <p className="text-gray-500 text-sm">{item.category}</p>
                <p className="text-xl font-bold mt-2 text-gray-800">₹{item.price}</p>
                <button
                  onClick={() => handleViewDetails(item._id)}
                  className="mt-4 bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
  
</div>  );
};

export default Shope;
