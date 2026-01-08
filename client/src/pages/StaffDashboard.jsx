import { useEffect, useState } from "react";
import axios from "axios";
import AdminSideNav from "../components/AdminSideNav";
import StaffSideBar from "../components/StaffSideBar";

export default function StaffDashboard() {
  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    pending: 0,
    rejected: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/clearance/all"
      );
      setStats(res.data.stats);
    } catch (error) {
      console.error("Failed to fetch stats");
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <StaffSideBar />

      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Dashboard Overview
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard title="Total Requests" value={stats.total} />
          <StatCard title="Approved" value={stats.approved} color="green" />
          <StatCard title="Pending" value={stats.pending} color="yellow" />
          <StatCard title="Rejected" value={stats.rejected} color="red" />
        </div>
      </div>
    </div>
  );
}

const StatCard = ({ title, value, color }) => (
  <div className={`bg-${color || "white"}-100 p-4 rounded shadow text-center`}>
    <p className="text-gray-600">{title}</p>
    <h2 className="text-2xl font-bold">{value}</h2>
  </div>
);
