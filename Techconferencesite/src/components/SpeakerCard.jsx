import React from "react";

function Speakercard() {
  const [speaker] = React.useState("");

  return (
    <div className="flex flex-col md:flex-row gap-6 justify-center items-center p-6">
      <div className="relative w-full sm:w-80 md:w-180 h-160 rounded-xl overflow-hidden shadow-lg">
        
        <img
          src="https://images.pexels.com/photos/5323568/pexels-photo-5323568.jpeg"
          alt="img-1"
          className="w-full h-full object-cover"
        />

        <p className="absolute bottom-4 left-4 text-white text-lg font-bold bg-black/50 px-3 py-1 rounded-lg">
          15 May 2026
        </p>


        <button className="absolute bottom-4 right-4 bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg transition">
          View Talk
        </button>
      </div>

      <div className="relative w-full sm:w-80 md:w-180 h-160 rounded-xl overflow-hidden shadow-lg">
        
        <img
          src="https://images.pexels.com/photos/2882570/pexels-photo-2882570.jpeg"
          alt="img-2"
          className="w-full h-full object-cover"
        />

        <p className="absolute bottom-4 left-4 text-white text-lg font-bold bg-black/50 px-3 py-1 rounded-lg">
          20 May 2026
        </p>

        <button className="absolute bottom-4 right-4 bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg transition">
          View Talk
        </button>
      </div>

    </div>
  );
}

export default Speakercard;