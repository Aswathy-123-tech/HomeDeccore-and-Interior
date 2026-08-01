import React, { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import { getbookApi } from "../../services/allApis";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);

  const getBookings = async () => {
    try {
      const result = await getbookApi();
      if (result.status === 200) {
        setBookings(result.data);
      } else {
        console.log("Error fetching bookings");
      }
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    getBookings();
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="p-6 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-4">User Bookings</h1>
        {bookings.length > 0 ? (
          <ul>
            {bookings.map((item) => (
              <li key={item._id} className="border p-4 mb-2 rounded bg-white">
                <p><strong>Name:</strong> {item?.name}</p>
                <p><strong>Email:</strong> {item?.emailid}</p>
                <p><strong>Number:</strong> {item?.number}</p>
                <p><strong>Date:</strong> {item?.date}</p>
                <p><strong>Time:</strong> {item?.time}</p>
                <p><strong>Notes:</strong> {item?.note}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No bookings yet</p>
        )}
      </div>
    </div>
  );
};

export default AdminBookings;
