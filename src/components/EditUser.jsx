import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    role: "user"
  });

  useEffect(() => {
    fetch(`http://localhost:5000/api/admin/users`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        const userData = data.find(u => u.id === parseInt(id));
        if (userData) setForm(userData);
      });
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:5000/api/admin/users/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    });
    alert("✅ User updated successfully");
    navigate("/admin/dashboard");
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Edit User</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border p-2" placeholder="Name" required />
        <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border p-2" placeholder="Email" required />
        <input type="text" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full border p-2" placeholder="Address" />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full border p-2">
          <option value="user">User</option>
          <option value="storeOwner">Store Owner</option>
          <option value="admin">Admin</option>
        </select>
        <button className="bg-blue-500 text-white px-4 py-2 rounded">Update</button>
      </form>
    </div>
  );
}
