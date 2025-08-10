import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function UpdateStore() {
  const { id } = useParams();
  const token = localStorage.getItem("accessToken");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [ownerId, setOwnerId] = useState("");

  // Fetch store details on page load
  useEffect(() => {
    fetch(`http://localhost:5000/api/admin/stores/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setName(data.name);
        setAddress(data.address);
        setOwnerId(data.owner?.id || "");
      })
      .catch(err => console.error("Error fetching store:", err));
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/api/admin/stores/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ name, address, ownerId })
    });

    if (res.ok) {
      alert("✅ Store updated successfully!");
    } else {
      alert("❌ Failed to update store");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Update Store</h2>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 border mb-4 text-black" />
        <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full p-3 border mb-4 text-black" />
        <input value={ownerId} onChange={(e) => setOwnerId(e.target.value)} className="w-full p-3 border mb-6 text-black" />
        <button className="w-full bg-blue-600 text-white py-3 rounded">Update Store</button>
      </form>
    </div>
  );
}
