import React from "react";

// ✅ Correct SVG imports (ONLY existing files)
import steypLogo from "../assets/steyp.svg";
import tegainLogo from "../assets/tegain.svg";
import stykonLogo from "../assets/stykon.svg";
import wisetalkiesLogo from "../assets/wise_talkies.svg";

export default function VenturesSection() {
  const ventures = [
    {
      logo: steypLogo,
      title: "Steyp",
      desc: "Revolutionising technology education with a digital university platform.",
      gradient: "from-emerald-400 to-teal-600",
    },
    {
      logo: tegainLogo,
      title: "Tegain",
      desc: "Centralising IT services and connecting manpower & companies.",
      gradient: "from-blue-400 to-indigo-600",
    },
    {
      logo: stykonLogo,
      title: "Stykon",
      desc: "Transforming the construction ecosystem with an AI-driven platform.",
      gradient: "from-teal-400 to-cyan-600",
    },
    {
      logo: wisetalkiesLogo,
      title: "Wise Talkies",
      desc: "A masterclass edtech platform for learning via field experts.",
      gradient: "from-gray-700 to-black",
    },
  ];

  return (
    <section className="bg-green-50 py-24 px-6 md:px-20">
      {/* ✅ SECTION TITLE */}
      <h2 className="text-4xl font-bold text-center text-gray-900">
        Talrop's <span className="text-green-600">Ventures</span>
      </h2>

      <p className="text-gray-600 text-center max-w-2xl mx-auto mt-3">
        Through the ecosystems developed by Talrop, numerous ventures are being
        built across various industries.
      </p>

      {/* ✅ VENTURES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-16">
        {ventures.map((v, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden"
          >
            {/* ✅ TOP GRADIENT BAND */}
            <div
              className={`h-24 bg-gradient-to-r ${v.gradient} flex items-center justify-center relative`}
            >
              <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full absolute bottom-2 right-3">
                Startup
              </span>

              <img src={v.logo} alt={v.title} className="h-10 bg-white p-2 rounded-md" />
            </div>

            {/* ✅ CONTENT */}
            <div className="p-6 text-center">
              <h3 className="text-xl font-bold text-gray-900">{v.title}</h3>
              <p className="text-gray-600 text-sm mt-3">{v.desc}</p>

              <button className="mt-6 bg-green-600 text-white px-5 py-2 rounded-md hover:bg-green-700 transition flex items-center justify-center mx-auto gap-2">
                Visit Website →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
