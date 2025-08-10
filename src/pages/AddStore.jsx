import { useState } from "react";

export default function AddStore() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [ownerId, setOwnerId] = useState("");
  const token = localStorage.getItem("accessToken"); // stored after login

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/admin/stores", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // attach token here
        },
        body: JSON.stringify({ name, address, ownerId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "❌ Error adding store");
      }

      alert("✅ Store added successfully!");
      setName("");
      setAddress("");
      setOwnerId("");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Add Store</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Store Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded mb-4 text-black placeholder-gray-500"
          required
        />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded mb-4 text-black placeholder-gray-500"
          required
        />
        <input
          type="text"
          placeholder="Owner ID (Admin only)"
          value={ownerId}
          onChange={(e) => setOwnerId(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded mb-6 text-black placeholder-gray-500"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-3 rounded transition"
        >
          Add Store
        </button>
      </form>
    </div>
  );
}
