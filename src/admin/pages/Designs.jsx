import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import {
  uploadDesignApi,
  getDesignApi,
  deleteDesignApi
} from "../../services/allApis";

import AdminSidebar from "../components/AdminSidebar";
import { serverUrl } from "../../services/serverUrl";

const Designs = () => {
  const [preview, setPreview] = useState("");
  const [previewList, setPreviewList] = useState([]);
  const [allDesigns, setAllDesigns] = useState([]);
  const [loading, setLoading] = useState(false);

  const [designDetails, setDesignDetails] = useState({
    category: "",
    title: "",
    description: "",
    budget: "",
    style: "",
    size: "",
    uploadedImg: [],
  });

  const categories = [
    "Living Rooms",
    "Bedrooms",
    "Kitchen",
    "Bathroom",
    "Dining Hall",
    "Wardrobe",
  ];

  const token = sessionStorage.getItem("token");
  const reqHeader = { Authorization: `Bearer ${token}` };

  const getAllDesigns = async () => {
    setLoading(true);

    try {
      const result = await getDesignApi("", "", reqHeader);
      if (result?.status === 200) {
        setAllDesigns(result.data);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to load designs");
    }

    setLoading(false);
  };

  const handleDelete = async (id) => {
    try {
      const res = await deleteDesignApi(id, reqHeader);
      if (res.status === 200) {
        toast.success("Design removed!");
        getAllDesigns();
      } else {
        toast.error("Failed to delete");
      }
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong");
    }
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];

    const fileArray = [...designDetails.uploadedImg, file];
    setDesignDetails({ ...designDetails, uploadedImg: fileArray });

    const url = URL.createObjectURL(file);
    setPreview(url);
    setPreviewList([...previewList, url]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { category, title, description, budget, style, size, uploadedImg } =
      designDetails;

    if (!category || !title || !description || !budget || !style || !size || uploadedImg.length === 0) {
      toast.info("Please fill all fields and upload an image!");
      return;
    }

    const reqBody = new FormData();
    for (let key in designDetails) {
      if (key === "uploadedImg") {
        uploadedImg.forEach((file) => reqBody.append("uploadedImg", file));
      } else {
        reqBody.append(key, designDetails[key]);
      }
    }

    const result = await uploadDesignApi(reqBody, reqHeader);

    if (result.status === 200) {
      toast.success("Design added!");
      setDesignDetails({
        category: "",
        title: "",
        description: "",
        budget: "",
        style: "",
        size: "",
        uploadedImg: [],
      });
      setPreview("");
      setPreviewList([]);

      getAllDesigns(); 
    } else {
      toast.error("Upload failed");
    }
  };

  useEffect(() => {
    if (token) {
      getAllDesigns();
    }
  }, []);

  return (
    <div className="grid grid-cols-[250px_1fr] h-screen">
      <AdminSidebar />

      <div className="bg-gray-50 py-10 px-6 overflow-y-auto">
        <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-3xl">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Upload Your Design
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Select Category *
              </label>
              <select
                value={designDetails.category}
                onChange={(e) =>
                  setDesignDetails({ ...designDetails, category: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3"
              >
                <option value="">-- Choose a category --</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Design Title *
              </label>
              <input
                type="text"
                value={designDetails.title}
                onChange={(e) =>
                  setDesignDetails({ ...designDetails, title: e.target.value })
                }
                placeholder="Enter design title"
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Description
              </label>
              <textarea
                value={designDetails.description}
                onChange={(e) =>
                  setDesignDetails({ ...designDetails, description: e.target.value })
                }
                placeholder="Write a short description..."
                rows="3"
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Budget
                </label>
                <input
                  type="text"
                  value={designDetails.budget}
                  onChange={(e) =>
                    setDesignDetails({ ...designDetails, budget: e.target.value })
                  }
                  placeholder="$1500 - $2500"
                  className="w-full border border-gray-300 rounded-lg p-3"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Style
                </label>
                <input
                  type="text"
                  value={designDetails.style}
                  onChange={(e) =>
                    setDesignDetails({ ...designDetails, style: e.target.value })
                  }
                  placeholder="Modern / Luxury / Minimal"
                  className="w-full border border-gray-300 rounded-lg p-3"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Size
                </label>
                <input
                  type="text"
                  value={designDetails.size}
                  onChange={(e) =>
                    setDesignDetails({ ...designDetails, size: e.target.value })
                  }
                  placeholder="e.g. 15x20 ft"
                  className="w-full border border-gray-300 rounded-lg p-3"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Upload Image *
              </label>
              <input type="file" accept="image/*" onChange={handleUpload} />
              {preview && (
                <div className="mt-4">
                  <img
                    src={preview}
                    alt="Preview"
                    className="rounded-xl shadow-lg w-full h-64 object-cover"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gray-800 text-white font-semibold py-3 rounded-lg"
            >
              Upload Design
            </button>
          </form>
        </div>

        <h2 className="text-2xl font-bold mt-10 mb-4">All Designs</h2>

        {loading ? (
          <p className="text-gray-600">Loading...</p>
        ) : allDesigns.length === 0 ? (
          <p className="text-gray-600">No designs found</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-4">
            {allDesigns.map((item) => (
              <div
                key={item._id}
                className="bg-white shadow-md rounded-xl p-4"
              >
     <img className="w-50 h-50" src={`${serverUrl}/uploads/${item.uploadImg?.[0]}`}/>

                <h3 className="text-lg font-semibold mt-3">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.category}</p>

                <button
                  onClick={() => handleDelete(item._id)}
                  className="mt-3 w-full bg-red-600 text-white py-2 rounded-lg"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <ToastContainer theme="colored" position="top-center" autoClose={2000} />
    </div>
  );
};

export default Designs;
