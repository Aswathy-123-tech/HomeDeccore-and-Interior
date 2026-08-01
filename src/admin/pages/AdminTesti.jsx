import React, { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import { toast } from "react-toastify";
import { getTestiApi, updateTestimonyStatusApi } from "../../services/allApis";

const AdminTesti = () => {
  const [testimonies, setTestimonies] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch testimony list
  const getTestimonies = async () => {
    setLoading(true);
    try {
      const result = await getTestiApi();
      if (result.status === 200) {
        setTestimonies(result.data);
      }
    } catch (err) {
      toast.error("Failed to load testimonies");
    }
    setLoading(false);
  };

  // Approve testimony
  const handleApprove = async (id) => {
    if (!id) return toast.error("Invalid ID");
    try {
      const res = await updateTestimonyStatusApi(id, "approved");
      if (res.status === 200) {
        toast.success("Testimony Approved!");
        // Update UI instantly
        setTestimonies((prev) =>
          prev.map((t) => (t._id === id ? { ...t, status: "approved" } : t))
        );
      }
    } catch (error) {
      toast.error("Approve failed!");
      console.error(error);
    }
  };

  // Reject testimony
  const handleReject = async (id) => {
    if (!id) return toast.error("Invalid ID");
    try {
      const res = await updateTestimonyStatusApi(id, "rejected");
      if (res.status === 200) {
        toast.success("Testimony Rejected!");
        // Update UI instantly
        setTestimonies((prev) =>
          prev.map((t) => (t._id === id ? { ...t, status: "rejected" } : t))
        );
      }
    } catch (error) {
      toast.error("Reject failed!");
      console.error(error);
    }
  };

  // Fetch testimonies on mount
  useEffect(() => {
    getTestimonies();
  }, []);

  return (
    <div className="grid grid-cols-[250px_1fr] h-screen">
      <AdminSidebar />

      <div className="bg-gray-50 py-10 px-6 overflow-y-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          Manage Testimonials
        </h1>

        {loading && <p className="text-lg text-gray-600">Loading testimonies...</p>}

        {!loading && testimonies.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No testimonies found.</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {testimonies.map((item) => (
            <div
              key={item._id}
              className="bg-white shadow-lg p-6 rounded-xl border border-gray-200 hover:shadow-xl transition"
            >
              <p className="text-gray-700 italic mb-4">“{item.message}”</p>
              <h3 className="font-semibold text-gray-900">{item.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{item.email}</p>

              <div className="mt-4">
                {item.status === "approved" ? (
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                    Approved
                  </span>
                ) : item.status === "rejected" ? (
                  <span className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded-full">
                    Rejected
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-full">
                    Pending
                  </span>
                )}
              </div>

              <div className="mt-6 flex gap-3">
                {item.status !== "approved" && (
                  <button
                    onClick={() => handleApprove(item._id)}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    ✓ Approve
                  </button>
                )}
                {item.status !== "rejected" && (
                  <button
                    onClick={() => handleReject(item._id)}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                  >
                    ✗ Reject
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminTesti;
