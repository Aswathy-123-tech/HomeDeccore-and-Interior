import React, { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { adminStatsApi } from "../../services/allApis";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBookings: 0,
    totalProducts: 0,
    userGrowth: [],
    productSales: [],
  });

  const [loading, setLoading] = useState(true);
  const token = sessionStorage.getItem("token");

useEffect(() => {
  const fetchStats = async () => {
        const  reqHeader = { 
              Authorization: `Bearer ${token}`
             }

    try {
      const res = await adminStatsApi(reqHeader)

 const data = res.data;
      const dayOrder = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

      const userGrowth = Array.isArray(data.userGrowth)
        ? data.userGrowth
            .map((u) => ({ day: u.day, users: Number(u.users) || 0 }))
            .sort((a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day))
        : [];

      let productSales = Array.isArray(data.productSales)
        ? data.productSales.map((p) => ({
            name: p.category,
            sold: Number(p.totalSold) || 0,
          }))
        : [];

      if (productSales.length === 0) {
        productSales = [{ name: "No Sales", sold: 1 }];
      }

      setStats({
        totalUsers: Number(data.totalUsers) || 0,
        totalBookings: Number(data.totalBookings) || 0,
        totalProducts: Number(data.totalProducts) || 0,
        userGrowth,
        productSales,
      });
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchStats();
}, [token]);

  const COLORS = [
    "#4f46e5",
    "#10b981",
    "#f43f5e",
    "#f59e0b",
    "#fbbf24",
    "#3b82f6",
  ];

  if (loading) return <div className="p-8 text-xl">Loading dashboard...</div>;

  return (
    <div className="grid grid-cols-[250px_1fr] h-screen">
      <AdminSidebar />

      <div className="bg-gray-50 py-10 px-6 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6">Welcome Admin</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <p className="text-3xl font-bold">{stats.totalUsers}</p>
            <p className="text-gray-600">Total Users</p>
          </div>

          <div className="bg-white shadow rounded-lg p-6 text-center">
            <p className="text-3xl font-bold">{stats.totalBookings}</p>
            <p className="text-gray-600">Total Bookings</p>
          </div>

          <div className="bg-white shadow rounded-lg p-6 text-center">
            <p className="text-3xl font-bold">{stats.totalProducts}</p>
            <p className="text-gray-600">Total Products</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

          <div className="bg-white p-4 shadow rounded-lg h-[300px]">
            <h3 className="font-bold mb-2">User Growth (Last 7 Days)</h3>

            {stats.userGrowth.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.userGrowth}>
                  <XAxis dataKey="day" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="users"
                    stroke="#4f46e5"
                    strokeWidth={3}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center mt-10 text-gray-500">
                No user activity yet
              </p>
            )}
          </div>

          <div className="bg-white p-4 shadow rounded-lg h-[300px]">
            <h3 className="font-bold mb-2">Product Sales by Category</h3>

            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.productSales}
                  dataKey="sold"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {stats.productSales.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
