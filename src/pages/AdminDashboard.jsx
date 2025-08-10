
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import Navbar from '../components/Navbar'; // ✅ make sure this file is named Navbar.jsx
import Header from '../components/Header';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('accessToken');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
     

    fetchDashboard();
  }, []);
 const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this store?")) return;
  try {
    const res = await fetch(`http://localhost:5000/api/admin/stores/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Failed to delete store");
    }

    alert("✅ Store deleted successfully");
    fetchDashboard(); // refresh all data after delete
  } catch (err) {
    alert(err.message || "❌ Failed to delete store");
  }
};


  const fetchDashboard = async () => {
    try {
      const [statsRes, usersRes, storesRes] = await Promise.all([
        fetch('http://localhost:5000/api/admin/analytics', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('http://localhost:5000/api/admin/users', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('http://localhost:5000/api/admin/stores', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const statsData = await statsRes.json();
      const usersData = await usersRes.json();
      const storesData = await storesRes.json();

      if (!statsRes.ok) throw new Error(statsData.message);
      if (!usersRes.ok) throw new Error(usersData.message);
      if (!storesRes.ok) throw new Error(storesData.message);

      setStats(statsData);
      setUsers(usersData);
      setStores(storesData);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      {/* <Header /> */}
    <div className="min-h-screen bg-gray-50">
      {/* ✅ Navbar at the top */}
     

      <div className="max-w-6xl mx-auto bg-white p-6 mt-6 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>

        {error && (
          <p className="text-red-500 text-center mb-4 font-medium">{error}</p>
        )}

        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            <div className="bg-blue-100 text-blue-800 p-4 rounded-lg shadow text-center">
              <div className="text-sm">👤 Users</div>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
            </div>
            <div className="bg-green-100 text-green-800 p-4 rounded-lg shadow text-center">
              <div className="text-sm">🏬 Stores</div>
              <div className="text-2xl font-bold">{stats.totalStores}</div>
            </div>
            <div className="bg-yellow-100 text-yellow-800 p-4 rounded-lg shadow text-center">
              <div className="text-sm">⭐ Total Ratings</div>
              <div className="text-2xl font-bold">{stats.totalRatings}</div>
            </div>
            <div className="bg-purple-100 text-purple-800 p-4 rounded-lg shadow text-center">
              <div className="text-sm">📊 Avg Rating</div>
              <div className="text-2xl font-bold">{stats.averageRating}</div>
            </div>
          </div>
        )}

        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Users</h2>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {users.map((u) => (
              <div
                key={u.id}
                className="border rounded-lg p-4 shadow-sm bg-gray-50"
              >
                <h3 className="font-semibold text-lg text-gray-800">
                  {u.name}
                </h3>
                <p className="text-gray-600 text-sm">{u.email}</p>
                <span className="inline-block mt-2 text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                  {u.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Stores</h2>
       <div className="space-y-4">
  {stores.map((s) => (
    <div
      key={s.id}
      className="bg-white rounded-lg shadow-sm p-5 hover:shadow-md transition border flex flex-col justify-between"
    >
      {/* Store Info */}
      <div className="space-y-2 text-center">
        <h3 className="font-semibold text-lg text-gray-800">{s.name}</h3>
        <p className="text-gray-600 text-sm">{s.address}</p>
        <p className="text-sm">
          Owner:{" "}
          <span className="font-medium text-gray-700">
            {s.owner?.name || "N/A"}
          </span>
        </p>
        <p className="text-sm">
          ⭐ Average Rating:{" "}
          <span className="font-semibold text-yellow-600">
            {s.averageRating || "N/A"}
          </span>
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-4 justify-center">
        <button
          onClick={() => navigate(`/update-store/${s.id}`)}
          className="px-4 py-2 text-sm font-medium text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50 transition"
        >
          ✏️ Edit
        </button>
        <button
          onClick={() => handleDelete(s.id)}
          className="px-4 py-2 text-sm font-medium text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  ))}
</div>

        </div>
      </div>
    </div>
    </>
  );
}

export default AdminDashboard;
