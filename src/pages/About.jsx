import React from "react";
import TeamImage from "../assets/board.png"; 
import ChairmanSection from "../components/ChairmanSection";
import TeamTalrop from "../components/TeamTalrop";


export default function About() {
  return (
    <div className="w-full bg-white">

      {/* ================= ABOUT HEADER ================= */}
      <section className="text-center py-20 px-4">
        <h1 className="text-4xl md:text-5xl font-bold">
          <span className="text-green-600">About</span> Talrop
        </h1>

        <p className="max-w-3xl mx-auto text-gray-600 mt-6 leading-relaxed">
          Talrop is a company established in 2015 having its head office in
          Cochin, Kerala, India.
          <br /><br />
          A technology company dedicated to building a diverse hybrid ecosystem
          that builds ventures, fostering job creation and invention for
          society. Talrop aims to build a robust environment similar to Silicon
          Valley, enabling highly scalable ventures to thrive.
        </p>
      </section>

      {/* ================= TEAM IMAGE ================= */}
      <section className="flex justify-center px-4">
        <img
          src={TeamImage}
          alt="Talrop Leadership Team"
          className="max-w-5xl w-full object-contain"
        />
      </section>


      {/* ================= MISSION / VISION / VALUES ================= */}
      <section className="py-20 px-6 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* ===== Mission ===== */}
          <div className="border border-green-400 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-green-400 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
              🎯
            </div>
            <h3 className="text-xl font-bold mb-3">Mission</h3>
            <p className="text-gray-600">
              Building a strong ecosystem to empower the future.
            </p>
          </div>

          {/* ===== Vision ===== */}
          <div className="border border-green-400 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-green-400 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
              💡
            </div>
            <h3 className="text-xl font-bold mb-3">Vision</h3>
            <p className="text-gray-600">
              Talrop is committed to delivering innovative solutions to meet the
              world's evolving needs and make a meaningful impact.
            </p>
          </div>

          {/* ===== Values ===== */}
          <div className="border border-green-400 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-green-400 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
              💎
            </div>
            <h3 className="text-xl font-bold mb-3">Values</h3>
            <p className="text-gray-600">
              To bring up the most ethical solutions to make everyone's life
              better.
            </p>
          </div>
      
        </div>
      </section>
{/* ================= CHAIRMAN MESSAGE ================= */}
<ChairmanSection />
{/* ================= TEAM TALROP ================= */}
<TeamTalrop />


    </div>
  );
}
