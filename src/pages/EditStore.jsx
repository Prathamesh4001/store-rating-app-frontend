import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditStore() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/api/owner/store/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setName(data.name);
        setAddress(data.address);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/api/owner/store/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, address }),
    });
    if (res.ok) {
      alert("✅ Store updated");
      navigate("/owner-dashboard");
    } else {
      const errData = await res.json();
      alert(errData.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6">Edit Store</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="w-full p-3 border mb-4"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Store Name"
          required
        />
        <input
          className="w-full p-3 border mb-4"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Address"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Update Store
        </button>
      </form>
    </div>
  );
}
