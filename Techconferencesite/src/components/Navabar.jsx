import React from 'react';

function Navabar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <h1 className="text-2xl font-bold underline text-center md:text-left">
          Tech Conference
        </h1>

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6"> 
          <a
            href="/"
            className="text-xl hover:bg-green-400 hover:text-black p-2 rounded-lg transition"
          >
            Home
          </a>

          <a
            href="/"
            className="text-xl hover:bg-green-400 hover:text-black p-2 rounded-lg transition"
          >
            SPEAKER
          </a>

          <a
            href="/"
            className="text-xl hover:bg-green-400 hover:text-black p-2 rounded-lg transition"
          >
            SCHEDULE
          </a>

        </div>
      </div>
    </nav>
  );
}

export default Navabar;