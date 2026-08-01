import React, { useContext, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import { ToastContainer, toast } from "react-toastify";
import { updateAdProfileApi } from "../../services/allApis";
import { adProfUPdateContext } from "../context/AdminContext";

const AdminSettings = () => {
  const [adminDetails, setAdminDetails] = useState({
    username: "",
    password: "",
    cPassword: "",
    profile: null
  });
  const { setAdProUpdateStatus } = useContext(adProfUPdateContext);

  const [token] = useState(sessionStorage.getItem("token") || "");
  const [preview, setPreview] = useState(null);
  const [exsProfileImg, setExsProfileImg] = useState(""); // If you have existing profile

  const { username, password, cPassword, profile } = adminDetails;

  // File change handler
  const handleFileAdd = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAdminDetails({ ...adminDetails, profile: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  // Update profile handler
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!username || !password || !cPassword) {
      toast.info("Please fill all fields");
      return;
    }

    if (password !== cPassword) {
      toast.warning("Passwords must match");
      return;
    }

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    try {
      let result;

      if (profile instanceof File) {
        // Send FormData if new file uploaded
        const formData = new FormData();
for (let key in adminDetails){
  formData.append(key,adminDetails[key]);
}
        result = await updateAdProfileApi(formData, reqHeader);
      } else {
        // Send JSON if no new file
        result = await updateAdProfileApi(
          { username, password, profile: exsProfileImg },
          reqHeader
        );
      }

      if (result?.status === 200) {
        toast.success("Profile updated successfully");
        sessionStorage.setItem("existingUser", JSON.stringify(result.data));
setAdProUpdateStatus(result.data)
        // Reset form if needed
        setAdminDetails({
          username: "",
          password: "",
          cPassword: "",
          profile: null,
        });
        setPreview(null);
      } else {
        toast.error("Something went wrong");
      }
    } catch (err) {
      console.error(err);
      toast.error("Update failed. Try again later.");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] min-h-screen bg-gray-50">
      <AdminSidebar />

      <div className="p-8 bg-gray-50">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Admin Settings</h2>

        <div className="bg-white p-6 rounded-xl shadow max-w-lg">
          {/* Profile Photo */}
          <div className="mb-4">
            <label className="block font-semibold mb-2">Profile Photo</label>
            <input
              type="file"
              onChange={handleFileAdd}
              className="border p-2 rounded w-full"
            />
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="w-20 h-20 rounded-full mt-3 object-cover border"
              />
            )}
          </div>

          {/* Username */}
          <div className="mb-4">
            <label className="block font-semibold mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) =>
                setAdminDetails({ ...adminDetails, username: e.target.value })
              }
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block font-semibold mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) =>
                setAdminDetails({ ...adminDetails, password: e.target.value })
              }
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <label className="block font-semibold mb-2">Confirm Password</label>
            <input
              type="password"
              value={cPassword}
              onChange={(e) =>
                setAdminDetails({ ...adminDetails, cPassword: e.target.value })
              }
              placeholder="Confirm new password"
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Save Button */}
          <button
            onClick={handleUpdate}
            className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 w-full"
          >
            Save Changes
          </button>
        </div>
      </div>

      <ToastContainer position="top-center" theme="colored" autoClose={2000} />
    </div>
  );
};

export default AdminSettings;
