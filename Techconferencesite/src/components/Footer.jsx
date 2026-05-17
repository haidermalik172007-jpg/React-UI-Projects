import React from 'react'

function Footer() {
  return (
    <div>

      {/* Top Heading */}
      <h1 className="font-bold text-2xl text-black text-center rounded-b-full border-2 hover:bg-lime-500 p-4">
        Tech Conference
      </h1>

      {/* Main Footer Section */}
      <div className="bg-gray-600 
                      flex flex-col md:flex-row 
                      justify-between 
                      items-start 
                      gap-10 
                      p-6">

        {/* Navigate */}
        <div className="w-full md:w-auto text-center md:text-left">
          <h1 className="font-bold text-2xl text-lime-300 mb-3">
            NAVIGATE
          </h1>

          <ul className="space-y-2 text-white">
            <li>Home</li>
            <li>Speaker</li>
            <li>Schedule</li>
          </ul>
        </div>

        {/* Tracks */}
        <div className="w-full md:w-auto text-center md:text-left">
          <h1 className="font-bold text-2xl text-lime-300 mb-3">
            Tracks
          </h1>

          <ul className="space-y-2 text-white">
            <li>Frontend</li>
            <li>Performance</li>
            <li>Accessibility</li>
            <li>Tooling</li>
          </ul>
        </div>

        {/* Conference Info */}
        <div className="w-full md:w-1/3 text-center md:text-left">
          <h1 className="font-bold text-2xl underline text-white">
            Tech Conference
          </h1>

          <br />

          <h3 className="text-white leading-7">
            A three Day conference for Engineers who build the
            interfaces humans use every day.
          </h3>
        </div>

      </div>

      {/* Bottom Footer */}
      <footer className="bg-black text-white p-4">
        <h3 className="font-bold text-center text-sm sm:text-base">
          © 2026 Created by Muhammad Ali Haider
        </h3>
      </footer>

    </div>
  )
}

export default Footer