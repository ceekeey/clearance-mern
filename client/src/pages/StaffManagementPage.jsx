import axios from "axios";
import { useEffect, useState } from "react";
import AdminSideNav from "../components/AdminSideNav";

export default function StaffManagementPage() {
  const [staff, setStaff] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "12341234",
    role: "hod"
  });

  // FETCH STAFF
  const fetchStaff = async () => {
    const res = await axios.get("http://localhost:5000/api/auth/staff");
    setStaff(res.data);
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  // CREATE STAFF
  const createStaff = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/auth/register", {
      ...form,
      role: form.role
    });

    setShowModal(false);
    setForm({ name: "", email: "", password: "", role: "hod" });
    fetchStaff();
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <AdminSideNav />

      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-blue-700">
            Staff Management
          </h1>

          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-700 text-white px-4 py-2 rounded"
          >
            + Add Staff
          </button>
        </div>

        {/* STAFF TABLE */}
        <table className="w-full bg-white shadow rounded">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
            </tr>
          </thead>
          <tbody>
            {staff.map(s => (
              <tr key={s._id} className="border-b text-center">
                <td className="p-3">{s.name}</td>
                <td className="p-3">{s.email}</td>
                <td className="p-3 uppercase">{s.role}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* MODAL */}
        {showModal && (
          <div className="fixed inset-0 bg-blue-100 bg-opacity-40 flex items-center justify-center">
            <div className="bg-white w-96 p-6 rounded shadow">
              <h2 className="text-xl font-bold mb-4">Create Staff</h2>

              <form onSubmit={createStaff} className="space-y-3">
                <input
                  className="w-full border p-2 rounded"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                />

                <input
                  className="w-full border p-2 rounded"
                  placeholder="Email"
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />

                <input
                  hidden
                  className="w-full border p-2 rounded"
                  placeholder="Password"
                  type="password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                />

                <select
                  className="w-full border p-2 rounded"
                  value={form.role}
                  onChange={e => setForm({ ...form, role: e.target.value })}
                >
                  <option value="hod">HOD</option>
                  <option value="examsofficer">Exams Officer</option>
                </select>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 border rounded"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="bg-blue-700 text-white px-4 py-2 rounded"
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
