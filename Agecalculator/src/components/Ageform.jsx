import React, { useState } from "react";

function AgeForm({ onCalculate }) {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onCalculate(day, month, year);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="number"
        placeholder="DD"
        value={day}
        onChange={(e) => setDay(e.target.value)}
        className="border rounded px-3 py-2 w-20"
      />
      <input
        type="number"
        placeholder="MM"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
        className="border rounded px-3 py-2 w-20"
      />
      <input
        type="number"
        placeholder="YYYY"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        className="border rounded px-3 py-2 w-28"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Calculate
      </button>
    </form>
  );
}

export default AgeForm;
