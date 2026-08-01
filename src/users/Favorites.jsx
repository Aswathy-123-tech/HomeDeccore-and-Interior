import React, { useEffect, useState } from "react";
import { getFavoriteApi, removeFavoriteApi } from "../services/allApis";
import { serverUrl } from "../services/serverUrl";

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);

  const reqHeader = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${sessionStorage.getItem("token")}`,
  };

  // Load favorites
  const loadFavorites = async () => {
    try {
      const result = await getFavoriteApi(reqHeader);
      if (result?.status === 200) {
        setFavorites(result.data);
      }
    } catch (err) {
      console.log("Error loading favorites:", err);
    }
  };

  // Delete favorite
  const removeFavorite = async (id) => {
    try {
      const result = await removeFavoriteApi(id, reqHeader);
      if (result?.status === 200){
        loadFavorites(); 
      }
    }catch (err) {
      console.log("Error removing favorite:", err);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  return (
    <div className="mt-20 p-5 min-h-screen">

      <h1 className="text-3xl font-bold text-center mb-8">My Favorites</h1>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-500">No favorites saved</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {favorites.map((fav) => (
            <div
              key={fav._id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-2"
            >
              <img
                src={`${serverUrl}/uploads/${fav.uploadImg}`}
                className="w-full h-60 object-cover rounded-md"
                alt={fav.title}
              />

              <h2 className="text-lg font-semibold mt-2">{fav.title}</h2>
              <p className="text-gray-600">{fav.budget}</p>

              <button
                className="mt-3 bg-red-600 text-white px-4 py-1 rounded-md w-full"
                onClick={() => removeFavorite(fav._id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
