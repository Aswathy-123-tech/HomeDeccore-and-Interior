import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen } from "@fortawesome/free-solid-svg-icons";
import { faHeart as faSolidHeart } from "@fortawesome/free-solid-svg-icons";
import { faHeart as faRegularHeart } from "@fortawesome/free-regular-svg-icons";
import { serverUrl } from "../services/serverUrl";
import UserSideBar from "./component/UserSidebar";

import {
  getFavoriteApi,
  removeFavoriteApi,
  favoriteApi,
  updateProfileuserApi,
  getPurchasedProductsApi,
} from "../services/allApis";

const DEFAULT_AVATAR =
  "https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    username: "",
    email: "",
    profile: DEFAULT_AVATAR,
    bio: "",
    password: "",
    cPassword: "",
  });
  const [profileFile, setProfileFile] = useState(null);
  const [token, setToken] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [purchasedProducts, setPurchasedProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("favorites"); // Tab state
  const [showEditModal, setShowEditModal] = useState(false);

  const reqHeader = { Authorization: `Bearer ${token}` };

  // Load token and user info
  useEffect(() => {
    const tok = sessionStorage.getItem("token");
    if (tok) setToken(tok);

    const existingUser = JSON.parse(sessionStorage.getItem("existingUser"));
    if (existingUser) {
      setUser({
        username: existingUser.username || "",
        email: existingUser.email || "",
        profile: existingUser.profile
          ? `${serverUrl}/uploads/${existingUser.profile}`
          : DEFAULT_AVATAR,
        bio: existingUser.bio || "",
        password: "",
        cPassword: "",
      });
    }
  }, []);

  // Fetch favorites
  const getFavorites = async () => {
    try {
      const res = await getFavoriteApi(reqHeader);
      if (res?.status === 200) setFavorites(res.data || []);
    } catch (err) {
      console.error("Error fetching favorites:", err);
    }
  };

  // Fetch purchased products
  const fetchPurchased = async () => {
    try {
      const res = await getPurchasedProductsApi(reqHeader);
      if (res.status === 200) setPurchasedProducts(res.data);
    } catch (err) {
      console.log("Purchase fetch error", err);
    }
  };

  useEffect(() => {
    if (token) {
      getFavorites();
      fetchPurchased();
    }
  }, [token]);

  const isFavorited = (designId) => favorites.some((fav) => fav.favId === designId);

  const toggleFavorite = async (design) => {
    try {
      if (isFavorited(design.favId)) {
        await removeFavoriteApi(design.favId, reqHeader);
        setFavorites((prev) => prev.filter((f) => f.favId !== design.favId));
      } else {
        await favoriteApi(
          design.favId,
          {
            title: design.title,
            budget: design.budget,
            uploadImg: design.uploadImg,
            category: design.category,
          },
          reqHeader
        );
        setFavorites((prev) => [...prev, { ...design }]);
      }
    } catch (err) {
      console.error("Favorite toggle error:", err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => setProfileFile(e.target.files[0]);

  const handleProfileSave = async () => {
    if (user.password && user.password !== user.cPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("username", user.username);
      formData.append("bio", user.bio);
      if (user.password) formData.append("password", user.password);
      if (profileFile) formData.append("profile", profileFile);

      const res = await updateProfileuserApi(formData, reqHeader);
      if (res?.status === 200) {
        const updatedUser = res.data;
        const profileUrl = updatedUser.profile
          ? `${serverUrl}/uploads/${updatedUser.profile}`
          : DEFAULT_AVATAR;

        setUser({ ...updatedUser, profile: profileUrl, password: "", cPassword: "" });
        sessionStorage.setItem(
          "existingUser",
          JSON.stringify({ ...updatedUser, profile: updatedUser.profile })
        );
        setShowEditModal(false);
        alert("Profile updated successfully!");
      } else {
        alert(res?.data?.message || "Failed to update profile");
      }
    } catch (err) {
      console.error("Profile update error:", err);
      alert("Something went wrong while updating profile");
    }
  };

  const handleRemoveProfilePic = async () => {
    try {
      const formData = new FormData();
      formData.append("profile", "");

      const res = await updateProfileuserApi(formData, reqHeader);
      if (res?.status === 200) {
        setUser((prev) => ({ ...prev, profile: DEFAULT_AVATAR }));
        sessionStorage.setItem(
          "existingUser",
          JSON.stringify({ ...res.data, profile: "" })
        );
        setProfileFile(null);
        alert("Profile photo removed successfully!");
      } else {
        alert(res?.data?.message || "Failed to remove profile photo");
      }
    } catch (err) {
      console.error("Error removing profile photo:", err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="flex flex-col mt-20 min-h-screen bg-gray-50">
      <UserSideBar />
      <div className="flex-1 p-8 lg:p-12 lg:ms-20 md:ms-30 max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="relative">
            <img
              src={user.profile}
              alt="profile"
              className="w-36 h-36 lg:w-48 lg:h-48 rounded-full border-4 border-white shadow-md object-cover"
            />
            <button
              onClick={() => setShowEditModal(true)}
              className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full shadow hover:bg-blue-700 transition"
            >
              <FontAwesomeIcon icon={faPen} />
            </button>
          </div>
          <h1 className="mt-4 text-3xl font-bold text-gray-800">
            {user.username || "No Name"}
          </h1>
          <p className="text-gray-500 mt-1">{user.email || "-"}</p>
          <p className="mt-4 text-gray-700">{user.bio || "No bio added yet."}</p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-6 space-x-4">
          <button
            className={`px-4 py-2 rounded-t-lg ${
              activeTab === "favorites" ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => setActiveTab("favorites")}
          >
            Favorites ❤️
          </button>
          <button
            className={`px-4 py-2 rounded-t-lg ${
              activeTab === "purchased" ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => setActiveTab("purchased")}
          >
            Purchased 🛒
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "favorites" && (
          <div>
            {favorites.length === 0 ? (
              <p className="text-gray-500 text-center">No favorites added yet</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {favorites.map((fav) => (
                  <div
                    key={fav._id}
                    className="relative rounded-lg shadow-md overflow-hidden cursor-pointer"
                    onClick={() => navigate(`/favdes-details/${fav.favId}`, { state: { design: fav } })}
                  >
                    <img
                      src={
                        fav.uploadImg?.[0]
                          ? `${serverUrl}/uploads/${fav.uploadImg[0]}`
                          : "https://via.placeholder.com/300"
                      }
                      alt={fav.title || "Untitled"}
                      className="w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <button
                      className="absolute top-2 right-2 text-red-500 text-2xl z-10"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(fav);
                      }}
                    >
                      <FontAwesomeIcon
                        icon={isFavorited(fav.favId) ? faSolidHeart : faRegularHeart}
                      />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 bg-black/40 text-white p-2 text-center truncate">
                      {fav.title || "Untitled"}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "purchased" && (
          <div>
            {purchasedProducts.length === 0 ? (
              <p className="text-gray-500 text-center">No purchased products yet</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {purchasedProducts.map((prod) => (
                  <div key={prod._id} className="rounded-lg shadow-md overflow-hidden">
                    <img
                      src={`${serverUrl}/uploads/${prod.uploadImg[0]}`}
                      alt={prod.Pname}
                      className="w-full h-56 object-cover"
                    />
                    <div className="p-3 text-center">
                      <h3 className="font-bold">{prod.Pname}</h3>
                      <p className="text-gray-600">${prod.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">Edit Profile</h2>
            <input
              type="text"
              name="username"
              value={user.username}
              onChange={handleInputChange}
              placeholder="Username"
              className="border w-full mb-3 p-2 rounded"
            />
            <textarea
              name="bio"
              value={user.bio}
              onChange={handleInputChange}
              placeholder="Bio"
              className="border w-full mb-3 p-2 rounded"
            />
            <input
              type="password"
              name="password"
              value={user.password}
              onChange={handleInputChange}
              placeholder="New Password"
              className="border w-full mb-3 p-2 rounded"
            />
            <input
              type="password"
              name="cPassword"
              value={user.cPassword}
              onChange={handleInputChange}
              placeholder="Confirm Password"
              className="border w-full mb-3 p-2 rounded"
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="border w-full mb-3 p-2 rounded"
            />
            <div className="flex justify-between mt-3">
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleRemoveProfilePic}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Remove Photo
              </button>
              <button
                type="button"
                onClick={handleProfileSave}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
