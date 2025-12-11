import React from "react";
import VenturesSection from "../components/VenturesSection";

// ✅ Techies Park Images (put these in /src/assets)
import park1 from "../assets/park1.jpg";


export default function Ecosystem() {
  return (
    <div className="w-full bg-white">

      {/* ================= HERO INTRO ================= */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="bg-green-50 rounded-3xl p-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Catalysing <span className="text-green-600">Change</span>: Talrop's Effort to Build an{" "}
            <span className="text-green-600">Ecosystem for Ventures!</span>
          </h1>

          <p className="text-gray-600 leading-relaxed">
            Talrop aims to contribute to the development of a stronger global economy through innovation,
            production, and skilled manpower development. Achieving this requires seamless collaboration
            between the private sector and governments worldwide.
          </p>
        </div>
      </section>

      {/* ================= WHY ECOSYSTEM ================= */}
      <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-6">
        <div className="bg-purple-100 p-8 rounded-2xl">
          <h3 className="font-semibold mb-2">People Need Jobs</h3>
          <p className="text-gray-600">
            Employment is essential for sustaining livelihoods and supporting communities.
          </p>
        </div>

        <div className="bg-orange-100 p-8 rounded-2xl">
          <h3 className="font-semibold mb-2">Society Need Inventions</h3>
          <p className="text-gray-600">
            Innovation drives progress by providing new solutions.
          </p>
        </div>

        <div className="bg-blue-100 p-8 rounded-2xl md:col-span-2 text-center">
          <h3 className="font-semibold mb-2">
            Talrop: Building the Ecosystem for the Future
          </h3>
          <p className="text-gray-600">
            Talrop is building robust environments like Silicon Valley across the globe.
          </p>
        </div>
      </section>

      {/* ================= VISION TOMORROW ================= */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">
          Vision Tomorrow: Talrop is Developing Solutions for the World!
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="border rounded-2xl p-8">
            <h3 className="font-bold mb-3">Born in Kerala</h3>
            <p className="text-gray-600">
              Talrop focuses on education, technology and job creation.
            </p>
          </div>

          <div className="border rounded-2xl p-8">
            <h3 className="font-bold mb-3">Make in India</h3>
            <p className="text-gray-600">
              Transforming India into a global innovation hub.
            </p>
          </div>

          <div className="border rounded-2xl p-8">
            <h3 className="font-bold mb-3">Solutions for World</h3>
            <p className="text-gray-600">
              Delivering meaningful global impact.
            </p>
          </div>
        </div>
      </section>

      {/* ================= TECHIES PARK ================= */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-10 items-center">
        <div className="bg-green-50 p-10 rounded-3xl">
          <h2 className="text-3xl font-bold mb-4 text-green-600">Techies Park</h2>

          <p className="text-gray-600 leading-relaxed mb-6">
            Techies Park is part of Talrop's Industry on Campus initiative. These hubs integrate
            academic expertise with startup development.
          </p>

          <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
            Explore →
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <img src={park1} className="rounded-xl" />
        
        </div>
      </section>

      {/* ================= VENTURES (REUSED COMPONENT) ================= */}
      <VenturesSection />

      {/* ================= FOOTER ================= */}

    </div>
  );
}
