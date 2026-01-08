import axios from "axios";
import { useEffect, useState } from "react";
import {
  FaUserGraduate,
  FaBook,
  FaRunning,
  FaFilePdf,
  FaCheckCircle,
  FaHome,
  FaArrowRight,
} from "react-icons/fa";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function StudentDashboard() {
  const navigate = useNavigate();
  const [status, setStatus] = useState(null); // Logged-in student status
  const [allClearances, setAllClearances] = useState([]); // Only this student's clearance
  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    pending: 0,
    rejected: 0,
  });
  const studentId = localStorage.getItem("id");

  // Request clearance for logged-in student
  const requestClearance = async () => {
    try {
      await axios.post("http://localhost:5000/api/clearance/request", {
        studentId,
      });
      toast.success("Clearance requested successfully!");
      fetchStatus();
      fetchAllClearances();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error requesting clearance");
    }
  };

  // Download clearance certificate
  const downloadCertificate = () => {
    window.open(`http://localhost:5000/api/certificate/generate/${studentId}`);
  };

  // Fetch logged-in student status
  const fetchStatus = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/clearance/status/${studentId}`
      );

      if (res.data.message === "Clearance not found") {
        setStatus(null); // No clearance yet
        toast.info("No clearance available. Please request clearance.");
      } else {
        setStatus(res.data);
      }
    } catch (err) {
      setStatus(null);
    }
  };

  // Fetch all clearances for this student + update stats
  const fetchAllClearances = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/clearance/all");

      // Filter only this student's clearance
      const studentClearance = res.data.clearances.filter(
        (c) => c.studentId === studentId
      );

      setAllClearances(studentClearance);

      // Update stats based on this student's clearance
      const total = studentClearance.length;
      const approved = studentClearance.filter(c => c.overallStatus === 'approved').length;
      const pending = studentClearance.filter(c => c.overallStatus === 'pending').length;
      const rejected = studentClearance.filter(c => c.overallStatus === 'rejected').length;

      setStats({ total, approved, pending, rejected });
    } catch {
      toast.error("Error fetching all clearances");
    }
  };

  useEffect(() => {
    fetchStatus();
    fetchAllClearances();
  }, []);

  return (
    <div className="min-h-screen flex bg-gray-100">
      <Toaster position="top-right" />

      {/* SIDE NAV */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-64 bg-blue-700 text-white flex flex-col p-6"
      >
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
        <nav className="flex flex-col gap-4">
          <button
            onClick={() => navigate("/student")}
            className="flex items-center gap-2 hover:bg-blue-800 p-2 rounded transition"
          >
            <FaHome /> Home
          </button>
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 hover:bg-blue-800 p-2 rounded transition"
          >
            <FaUserGraduate /> My Profile
          </button>

          <button
            onClick={() => navigate("/certificate")}
            className="flex items-center gap-2 hover:bg-blue-800 p-2 rounded transition"
          >
            <FaFilePdf /> My Certificate
          </button>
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
      </motion.div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-6">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold text-blue-700">
            Welcome, Student!
          </h1>
          <p className="text-gray-700 mt-1">
            Here’s your clearance status and overall stats.
          </p>
        </motion.div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <button
            onClick={requestClearance}
            className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800 transition flex items-center gap-2"
          >
            <FaBook /> Request Clearance
          </button>
        </motion.div>

        {/* Individual Status Cards */}
        {status ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {/* HOD Status */}
            <div className="bg-white p-4 rounded shadow flex flex-col items-center">
              <FaUserGraduate className="text-3xl text-blue-700 mb-2" />
              <p>HOD</p>
              <span
                className={`mt-1 font-semibold ${status.hodStatus === "approved"
                  ? "text-green-600"
                  : status.hodStatus === "rejected"
                    ? "text-red-600"
                    : "text-yellow-600"
                  }`}
              >
                {status.hodStatus}
              </span>
            </div>

            {/* Library Status */}
            <div className="bg-white p-4 rounded shadow flex flex-col items-center">
              <FaBook className="text-3xl text-blue-700 mb-2" />
              <p>examsofficer</p>
              <span
                className={`mt-1 font-semibold ${status.examsofficerStatus === "approved"
                  ? "text-green-600"
                  : status.examsofficerStatus === "rejected"
                    ? "text-red-600"
                    : "text-yellow-600"
                  }`}
              >
                {status.examsofficerStatus}
              </span>
            </div>


          </div>
        ) : (
          <div className="bg-yellow-100 p-4 rounded shadow text-center mb-6">
            <p className="text-yellow-800 font-semibold">
              No clearance available. Please click "Request Clearance" to
              initialize.
            </p>
          </div>
        )}

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white p-4 rounded shadow text-center">
            <p>Total Requests</p>
            <span className="text-xl font-bold">{stats.total}</span>
          </div>
          <div className="bg-green-100 p-4 rounded shadow text-center">
            <p>Approved</p>
            <span className="text-xl font-bold">{stats.approved}</span>
          </div>
          <div className="bg-yellow-100 p-4 rounded shadow text-center">
            <p>Pending</p>
            <span className="text-xl font-bold">{stats.pending}</span>
          </div>
          <div className="bg-red-100 p-4 rounded shadow text-center">
            <p>Rejected</p>
            <span className="text-xl font-bold">{stats.rejected}</span>
          </div>
        </div>

        {/* Student Clearance Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded shadow">
            <thead className="bg-blue-700 text-white">
              <tr>
                <th className="py-2 px-4">Student</th>
                <th>Matric No</th>
                <th>HOD</th>
                <th>examsofficer</th>
              </tr>
            </thead>
            <tbody>
              {allClearances.map((c) => (
                <tr key={c._id} className="text-center border-b">
                  <td className="py-2 px-4">{c.studentName}</td>
                  <td>{c.matricNo}</td>
                  <td className={c.hodStatus === "approved" ? "text-green-600" : "text-yellow-600"}>
                    {c.hodStatus}
                  </td>
                  {/* CHANGE THIS PART BELOW */}
                  <td className={
                    c.examsofficerStatus === "approved"
                      ? "text-green-600"
                      : c.examsofficerStatus === "rejected"
                        ? "text-red-600"
                        : "text-yellow-600"
                  }>
                    {c.examsofficerStatus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
