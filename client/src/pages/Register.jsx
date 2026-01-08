import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaUser, FaIdCard, FaEnvelope, FaLock, FaUserPlus } from "react-icons/fa";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import loginImg from "./../register.jpg"


function Register() {
  const [name, setName] = useState("");
  const [matricNo, setMatricNo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        matricNo,
        email,
        password,
        role: "student"
      });
      toast.success("Registration successful 🎉");
      setName("");
      setMatricNo("");
      setEmail("");
      setPassword("");
    } catch {
      toast.error("Registration failed ❌");
    }
  };

  return (
    <div className="min-h-screen flex">
      <Toaster position="top-right" />

      {/* LEFT IMAGE (Hidden on mobile) */}
<div className="hidden lg:flex w-1/2 items-center justify-center bg-gray-100">
  <img
    src={loginImg}
    alt="Login"
    className="w-full h-full object-cover"
  />
</div>


      {/* RIGHT FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-100">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
        >
          <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
            Student Registration
          </h2>

          {/* FULL NAME */}
          <div className="relative mb-3">
            <FaUser className="absolute top-3 left-3 text-gray-400" />
            <input
              placeholder="Full Name"
              value={name}
              className="w-full pl-10 px-4 py-2 border rounded focus:ring-2 focus:ring-blue-600"
              onChange={e => setName(e.target.value)}
            />
          </div>

          {/* MATRIC NO */}
          <div className="relative mb-3">
            <FaIdCard className="absolute top-3 left-3 text-gray-400" />
            <input
              placeholder="Matric Number"
              value={matricNo}
              className="w-full pl-10 px-4 py-2 border rounded focus:ring-2 focus:ring-blue-600"
              onChange={e => setMatricNo(e.target.value)}
            />
          </div>

          {/* EMAIL */}
          <div className="relative mb-3">
            <FaEnvelope className="absolute top-3 left-3 text-gray-400" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              className="w-full pl-10 px-4 py-2 border rounded focus:ring-2 focus:ring-blue-600"
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div className="relative mb-4">
            <FaLock className="absolute top-3 left-3 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              className="w-full pl-10 px-4 py-2 border rounded focus:ring-2 focus:ring-blue-600"
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          {/* BUTTON */}
          <button
            onClick={handleRegister}
            className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white py-2 rounded hover:bg-blue-800 transition"
          >
            <FaUserPlus />
            Register
          </button>

          <p className="text-center mt-4 text-sm">
            Already have an account?{" "}
            <Link to="/" className="text-blue-600 font-semibold">
              Login
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default Register;
