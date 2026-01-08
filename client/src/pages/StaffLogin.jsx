import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import loginImg from "./../login.jpg"


function StaffLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("id", res.data.id);

      toast.success("Login successful 🎉");

      if (res.data.role === "examsofficer" || res.data.role === "sports") {
        navigate("/staff/dashboard");
      }
    } catch (err) {
      toast.error("Invalid login details ❌");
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
            Staff Login
          </h2>

          {/* EMAIL */}
          <div className="relative mb-4">
            <FaEnvelope className="absolute top-3 left-3 text-gray-400" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              className="w-full pl-10 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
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
              className="w-full pl-10 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          {/* LOGIN BUTTON */}
          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white py-2 rounded hover:bg-blue-800 transition"
          >
            <FaSignInAlt />
            Login
          </button>

          <p className="text-center mt-4 text-sm">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-600 font-semibold">
              Register
            </Link>
          </p>

          <p className="text-center mt-4 text-sm">
            <Link to="/" className="text-blue-600 font-semibold">
              Back To Home
            </Link>
          </p>

        </motion.div>
      </div>
    </div>
  );
}

export default StaffLogin;
