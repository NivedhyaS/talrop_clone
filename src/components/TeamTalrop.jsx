import React from "react";

export default function TeamSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">

      {/* FAKE BLURRED BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.15),transparent_70%)] blur-2xl" />

      <div className="relative z-10 text-center px-4">
        <h2 className="text-4xl font-bold">
          <span className="text-green-600">Team</span> Talrop
        </h2>

        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Fueled by 1000+ inventive, forward-thinking team members who believe in Talrop's vision.
        </p>
      </div>

      {/* CENTER COUNTER CARD */}
      <div className="relative z-10 mt-14 flex justify-center">
        <div className="bg-[#f2faf4] px-20 py-12 rounded-3xl shadow-xl text-center">
          <h3 className="text-6xl font-bold text-[#1f4d45]">1000+</h3>
          <p className="text-lg mt-2 font-medium">Team Members</p>
        </div>
      </div>

    </section>
  );
}
