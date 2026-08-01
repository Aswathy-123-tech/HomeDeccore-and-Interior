import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import UserSideBar from "./component/UserSidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faSolidHeart } from "@fortawesome/free-solid-svg-icons";
import { faHeart as faRegularHeart } from "@fortawesome/free-regular-svg-icons";
import { getDesignApi, favoriteApi, removeFavoriteApi, getFavoriteApi } from "../services/allApis";
import { serverUrl } from "../services/serverUrl";

const UserDesigns = () => {
  const navigate = useNavigate();
  const { category: paramCategory } = useParams();
  const location = useLocation();
  const category = location.state?.category || paramCategory ;

  const [allDesigns, setAllDesigns] = useState([]);
  const [favIds, setFavIds] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [loading, setLoading] = useState(false);

  const token = sessionStorage.getItem("token");
  const reqHeader =  { Authorization: `Bearer ${token}` };

  const getAllFavorites = async () => {
    if (!token) return;
    try {
      const res = await getFavoriteApi(reqHeader);
      if (res?.status === 200) {
        const favData = res.data || [];
        setFavIds(favData.map(f => f.favId)); 
      }
    } catch (err) {
      console.error("Error fetching favorites:", err);
    }
  };

  const getAllDesigns = async () => {
    setLoading(true);
    try {
      const res = await getDesignApi(category, searchKey, reqHeader);
      if (res?.status === 200) {
        setAllDesigns(res.data || []);
      }
    } catch (err) {
      console.error("Error fetching designs:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async (item) => {
    const isFav = favIds.includes(item._id);

    try {
      if (isFav) {
        await removeFavoriteApi(item._id, reqHeader);
        setFavIds(prev => prev.filter(id => id !== item._id));
      } else {
        await favoriteApi(item._id, {
          title: item.title,
          budget: item.budget,
          uploadImg: item.uploadImg,
        }, reqHeader);
        setFavIds(prev => [...prev, item._id]);
      }
    } catch (err) {
      console.error("toggleFavorite error:", err);
    }
  };

  const isFavorited = (designId) => favIds.includes(designId);

  useEffect(() => {
    if (token) {
      getAllDesigns();
      getAllFavorites();
    }
  }, [category, searchKey]);

  return (
    <div className="flex flex-col mt-20 lg:flex-row min-h-screen bg-gray-100">
      <UserSideBar />

      <div className="flex-1 overflow-y-auto min-h-screen lg:ms-30 p-5">
        <h1 className="text-3xl font-bold text-center mb-8">
          {category ? `${category} Designs` : "All Designs"}
        </h1>

        <div className="flex justify-center mb-10">
          <input
            value={searchKey}
            onChange={(e) => setSearchKey(e.target.value)}
            type="text"
            placeholder="Search designs..."
            className="w-full max-w-md border border-gray-300 rounded-lg p-2"
          />
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Loading designs...</p>
        ) : allDesigns.length > 0 ? (
          <div className="grid grid-cols-2 mt-10 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {allDesigns.map((item) => {
              const imgUrl = `${serverUrl}/uploads/${item.uploadImg?.[0] || ""}`;
              return (
                <div key={item._id} className="relative bg-white rounded-lg shadow-md hover:shadow-lg transition">
                  <img
                    onClick={() => navigate(`/design-details/${item._id}`)}
                    src={imgUrl}
                    alt={item.title}
                    className="w-full h-60 object-cover cursor-pointer"
                  />

                  <button
                    className="absolute top-2 right-2 text-red-500 text-2xl z-10"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(item);
                    }}
                    aria-label="toggle favorite"
                  >
                    <FontAwesomeIcon icon={isFavorited(item._id) ? faSolidHeart : faRegularHeart} />
                  </button>

                  <div className="p-3 text-center">
                    <h2 className="text-lg font-semibold">{item.title}</h2>
                    <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-center text-gray-500">No designs available</p>
        )}
      </div>
    </div>
  );
};

export default UserDesigns;
