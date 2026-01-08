import axios from "axios";
import { useEffect, useState } from "react";
import AdminSideNav from "../components/AdminSideNav";
import StaffSideBar from "../components/StaffSideBar";

export default function StaffClearance() {
  const [clearances, setClearances] = useState([]);
  const [remarks, setRemarks] = useState({});

  const role = localStorage.getItem("role"); // hod | library | sports | admin

  const fetchClearances = async () => {
    const res = await axios.get("http://localhost:5000/api/clearance/all");
    setClearances(res.data.clearances);
  };

  useEffect(() => {
    fetchClearances();
  }, []);

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/clearance/update/${id}`, {
      role,
      status,
      comment: remarks[id] || ""
    });

    fetchClearances(); // refresh table
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <StaffSideBar />

      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Clearance Requests
        </h1>

        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow rounded">
            <thead className="bg-blue-700 text-white">
              <tr>
                <th className="p-3">Student</th>
                <th className="p-3">Matric No</th>
                <th className="p-3">Status</th>
                <th className="p-3">Remark</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {clearances.map(c => (
                <tr key={c._id} className="border-b text-center">
                  <td className="p-3">{c.studentName}</td>
                  <td className="p-3">{c.matricNo}</td>
                  <td className="p-3 font-semibold capitalize">
                    {c.examsofficerStatus}
                  </td>

                  <td className="p-3">
                    <input
                      type="text"
                      placeholder="Add remark"
                      className="border p-1 rounded w-full"
                      onChange={e =>
                        setRemarks(prev => ({
                          ...prev,
                          [c._id]: e.target.value
                        }))
                      }
                    />
                  </td>

                  <td className="p-3 flex gap-2 justify-center">
                    <button
                      onClick={() => updateStatus(c._id, "approved")}
                      disabled={c.examsofficerStatus === "approved"}
                      className={`text-white px-3 py-1 rounded hover:bg-green-700 ${c.examsofficerStatus === "approved"
                        ? "bg-green-400 opacity-50 cursor-not-allowed"
                        : "bg-green-600"
                        }`}
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => updateStatus(c._id, "rejected")}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {clearances.length === 0 && (
            <p className="text-center text-gray-500 mt-4">
              No clearance requests found
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
