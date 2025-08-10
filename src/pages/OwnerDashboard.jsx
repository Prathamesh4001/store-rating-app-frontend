import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OwnerDashboard() {
  const [stores, setStores] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("accessToken");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user || user.role !== "owner") {
      navigate("/");
      return;
    }
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/owner/store", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setStores(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this store?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/owner/store/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      alert("✅ Store deleted");
      fetchStores();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-6 p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Owner Dashboard</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <button
        onClick={() => navigate("/add-store")}
        className="mb-6 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
      >
        ➕ Add Store
      </button>

      <div className="space-y-4">
        {stores.map((s) => (
          <div
            key={s.id}
            className="p-4 border rounded-lg flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold text-lg">{s.name}</h3>
              <p className="text-sm text-gray-600">{s.address}</p>
            </div>
            <div className="space-x-3">
              <button
                onClick={() => navigate(`/edit-store/${s.id}`)}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => handleDelete(s.id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
