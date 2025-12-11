import React from "react";
import TalropLogo from "../assets/talrop_logo.jpg";
import Highlights from "../components/Highlights";
import Moments from "../components/Moments";   // <-- VIDEO SECTION
import Awards from "../components/Awards";
import SteypSection from "../components/SteypSection";
import VenturesSection from "../components/VenturesSection";


const Home = () => {
  return (
    <div className="w-full">

      {/* -------------------- HERO SECTION -------------------- */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-4">

        {/* Logo */}
        <img 
          src={TalropLogo} 
          alt="Talrop Logo" 
          className="w-45 mx-auto mb-6"
        />

        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl font-semibold leading-snug max-w-4xl">
          <span className="text-green-600 font-bold">A digital asset making company</span>{" "}
          dedicated to solving global problems by{" "}
          <span className="text-green-600 font-bold">building ventures</span>{" "}
          through <span className="font-bold">infrastructure, talent and innovation.</span>
        </h1>

        {/* Button */}
        <button className="mt-8 bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition">
          Explore
        </button>
      </section>


      {/* -------------------- HIGHLIGHTS SECTION -------------------- */}
      <Highlights />


      {/* -------------------- MOMENTS (VIDEO) SECTION -------------------- */}
      <Moments />

      <Awards />     {/* <-- AWARDS VIDEO SECTION */}
      <SteypSection />
      <VenturesSection />


      

    </div>
  );
};

export default Home;
