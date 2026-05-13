import React from "react";
import Navbar from "./components/Navabar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import './App.css';

function App(){
  return(
    <div>
      <h1 className="bg-black text-white">Muhammad Ali Haider</h1>
      <p>Welcome To MY REACT UI Project .</p>
      <Navbar/>
      <Hero/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  )
}
export default App;