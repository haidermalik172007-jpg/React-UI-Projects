import React from 'react'

function Projects(){
    return (
        <section className="bg-white py-20 px-4 text-center">
        <h3 className= "text-3xl font-bold mb-4 text-indigo-800 underline">My Projects</h3>
        <div className= "grid grid-clos-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8 px-4">
            <div className="bg-gray-100 p-6 rounded-lg shadow-md hover:shadow lg transition duration-300">
                <h4 className="text-xl font-bold mb-2">Todo App</h4>
                <p className= "text-gray-600 mb-4">Manage daily tasks using React state</p>
            </div>
            <div className="bg-gray-400 p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
                <h4 className="text-xl font-bold mb-2 text-gray-600">Weather App</h4>
                <p className= "text-gray-600 mb-4">Fetches live weather data with a clean UI.</p>
            </div>
            <div className= "bg-gray-100 p-6 rounded-lg shadow-md hover:shadow-lg transition-transform duration-300 sm:hover:scale-105">
                <h4 className="text-xl font-bold mb-2">Portfolio Website</h4>
                <p className= "text-gray-600 mb-4">Showcasing my React + Tailwind skills!</p>
            </div>
        </div>
        </section>
    )
    
}
export default Projects