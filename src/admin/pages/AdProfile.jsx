import React, { useState } from "react";
import AdminSidebar from "../components/AdminSidebar";

const AdminProfile = () => {
  const [admin, setAdmin] = useState({
    name: "Admin User",
    email: "admin@example.com",
    role: "Super Admin",
    photo: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
    joined: "January 2023",
  });

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editData, setEditData] = useState(admin);

  const handleSave = () => {
    setAdmin(editData);
    setIsEditOpen(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] min-h-screen bg-gray-50">
      <AdminSidebar />

      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6">Admin Profile</h2>

        {/* Profile Card */}
        <div className="bg-white shadow-md rounded-xl p-6 max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Profile Image */}
            <img
              src={admin.photo}
              alt={admin.name}
              className="w-32 h-32 rounded-full object-cover border-2 border-gray-300"
            />

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-semibold">{admin.name}</h3>
              <p className="text-gray-600">{admin.email}</p>
              <p className="mt-3 text-gray-700 font-medium">
                Role: {admin.role}
              </p>

              <div className="mt-4">
                <p className="text-sm text-gray-500">
                  Joined: {admin.joined}
                </p>
              </div>
            </div>
          </div>

          {/* Action */}
          <div className="mt-8 flex justify-center md:justify-end gap-4">
            <button
              className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              onClick={() => setIsEditOpen(true)}
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {isEditOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-96">
            <h3 className="text-xl font-bold mb-4">Edit Profile</h3>

            <input
              type="text"
              placeholder="Name"
              value={editData.name}
              onChange={(e) =>
                setEditData({ ...editData, name: e.target.value })
              }
              className="w-full p-2 border rounded mb-3"
            />

            <input
              type="email"
              placeholder="Email"
              value={editData.email}
              onChange={(e) =>
                setEditData({ ...editData, email: e.target.value })
              }
              className="w-full p-2 border rounded mb-3"
            />

            <input
              type="text"
              placeholder="Role"
              value={editData.role}
              onChange={(e) =>
                setEditData({ ...editData, role: e.target.value })
              }
              className="w-full p-2 border rounded mb-3"
            />

            <input
              type="text"
              placeholder="Photo URL"
              value={editData.photo}
              onChange={(e) =>
                setEditData({ ...editData, photo: e.target.value })
              }
              className="w-full p-2 border rounded mb-3"
            />

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setIsEditOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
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

export default AdminProfile;
