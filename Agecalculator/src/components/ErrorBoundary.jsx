import React, { useState } from "react";

function AgeCalculator() {
  const [age, setAge] = useState("");

  const CalculateAge = (day, month, year) => {
    const today = new Date();
    const dob = new Date(year, month - 1, day);

    if (dob > today) {
      alert("Please enter a valid date of birth!");
      return;
    }

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
      months--;
      days += new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      ).getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setAge(`${years} years ${months} months ${days} days`);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <p className="text-3xl font-bold mb-6">
        Age Calculator
      </p>

      <AgeForm onCalculate={CalculateAge} />

      {age && <AgeResult age={age} />}
    </div>
  );
}

function AgeForm({ onCalculate }) {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    onCalculate(day, month, year);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 mb-6"
    >
      <input
        type="number"
        placeholder="Day"
        value={day}
        onChange={(e) => setDay(e.target.value)}
        className="border p-2 rounded"
      />

      <input
        type="number"
        placeholder="Month"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
        className="border p-2 rounded"
      />

      <input
        type="number"
        placeholder="Year"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        className="border p-2 rounded"
      />

      <button
        type="submit"
        className="bg-black text-white px-4 py-2 rounded"
      >
        Calculate
      </button>
    </form>
  );
}

function AgeResult({ age }) {
  return (
    <div className="text-xl font-semibold">
      Your Age: {age}
    </div>
  );
}

export default AgeCalculator;