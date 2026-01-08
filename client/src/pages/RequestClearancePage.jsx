import { FaBook } from "react-icons/fa";
import { motion } from "framer-motion";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

function RequestClearancePage() {
  const studentId = localStorage.getItem("id");

  const requestClearance = async () => {
    try {
      await axios.post("http://localhost:5000/api/clearance/request", { studentId });
      toast.success("Clearance requested successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error requesting clearance");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6"
    >
      <Toaster position="top-right" />
      <h1 className="text-3xl font-bold text-blue-700 mb-4">Request Clearance</h1>
      <button
        onClick={requestClearance}
        className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800 transition flex items-center gap-2"
      >
        <FaBook /> Request Clearance
      </button>
    </motion.div>
  );
}

export default RequestClearancePage;
