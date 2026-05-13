import React from 'react'

function Contact() {
    return (
        <section id="contact" className="p-8 bg-gray-100">
            <h2 className="text-3xl font-bold mb-4 sm:text-4xl  md:text-5xl lg:text-6xl text-center text-indigo-800 underline">CONTACT ME</h2>
            <form className="max-w-md mx-auto mt-8 bg-white p-6 rounded-lg shadow-md ">
                <input type="text" placeholder="your name" className="w-full mb-4 p-3 border border-gray-300 rounded -lg foucus outline-none focus:ring-2 focus:ring-blue-500"/>
                <input type="email" placeholder="your email" className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2  focus:ring-blue-500"/>
                <button className="w-full bg-bule-500 text-white py-3 rounded-lg hover:bg-blue-500 transition duration-300">Submit</button>

                
            </form>
        </section>
    );
}
export default Contact