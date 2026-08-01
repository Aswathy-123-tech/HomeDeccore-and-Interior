import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faSolidHeart } from "@fortawesome/free-solid-svg-icons";
import { faHeart as faRegularHeart } from "@fortawesome/free-regular-svg-icons";
import { getDesignApi, favoriteApi, removeFavoriteApi, getFavoriteApi } from "../services/allApis";
import { serverUrl } from "../services/serverUrl";
import UserSideBar from "./component/UserSidebar";

const DesignDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [design, setDesign] = useState(null);
  const [relatedDesigns, setRelatedDesigns] = useState([]);
  const [favIds, setFavIds] = useState([]);
  const token = sessionStorage.getItem("token");
  const reqHeader = token ? { "Content-Type": "application/json", Authorization: `Bearer ${token}` } : {};

  const toggleFavorite = async (item) => {
    const isFav = favIds.includes(item._id);
    try {
      if (isFav) {
        await removeFavoriteApi(item._id, reqHeader);
        setFavIds(prev => prev.filter(i => i !== item._id));
      } else {
        await favoriteApi(item._id, { title: item.title, budget: item.budget, uploadImg: item.uploadImg }, reqHeader);
        setFavIds(prev => [...prev, item._id]);
      }
    } catch (err) {
      console.error("toggleFavorite error:", err);
    }
  };

  const isFavorited = (designId) => favIds.includes(designId);

  useEffect(() => {
    const getDesigns = async () => {
      try {
        const res = await getDesignApi("", "", reqHeader);
        const allDesigns = res.status === 200 ? res.data || [] : [];

        const mainDesign = allDesigns.find(des => des._id === id);
        setDesign(mainDesign);

        if (!mainDesign) return;

        const related = allDesigns.filter(
          des => des._id !== id && des.category === mainDesign.category
        );
        setRelatedDesigns(related);

        const favRes = await getFavoriteApi(reqHeader);
        if (favRes.status === 200) setFavIds(favRes.data.map(f => f.favId));
      } catch (err) {
        console.error(err);
      }
    };

    getDesigns();
  }, [id]);

  if (!design) return <p className="text-center mt-10">Loading...</p>;

  return (


<>
<UserSideBar/>
      <div className="p-5 mt-20 ms-30">
  
        <div className="flex flex-col lg:flex-row gap-8 bg-white p-5 rounded-lg shadow-md">
          <div className="relative">
            <img
              src={`${serverUrl}/uploads/${design.uploadImg?.[0]}`}
              alt={design.title}
              className="w-full lg:w-[500px] h-[400px] object-cover rounded-lg"
            />
            <button
              className="absolute top-2 right-2 text-red-500 text-3xl"
              onClick={() => toggleFavorite(design)}
            >
              <FontAwesomeIcon icon={isFavorited(design._id) ? faSolidHeart : faRegularHeart} />
            </button>
          </div>
  
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-4">{design.title}</h1>
            <p className="text-gray-600 mb-4">{design.description}</p>
            <p><strong>Style:</strong> {design.style}</p>
            <p><strong>Size:</strong> {design.size}</p>
            <p><strong>Budget:</strong> {design.budget}</p>
            <button
              onClick={() => navigate("/book")}
              className="mt-4 bg-gray-800 text-white px-6 py-2 rounded-lg"
            >
              Book Consultation
            </button>
          </div>
        </div>
  
        {relatedDesigns.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold mb-6">Related Designs</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedDesigns.map(item => (
                <div
                  key={item._id}
                  className="relative bg-white rounded-lg shadow-md hover:shadow-lg transition cursor-pointer"
                  onClick={() => navigate(`/design-details/${item._id}`)}
                >
                  <img
                    src={`${serverUrl}/uploads/${item.uploadImg?.[0]}`}
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <button
                    className="absolute top-2 right-2 text-red-500 text-2xl"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(item);
                    }}
                  >
                    <FontAwesomeIcon icon={isFavorited(item._id) ? faSolidHeart : faRegularHeart} />
                  </button>
                  <div className="p-3 text-center">
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-gray-500 text-sm line-clamp-2">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
  
</>  );
};

export default DesignDetails;
