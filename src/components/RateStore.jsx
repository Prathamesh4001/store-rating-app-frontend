import { useState } from "react";

export default function RateStore({ storeId, currentRating, onRated }) {
  const [rating, setRating] = useState(currentRating || 0);
  const token = localStorage.getItem("accessToken");

  const submitRating = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/stores/${storeId}/rate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ rating }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      alert("✅ Rating submitted!");
      if (onRated) onRated(); // refresh parent list or store data
    } catch (err) {
      alert(`❌ ${err.message}`);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="border p-1 rounded"
      >
        <option value="0">Select rating</option>
        {[1, 2, 3, 4, 5].map((num) => (
          <option key={num} value={num}>
            {num} ⭐
          </option>
        ))}
      </select>
      <button
        onClick={submitRating}
        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
      >
        Submit
      </button>
    </div>
  );
}
