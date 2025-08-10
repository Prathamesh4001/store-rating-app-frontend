// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div className="text-4xl font-bold text-red-500 text-center mt-10">Tailwind is Working!</div>

//     </>
//   )
// }

// export default App
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import UserDashboard from './pages/UserDashboard';
// import OwnerDashboard from "./pages/OwnerDashboard";
import AdminDashboard from './pages/AdminDashboard';
// import AdminDashboard from "./pages/AdminDashboard";
import AddStore from "./pages/AddStore";
import UpdateStore from "./pages/UpdateStore";
import EditProfile from "./pages/EditProfile";
import OwnerDashboard from "./pages/OwnerDashboard";
import Header from './components/Header';
import './App.css'


// import UserDashboard from './pages/UserDashboard';
// import AdminDashboard from './pages/AdminDashboard';
// import NotFound from './pages/NotFound';

function App() {
  return (
    <>
    
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="*" element={<NotFound />} /> */}
         <Route path="/user/dashboard" element={<UserDashboard />} />
         
<Route path="/admin/dashboard" element={<AdminDashboard />} />
  <Route path="/admin/add-store" element={<AddStore />} />
   <Route path="/update-store/:id" element={<UpdateStore />} />
   <Route path="/edit-profile" element={<EditProfile />} />
   <Route path="/owner-dashboard" element={<OwnerDashboard />} />
      </Routes>
    </Router>
    </>
  );
}

export default App;
