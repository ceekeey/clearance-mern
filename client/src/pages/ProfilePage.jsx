import { FaUser, FaLock, FaUserGraduate, FaBook, FaFilePdf, FaHome } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ProfilePage() {
  const [profile, setProfile] = useState({
    name: localStorage.getItem("name") || "Student",
    matricNo: localStorage.getItem("matricNo") || "N/A",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [formData, setFormData] = useState(profile);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const userId = localStorage.getItem("id");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Fetch profile
  useEffect(() => {
    if (!userId || !token) {
      setError("Not authenticated");
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/auth/profile/${userId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) throw new Error("Failed to load profile");

        const data = await response.json();
        setProfile(data);
        setFormData(data);

        localStorage.setItem("name", data.name || "");
        localStorage.setItem("matricNo", data.matricNo || "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userId, token]);

  // Update Name & Matric No
  const handleProfileUpdate = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/auth/profile/${userId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) throw new Error("Failed to update profile");

      const updated = await response.json();
      if (updated.user) {
        setProfile(updated.user);
        setFormData(updated.user);
        localStorage.setItem("name", updated.user.name);
        localStorage.setItem("matricNo", updated.user.matricNo);
      }

      setIsEditingProfile(false);
      setSuccess("Profile updated successfully!");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.message || "Update failed");
    }
  };

  // Change Password
  const handlePasswordChange = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("New passwords do not match");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setError("New password must be at least 6 characters");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/auth/change-password/${userId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            currentPassword: passwordData.currentPassword,
            newPassword: passwordData.newPassword,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) throw new Error(result.message || "Password change failed");

      setSuccess("Password changed successfully!");
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setIsChangingPassword(false);
      setTimeout(() => setSuccess(null), 4000);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p className="text-center">Loading profile...</p>;
  if (error && !success) return <p className="text-red-600 text-center">Error: {error}</p>;

  return (
    <div className="flex min-h-screen bg-gray-100">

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
        </nav>
      </motion.div>

      {/* MAIN CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 p-6 max-w-4xl mx-auto"
      >
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">My Profile</h1>

        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 text-center">
            {success}
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-center">
            {error}
          </div>
        )}

        {/* Profile Info Card */}
        <div className="bg-white p-8 rounded-lg shadow-lg mb-6">
          <div className="flex items-center gap-4 mb-6">
            <FaUser className="text-4xl text-blue-700" />
            <div>
              <h2 className="text-2xl font-semibold">{profile.name}</h2>
              <p className="text-gray-600">Matric No: {profile.matricNo}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block font-medium text-gray-700">Name</label>
              {isEditingProfile ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full mt-1 border rounded px-3 py-2"
                />
              ) : (
                <p className="mt-1 text-lg">{profile.name}</p>
              )}
            </div>

            <div>
              <label className="block font-medium text-gray-700">Matric No</label>
              {isEditingProfile ? (
                <input
                  type="text"
                  value={formData.matricNo}
                  onChange={(e) => setFormData({ ...formData, matricNo: e.target.value })}
                  className="w-full mt-1 border rounded px-3 py-2"
                />
              ) : (
                <p className="mt-1 text-lg">{profile.matricNo}</p>
              )}
            </div>
          </div>

          <div className="mt-6">
            {isEditingProfile ? (
              <>
                <button
                  onClick={handleProfileUpdate}
                  className="bg-blue-700 text-white px-6 py-2 rounded mr-3 hover:bg-blue-800"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => {
                    setIsEditingProfile(false);
                    setFormData(profile);
                  }}
                  className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditingProfile(true)}
                className="bg-blue-700 text-white px-6 py-3 rounded hover:bg-blue-800"
              >
                Edit Name & Matric No
              </button>
            )}
          </div>
        </div>

        {/* Password Change Card */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <FaLock className="text-3xl text-red-600" />
            <h2 className="text-2xl font-semibold">Change Password</h2>
          </div>

          {isChangingPassword ? (
            <div className="space-y-4">
              <input
                type="password"
                placeholder="Current Password"
                value={passwordData.currentPassword}
                onChange={(e) =>
                  setPasswordData({ ...passwordData, currentPassword: e.target.value })
                }
                className="w-full border rounded px-4 py-3"
              />
              <input
                type="password"
                placeholder="New Password"
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData({ ...passwordData, newPassword: e.target.value })
                }
                className="w-full border rounded px-4 py-3"
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                }
                className="w-full border rounded px-4 py-3"
              />

              <div className="mt-6">
                <button
                  onClick={handlePasswordChange}
                  className="bg-red-600 text-white px-6 py-3 rounded mr-3 hover:bg-red-700"
                >
                  Change Password
                </button>
                <button
                  onClick={() => {
                    setIsChangingPassword(false);
                    setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
                    setError(null);
                  }}
                  className="bg-gray-500 text-white px-6 py-3 rounded hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsChangingPassword(true)}
              className="bg-red-600 text-white px-6 py-3 rounded hover:bg-red-700"
            >
              Change Password
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default ProfilePage;
