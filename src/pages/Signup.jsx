// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function Signup() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     address: '',
//     role: 'user'
//   });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     try {
//       const res = await fetch('http://localhost:5000/api/auth/signup', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData)
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.message || 'Signup failed');
      
//     //   alert('Signup successful! Please login.');
//       navigate('/');
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10">
//       <h2 className="text-xl font-bold mb-4">Signup</h2>
//       {error && <p className="text-red-500">{error}</p>}
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input name="name" placeholder="Name" className="border p-2 w-full" onChange={handleChange} />
//         <input name="email" placeholder="Email" className="border p-2 w-full" onChange={handleChange} />
//         <input name="password" type="password" placeholder="Password" className="border p-2 w-full" onChange={handleChange} />
//         <input name="address" placeholder="Address" className="border p-2 w-full" onChange={handleChange} />
//         <select name="role" className="border p-2 w-full" onChange={handleChange}>
//           <option value="user">User</option>
//           <option value="owner">Store Owner</option>
//           <option value="admin">Admin</option>
//         </select>
//         <button className="bg-blue-500 text-white px-4 py-2" type="submit">Sign Up</button>
//       </form>
//     </div>
//   );
// }

// export default Signup;
// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function Signup() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     address: '',
//     role: 'user',
//   });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     try {
//       const res = await fetch('http://localhost:5000/api/auth/signup', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.message || 'Signup failed');

//       alert('Signup successful! Please login.');
//       navigate('/');
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 px-4">
//       <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-xl border border-gray-200">
//         <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Create an Account</h2>

//         {error && (
//           <div className="bg-red-100 text-red-700 px-4 py-2 rounded-md mb-4 flex items-center">
//             <svg
//               className="w-5 h-5 mr-2 text-red-600"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               viewBox="0 0 24 24"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856C18.07 19 18 18.328 18 17.5v-11C18 5.672 18.07 5 18.918 5H5.082C4.93 5 5 5.672 5 6.5v11c0 .828-.07 1.5-.082 1.5z" />
//             </svg>
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-5">
//           <div>
//             <label className="block text-gray-600 mb-1">Full Name</label>
//             <input
//               name="name"
//               placeholder="John Doe"
//               className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               onChange={handleChange}
//             />
//           </div>
//           <div>
//             <label className="block text-gray-600 mb-1">Email</label>
//             <input
//               name="email"
//               type="email"
//               placeholder="example@mail.com"
//               className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               onChange={handleChange}
//             />
//           </div>
//           <div>
//             <label className="block text-gray-600 mb-1">Password</label>
//             <input
//               name="password"
//               type="password"
//               placeholder="••••••••"
//               className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               onChange={handleChange}
//             />
//           </div>
//           <div>
//             <label className="block text-gray-600 mb-1">Address</label>
//             <input
//               name="address"
//               placeholder="123 Street, City"
//               className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               onChange={handleChange}
//             />
//           </div>
//           <div>
//             <label className="block text-gray-600 mb-1">Role</label>
//             <select
//               name="role"
//               className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
//               onChange={handleChange}
//               value={formData.role}
//             >
//               <option value="user">User</option>
//               <option value="owner">Store Owner</option>
//               <option value="admin">Admin</option>
//             </select>
//           </div>
//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
//           >
//             Sign Up
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Signup;
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'user'
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Signup failed');

      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Create an Account</h2>
        
        {error && <p className="text-red-600 mb-4 text-sm text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4 text-black">
          <input
            name="name"
            placeholder="Full Name"
            className="bg-white text-black border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email Address"
            className="bg-white text-black border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="bg-white text-black border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
          />
          <input
            name="address"
            placeholder="Address"
            className="bg-white text-black border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
          />
          <select
            name="role"
            className="bg-white text-black border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
          >
            <option value="user">User</option>
            <option value="owner">Store Owner</option>
            <option value="admin">Admin</option>
          </select>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-md transition-colors duration-200"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
