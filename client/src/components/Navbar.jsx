import { useState } from "react";
import {
  FaGraduationCap,
  FaBars,
  FaTimes,
  FaUserGraduate,
  FaBuilding,
  FaUserShield,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center py-4">
        
        {/* LOGO */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded">
            <FaGraduationCap className="text-white text-2xl" />
          </div>
          <h1 className="font-bold text-xl">ClearancePro</h1>
        </div>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex gap-8 items-center">
          <a href="#home" className="hover:text-blue-600">Home</a>
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#features" className="hover:text-blue-600">Features</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>

          {/* LOGIN BUTTONS */}
          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2"
          >
            <FaUserGraduate /> Student
          </Link>

          <Link
            to="/staff/login"
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center gap-2"
          >
            <FaBuilding /> Staff
          </Link>

          <Link
            to="/admin/login"
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded flex items-center gap-2"
          >
            <FaUserShield /> Admin
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#features" onClick={() => setOpen(false)}>Features</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>

          <Link
            to="/login"
            onClick={() => setOpen(false)}
            className="block bg-blue-600 text-white py-2 text-center rounded"
          >
            <FaUserGraduate className="inline mr-2" />
            Student Login
          </Link>

          <Link
            to="/staff/login"
            onClick={() => setOpen(false)}
            className="block bg-green-600 text-white py-2 text-center rounded"
          >
            <FaBuilding className="inline mr-2" />
            Staff Login
          </Link>

          <Link
            to="/admin/login"
            onClick={() => setOpen(false)}
            className="block bg-purple-600 text-white py-2 text-center rounded"
          >
            <FaUserShield className="inline mr-2" />
            Admin Login
          </Link>
        </div>
      )}
    </nav>
  );
}
