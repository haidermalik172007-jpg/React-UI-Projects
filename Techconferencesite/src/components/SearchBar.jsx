import React from "react";

const SearchBar = () => {
  return (
    <div className="bg-gray-600 p-4 overflow-x-hidden">

      {/* Responsive Container */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">

        {/* Card 1 */}
        <div className="w-full sm:w-72 bg-gray-800 p-4 rounded-xl">
          <h1 className="text-white text-xl font-bold">
            Frontend
          </h1>

          <p className="text-white mt-2">
            Building modern interface for web
          </p>
        </div>

        {/* Card 2 */}
        <div className="w-full sm:w-72 bg-gray-800 p-4 rounded-xl">
          <h1 className="text-white text-xl font-bold">
            Performance
          </h1>

          <p className="text-white mt-2">
            Building modern interface for web
          </p>
        </div>

        {/* Card 3 */}
        <div className="w-full sm:w-72 bg-gray-800 p-4 rounded-xl">
          <h1 className="text-white text-xl font-bold">
            Accessibility
          </h1>

          <p className="text-white mt-2">
            Building modern interface for web
          </p>
        </div>

        {/* Card 4 */}
        <div className="w-full sm:w-72 bg-gray-800 p-4 rounded-xl">
          <h1 className="text-white text-xl font-bold">
            Tooling
          </h1>

          <p className="text-white mt-2">
            Building modern interface for web
          </p>
        </div>

      </div>
    </div>
  );
};

export default SearchBar;