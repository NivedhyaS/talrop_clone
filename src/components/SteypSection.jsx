import React from "react";
import SteypImg from "../assets/studentlogo.png";   // <-- your image file

export default function SteypSection() {
  return (
    <section className="py-20 px-6 md:px-20 bg-[#f2fdf6]">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT — TEXT BLOCK */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
            Steyp : <span className="text-green-600">A Digital University Platform</span>
          </h2>

          <p className="text-gray-700 mt-4 text-lg">
            Talrop's Steyp revolutionizes tech education, fostering innovation and 
            creating an environment for advanced learning. It equips students with 
            real-world digital skills, powering the next generation of tech talents.
          </p>

          <button className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-green-700 transition">
            Learn More
          </button>
        </div>

        {/* RIGHT — IMAGE */}
        <div>
          <img 
            src={SteypImg} 
            alt="Steyp Banner" 
            className="w-full rounded-xl shadow-lg"
          />
        </div>
      </div>

    </section>
  );
}
