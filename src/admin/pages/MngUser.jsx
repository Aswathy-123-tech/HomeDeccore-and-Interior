import React, { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import { deleteUserApi, getUserApi } from "../../services/allApis";

const MngUser = () => {
  const [users, setUsers] = useState([]);
  const [token, setToken] = useState("");

  const getAllUsers = async (tok) => {
    const reqHeader = {
      Authorization: `Bearer ${tok}`,
    };

    const result = await getUserApi(reqHeader);

    if (result.status === 200) {
      setUsers(result.data);
    }
  };

  const handleDelete = async (id) => {
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    const result = await deleteUserApi(id, reqHeader);

    if (result.status === 200) {
      alert("User deleted");
      setUsers(users.filter((user) => user._id !== id));
    }
  };

  useEffect(() => {
    const tok = sessionStorage.getItem("token");
    if (tok) {
      setToken(tok);
      getAllUsers(tok);
    }
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] min-h-screen bg-gray-50">
      <AdminSidebar />

      <div className="p-8 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">Manage Users</h1>

        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3 border">ID</th>
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Email</th>
                <th className="p-3 border text-center">Delete</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td className="p-3 border">{index + 1}</td>
                  <td className="p-3 border font-medium">{user.username}</td>
                  <td className="p-3 border">{user.email}</td>

                  <td className="p-3 border text-center">
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
};

export default MngUser;
