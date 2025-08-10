import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user')); // get logged-in user

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken'); 
    localStorage.removeItem('user');
    navigate('/login'); // better than window.location.href for SPA
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 
          className="text-xl font-semibold text-gray-800 cursor-pointer"
          onClick={() => navigate('/')}
        >
          Rating Dashboard
        </h1>

        <div className="flex gap-3">
          {/* ✅ Role-based Navigation */}
          {user?.role === 'admin' && (
            <button
              onClick={() => navigate('/admin-dashboard')}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              Admin Dashboard
            </button>
          )}

          {user?.role === 'owner' && (
            <button
              onClick={() => navigate('/owner-dashboard')}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
            >
              Owner Dashboard
            </button>
          )}

          {user?.role === 'user' && (
            <button
              onClick={() => navigate('/my-ratings')}
              className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
            >
              My Ratings
            </button>
          )}

          {/* Edit Profile always visible */}
          <button
            onClick={() => navigate('/edit-profile')}
            className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
          >
            Edit Profile
          </button>
          <button
  onClick={() => navigate("/edit-profile")}
  className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
>
  Edit Profile
</button>

          {/* Logout always visible */}
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md transition"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;


