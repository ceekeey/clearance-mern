import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Verify from "./pages/Verify";
import ProfilePage from "./pages/ProfilePage";
import RequestClearancePage from "./pages/RequestClearancePage";
import CertificatePage from "./pages/CertificatePage";
import Home from "./pages/HomePage";
import AdminLogin from "./pages/AdminLogin";
import StaffLogin from "./pages/StaffLogin";

// NEW ADMIN PAGES
import ClearanceRequestsPage from "./pages/ClearanceRequestsPage";
import StaffManagementPage from "./pages/StaffManagementPage";
import AdminProfilePage from "./pages/AdminProfilePage";
import StaffClearance from "./pages/StaffClearance";
import StaffDashboard from "./pages/StaffDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/staff/login" element={<StaffLogin />} />

        {/* STUDENT */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/request-clearance" element={<RequestClearancePage />} />
        <Route path="/certificate" element={<CertificatePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/verify/:id" element={<Verify />} />

        {/* ADMIN */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/clearance" element={<ClearanceRequestsPage />} />
        <Route path="/admin/staff" element={<StaffManagementPage />} />
        <Route path="/admin/profile" element={<AdminProfilePage />} />

        {/* ADMIN */}
        <Route path="/staff/dashboard" element={<StaffDashboard />} />
        <Route path="/staff/clearance" element={<StaffClearance />} />
        <Route path="/staff/staff" element={<StaffManagementPage />} />
        <Route path="/staff/profile" element={<AdminProfilePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
