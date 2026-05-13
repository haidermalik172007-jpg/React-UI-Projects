import React from 'react'

function Navabar(){
    return (
        <nav className = "bg-gray-800 text-white p-4">
            <h1 className = "text-2xl font-bold">My Portfolio</h1>
            <ul className = "flex space-x-4">
                <li><a href="#home" className = "hover:text-gray-300">Home</a></li>
                <li><a href="#about" className = "hover:text-gray-300">About</a></li>
                <li><a href="#contact" className = "hover:text-gray-300">Contact</a></li>
            </ul>
        </nav>

    )
}   
export default Navabar; 