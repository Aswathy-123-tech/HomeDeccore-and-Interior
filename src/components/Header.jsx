import React, { useState } from "react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex">
      {/* Sidebar */}
      <div
        className={`${
          isOpen ? "w-64" : "w-20"
        } bg-black text-white h-screen p-5 transition-all duration-300`}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="mb-8 text-white"
        >
          {isOpen ? "←" : "→"}
        </button>

        <ul className="space-y-6">
          <li className="hover:text-gray-400 cursor-pointer">🏠 Home</li>
          <li className="hover:text-gray-400 cursor-pointer">📦 Products</li>
          <li className="hover:text-gray-400 cursor-pointer">📄 About</li>
          <li className="hover:text-gray-400 cursor-pointer">☎ Contact</li>
          <li className="hover:text-gray-400 cursor-pointer">🔑 Login</li>
          <li className="hover:text-gray-400 cursor-pointer">📝 Signup</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold">Welcome to DreamNest</h1>
        <p className="mt-4">
          This is your main content area. The sidebar stays fixed on the left.
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
