import React, { useState } from "react";
import AgeForm from "./AgeForm";
import Ageresult from "./Ageresult";
import ErrorBoundary from "./ErrorBoundary";


function AgeCalculator() {
  const [age, setAge] = useState(null);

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
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    // ✅ set age as an object
    setAge({ years, months, days });
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <p className="text-2xl font-bold mb-4">Age Calculator</p>
      <AgeForm onCalculate={CalculateAge} />
      {age && <Ageresult age={age} />}
    </div>
  );
}

export default AgeCalculator;
