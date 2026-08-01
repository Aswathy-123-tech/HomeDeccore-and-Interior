import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faUser,
  faRightFromBracket,
  faBars,
  faXmark,
  faCalendarCheck,
  faEnvelopeOpen,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate, useLocation } from "react-router-dom";
import { faShopify } from "@fortawesome/free-brands-svg-icons";

const UserSideBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeItem, setActiveItem] = useState(location.pathname);
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { id: 1, label: "Profile", icon: faUser, path: "/profile" },
    { id: 2, label: "Home", icon: faHouse, path: "/user-home" },
    { id: 3, label: "Shope", icon: faShopify, path: "/allproduct" },
    { id: 4, label: "Contact", icon: faEnvelopeOpen, path: "/contact" },
    { id: 5, label: "Booking", icon: faCalendarCheck, path: "/book" },
    { id: 6, label: "Logout", icon: faRightFromBracket, path: "/logout" },
  ];

  const handleNavigate = (item) => {
    if (item.label === "Logout") {
      logout();
      return;
    }
    setActiveItem(item.path);
    navigate(item.path);
    setMenuOpen(false);
  };

  const logout = () => {
    sessionStorage.removeItem("existingUser");
    sessionStorage.removeItem("token");
    navigate("/");
  };

  return (
    <>
      <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-26 bg-black flex-col items-center py-4 shadow-lg z-50">
        <div className="mb-20 text-center mt-5">
          <h1 className="text-white text-sm font-bold tracking-wider">DREAMNEST</h1>
        </div>

        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavigate(item)}
            className={`w-full flex flex-col items-center justify-center mb-4 p-3 rounded-lg transition-colors ${
              activeItem === item.path
                ? "bg-gray-800 text-white"
                : "text-gray-400 hover:bg-gray-700 hover:text-white"
            }`}
          >
            <FontAwesomeIcon icon={item.icon} size="lg" />
            <span className="text-xs mt-1">{item.label}</span>
          </button>
        ))}
      </aside>

      <div className="lg:hidden fixed top-0 left-0 w-full bg-black flex items-center justify-between px-4 py-3 z-50 shadow-md">
        <h1 className="text-white font-bold text-sm tracking-wider">DREAMNEST</h1>
        <button onClick={() => setMenuOpen(!menuOpen)} className="text-white">
          <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} size="lg" />
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden fixed top-14 left-0 w-full bg-black flex flex-col items-center py-4 shadow-md z-40">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item)}
              className={`w-full flex items-center justify-center mb-3 py-2 rounded-lg transition-colors ${
                activeItem === item.path
                  ? "bg-gray-800 text-white"
                  : "text-gray-400 hover:bg-gray-700 hover:text-white"
              }`}
            >
              <FontAwesomeIcon icon={item.icon} className="mr-2" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
};
export default UserSideBar;
