import { FaFilePdf } from "react-icons/fa";
import { motion } from "framer-motion";

function CertificatePage() {
  const studentId = localStorage.getItem("id");

  const downloadCertificate = () => {
    window.open(`http://localhost:5000/api/certificate/generate/${studentId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6"
    >
      <h1 className="text-3xl font-bold text-blue-700 mb-4">My Certificate</h1>
      <button
        onClick={downloadCertificate}
        className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition flex items-center gap-2"
      >
        <FaFilePdf /> Download Certificate
      </button>
    </motion.div>
  );
}

export default CertificatePage;
