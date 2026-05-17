import React from 'react'

function SehuldeHighlight() {

  const handleclick = () => {
    alert("This is sechulde heiglights")
  };

  return (
    <div className="bg-gray-600 p-2 space-y-4">

      {/* Card 1 */}
      <div className="p-1 bg-gray-600">
        <div className="flex flex-col lg:flex-row justify-between items-center border-4 p-6 rounded-xl gap-6">

          {/* Left Side */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">

            <h1 className="border-4 p-4 text-xl font-bold rounded-lg">
              PERFORMANCE
            </h1>

            <div>
              <h1 className="text-xl sm:text-2xl font-bold">
                Video comparison for the web: the middle-out approach
              </h1>

              <h5 className="text-green-500 font-semibold mt-2">
                DINESH CHUGTAI
              </h5>

              <p className="text-gray-300 mt-2">
                Lorem ipsum dolor sit amet consectetur.
              </p>
            </div>
          </div>

        
          <div className="text-center">
            <h3 className="text-2xl font-bold">
              11:00
            </h3>

            <p className="mb-3">
              12:00
            </p>

            <img
              src="data:image/webp;base64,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"
              alt="barcode"
              className="w-32 sm:w-40 h-20 object-cover mx-auto"
            />
          </div>

        </div>
      </div>

    
      <div className="p-1 bg-yellow-200">
        <div className="flex flex-col lg:flex-row justify-between items-center border-4 p-6 rounded-xl gap-6">

          <div className="flex flex-col sm:flex-row gap-6 items-start">

            <h1 className="border-4 p-4 text-xl font-bold rounded-lg">
              PERFORMANCE
            </h1>

            <div>
              <h1 className="text-xl sm:text-2xl font-bold">
                Video comparison for the web: the middle-out approach
              </h1>

              <h5 className="text-green-500 font-semibold mt-2">
                DINESH CHUGTAI
              </h5>

              <p className="text-gray-700 mt-2">
                Lorem ipsum dolor sit amet consectetur.
              </p>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold">11:00</h3>
            <p className="mb-3">12:00</p>

            <img
              src="data:image/webp;base64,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"
              alt="barcode"
              className="w-32 sm:w-40 h-20 object-cover mx-auto"
            />
          </div>

        </div>
      </div>

      
      <div className="p-1 bg-blue-400">
        <div className="flex flex-col lg:flex-row justify-between items-center border-4 p-6 rounded-xl gap-6">

          <div className="flex flex-col sm:flex-row gap-6 items-start">

            <h1 className="border-4 p-4 text-xl font-bold rounded-lg">
              PERFORMANCE
            </h1>

            <div>
              <h1 className="text-xl sm:text-2xl font-bold">
                Video comparison for the web: the middle-out approach
              </h1>

              <h5 className="text-green-500 font-semibold mt-2">
                DINESH CHUGTAI
              </h5>

              <p className="text-gray-700 mt-2">
                Lorem ipsum dolor sit amet consectetur.
              </p>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold">11:00</h3>
            <p className="mb-3">12:00</p>

            <img
              src="data:image/webp;base64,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"
              alt="barcode"
              className="w-32 sm:w-40 h-20 object-cover mx-auto"
            />
          </div>

        </div>
      </div>

      
      <div className="p-1 bg-purple-400">
        <div className="flex flex-col lg:flex-row justify-between items-center border-4 p-6 rounded-xl gap-6">

          <div className="flex flex-col sm:flex-row gap-6 items-start">

            <h1 className="border-4 p-4 text-xl font-bold rounded-lg">
              PERFORMANCE
            </h1>

            <div>
              <h1 className="text-xl sm:text-2xl font-bold">
                Video comparison for the web: the middle-out approach
              </h1>

              <h5 className="text-green-500 font-semibold mt-2">
                DINESH CHUGTAI
              </h5>

              <p className="text-gray-700 mt-2">
                Lorem ipsum dolor sit amet consectetur.
              </p>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold">11:00</h3>
            <p className="mb-3">12:00</p>

            <img
              src="data:image/webp;base64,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"
              alt="barcode"
              className="w-32 sm:w-40 h-20 object-cover mx-auto"
            />
          </div>

        </div>
      </div>

      
      <div className="flex justify-center mt-6">
        <button
          onClick={handleclick}
          className="bg-lime-400 px-6 py-3 rounded-lg text-black font-bold hover:bg-lime-500 transition"
        >
          View Full Schedule
        </button>
      </div>

    </div>
  )
}

export default SehuldeHighlight