import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowAltCircleLeft,
  FaArrowRight,
  FaChartBar,
  FaClipboardList,
  FaUsers,
  FaUserShield,
} from "react-icons/fa";

export default function AdminSideNav() {
  const navigate = useNavigate()
  const role = "superadmin"; // superadmin, hod, library, sports

  return (
    <div className="w-64 bg-blue-700 text-white p-6 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>

      <nav className="flex flex-col gap-3">
        <Link
          to="/admin/dashboard"
          className="flex items-center gap-2 p-2 rounded hover:bg-blue-800"
        >
          <FaChartBar /> Dashboard
        </Link>

        <Link
          to="/admin/clearance"
          className="flex items-center gap-2 p-2 rounded hover:bg-blue-800"
        >
          <FaClipboardList /> Clearance Requests
        </Link>

        {role === "superadmin" && (
          <Link
            to="/admin/staff"
            className="flex items-center gap-2 p-2 rounded hover:bg-blue-800"
          >
            <FaUsers /> Staff Management
          </Link>
        )}

        <Link
          to="/admin/profile"
          className="flex items-center gap-2 p-2 rounded hover:bg-blue-800"
        >
          <FaUserShield /> Profile
        </Link>
        <button
          onClick={() => {
            localStorage.clear(); // removes ALL stored data
            navigate("/"); // redirect to home/login
          }}
          className="flex items-center gap-2 hover:bg-blue-800 p-2 rounded transition"
        >
          <FaArrowRight /> Logout
        </button>
      </nav>
    </div>
  );
}
