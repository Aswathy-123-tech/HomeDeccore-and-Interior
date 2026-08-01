import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { serverUrl } from "../services/serverUrl";
import { getDesignApi } from "../services/allApis";

const FavDesDetails = () => {
  const location = useLocation();
  const { id } = useParams();
  const { design: navDesign } = location.state || {}; 
  const [design, setDesign] = useState(null);

  const token = sessionStorage.getItem("token") || "";
  const reqHeader = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    const fetchDesignById = async () => {
      try {
        const res = await getDesignApi("", "", reqHeader);
        if (res.status === 200) {
          const allDesigns = res.data || [];
          const mainDesign = allDesigns.find((d) => d._id === id);
          if (mainDesign) {
            setDesign(mainDesign);

          }
        }
      } catch (err) {
        console.error("Error fetching design:", err);
      }
    };

    if (navDesign?.description) {
      setDesign(navDesign);
    } else {
      fetchDesignById();
    }
  }, [id, navDesign]);

  if (!design) return <p className="text-center mt-10">Loading design...</p>;

  
  return (
    <div className="p-8 max-w-4xl mx-auto mt-20">
      {design.uploadImg?.map((img, idx) => (
        <img
          key={idx}
          src={`${serverUrl}/uploads/${img}`}
          alt={design.title}
          className="w-full h-96 object-cover rounded mb-4"
        />
      ))}

      <h2 className="text-3xl font-bold mb-2">{design.title}</h2>
      <p className="text-gray-700 mb-2"><strong>Budget:</strong> {design.budget}</p>
      <p className="text-gray-700 mb-2"><strong>Category:</strong> {design.category}</p>
      {design.style && <p className="text-gray-700 mb-2"><strong>Style:</strong> {design.style}</p>}
      {design.description && <p className="text-gray-700 mb-2"><strong>Description:</strong> {design.description}</p>}

    </div>
  );
};

export default FavDesDetails;
