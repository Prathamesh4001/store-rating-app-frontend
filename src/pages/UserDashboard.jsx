import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header'; 
import RateStore from "../components/RateStore";

function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('accessToken');

  useEffect(() => {
    if (!user || user.role !== 'user') {
      navigate('/');
      return;
    }

    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/stores', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setStores(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const rateStore = async (storeId, rating) => {
    try {
      const res = await fetch(`http://localhost:5000/api/stores/${storeId}/rate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ rating })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      alert('Rating submitted!');
      fetchStores();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
     {/* <Header /> */}
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Welcome, {user?.name}
        </h2>

        {error && (
          <p className="text-red-500 mb-4 text-center font-medium">{error}</p>
        )}

        <div className="space-y-6">
          {stores.map((s) => (
  <div key={s.id} className="border rounded-lg p-4 shadow-sm bg-white">
    <h3 className="font-semibold text-lg text-gray-800">{s.name}</h3>
    <p className="text-gray-600 text-sm">{s.address}</p>
    <p className="text-sm mt-1">
      Owner:{' '}
      <span className="font-medium text-gray-700">
        {s.owner?.name || 'N/A'}
      </span>
    </p>
    <p className="text-sm">
      ⭐ Average Rating:{' '}
      <span className="font-semibold text-yellow-600">
        {s.averageRating || 'N/A'}
      </span>
    </p>
    <div className="flex gap-2 mt-3">
      <button
        onClick={() => navigate(`/update-store/${s.id}`)}
        className="text-blue-600 hover:text-blue-800 text-sm font-medium px-3 py-1 border border-blue-200 hover:border-blue-400 rounded transition"
      >
        ✏️ Edit
      </button>
      <button
        onClick={() => handleDelete(s.id)}
        className="text-red-600 hover:text-red-800 text-sm font-medium px-3 py-1 border border-red-200 hover:border-red-400 rounded transition"
      >
        🗑️ Delete
      </button>
    </div>
  </div>
))}
        </div>
      </div>
    </div>
    </>
  );
}

export default UserDashboard;
