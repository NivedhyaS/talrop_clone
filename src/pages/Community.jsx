import React from "react";
import missionImg from "../assets/attappadi.png"; // ✅ Put image in src/assets

export default function Community() {
  return (
    <div className="w-full bg-white">

      {/* ================= HERO SECTION ================= */}
      <div className="bg-[#f3faee] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Catalysing Development of Futuristic Ecosystems through{" "}
            <span className="text-green-600">
              Strategic Community Programs
            </span>
          </h1>

          <p className="text-gray-600 max-w-4xl">
            Undertaking transformative community programs geared to strengthen
            the ecosystem. Talrop has overseen multiple community programs that
            bolster community & ecosystem development. Talrop's community
            programs are goal-oriented, impactful, and influential – driving
            holistic advancements for ecosystems.
          </p>
        </div>
      </div>

      {/* ================= MISSION ATTAPPADI ================= */}
      <div className="bg-[#f3faee] py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Mission <span className="text-green-600">Attappadi</span>
            </h2>

            <p className="text-gray-700 leading-7 mb-6">
              Talrop aims to transform Attappadi into a hub for tourism,
              agriculture, IT, and e-commerce, teeming with IT talent and
              commercial infrastructure. Leveraging the resource pool of three
              communities and 192 ooru in Attappadi, Talrop is stimulating
              socio-economic development by training manpower, building
              infrastructure, and fully utilizing the beautiful land.
            </p>

            <p className="text-gray-700 leading-7 mb-6">
              In 2021, as part of Phase I, Talrop and an NGO established a mini IT
              Park in Attappadi, training local students. By 2023, six of them
              joined Talrop as Software Engineers. As part of Phase II, a second
              group of 400 students is currently undergoing training through
              the mini IT Park.
            </p>

            <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition">
              Explore
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="bg-white p-4 rounded-2xl shadow-lg">
            <img
              src={missionImg}
              alt="Mission Attappadi"
              className="rounded-xl w-full object-cover"
            />
          </div>

        </div>
      </div>
      

    </div>
  );
}
