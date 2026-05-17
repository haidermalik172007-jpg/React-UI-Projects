import { useState } from "react";

function RatingCard({ onSubmit }) {
  const [rating, setRating] = useState(null);


  const handleRatingChange = (num) => {
    setRating(num);
  };

  const handleSubmit = () => {
    if (rating) {
      onSubmit(rating);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md max-w-sm text-center">
      <h2 className="text-xl font-bold mb-4">How did we do?</h2>
      <p className="text-gray-600 mb-6">
        Please let us know how we did with your support request. All feedback is appreciated!
      </p>

      {/* Rating Buttons */}
      <div className="flex justify-between mb-6">
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            onClick={() => handleRatingChange(num)}
            className={`w-12 h-12 rounded-full ${
              rating === num ? "bg-blue-600 text-white" : "bg-gray-700 text-white"
            } hover:bg-gray-500 hover:text-white`}
          >
            {num}
          </button>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        className="w-full bg-yellow-600 text-white py-2 rounded-4xl hover:bg-blue-700 "
      >
        Submit
      </button>
    </div>
  );
}

export default RatingCard;
