import React from "react";

const projects = [
  {
    name: "KFL",
    tag: "Business",
    desc: "Blending fashion, wellness, and lifestyle into a bold new brand rooted in creativity, community, and conscious living.",
    color: "from-gray-900 to-black",
  },
  {
    name: "White Dots Villa",
    tag: "Business",
    desc: "A premium home living community where cutting-edge architecture meets nature-inspired design.",
    color: "from-green-400 to-green-700",
  },
  {
    name: "Steyp",
    tag: "Startup",
    desc: "Revolutionising technology education with a digital university platform.",
    color: "from-teal-400 to-teal-700",
  },
  {
    name: "Tegain",
    tag: "Startup",
    desc: "Centralising IT services and connecting manpower & companies.",
    color: "from-blue-400 to-blue-700",
  },
  {
    name: "Stikcon",
    tag: "Startup",
    desc: "Transforming the construction ecosystem using AI-driven technology.",
    color: "from-emerald-400 to-emerald-700",
  },
];

export default function Projects() {
  return (
    <div className="w-full bg-[#f3faee]">

      {/* ================= HEADER ================= */}
      <div className="max-w-6xl mx-auto py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Pioneering Resourceful{" "}
          <span className="text-green-600">Projects</span> and Initiatives
        </h1>
        <p className="text-gray-600 max-w-3xl">
          Rewriting the startup-business landscape by building a supportive
          ecosystem that fosters originality & nurtures skill.
        </p>
      </div>

      {/* ================= PROJECT CARDS ================= */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 pb-24">
        {projects.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition"
          >
            {/* Top Banner */}
            <div
              className={`h-24 bg-gradient-to-r ${item.color} flex items-center justify-between px-5`}
            >
              <h3 className="text-white font-bold text-xl">{item.name}</h3>
              <span className="bg-green-500 text-white text-sm px-3 py-1 rounded-full">
                {item.tag}
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-gray-600 mb-5">{item.desc}</p>

              <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700">
                Visit Website →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ================= TECHIES PARK ================= */}
      <div className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          {/* LEFT CONTENT */}
          <div className="bg-[#f3faee] p-10 rounded-2xl">
            <h2 className="text-3xl font-bold text-green-600 mb-4">
              Techies Park
            </h2>

            <p className="text-gray-700 leading-7">
              Techies Park is part of Talrop's Industry on Campus initiative.
              These hubs integrate academic expertise with startup development
              to transform universities into real-time innovation and
              entrepreneurship ecosystems. The model enables effective
              utilisation of campus resources to create digital assets, foster
              entrepreneurship, generate employment, and turn entire campuses
              into thriving industry-driven environments.
            </p>

            <button className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
              Explore →
            </button>
          </div>

          {/* ✅ RIGHT IMAGES — CORRECT PATHS FROM public/ */}
          <div className="grid grid-cols-2 gap-4">
            <img src="/park1.png" className="rounded-xl object-cover" alt="park1" />
            <img src="/park2.jpg" className="rounded-xl object-cover" alt="park2" />
            <img src="/park3.jpg" className="rounded-xl object-cover" alt="park3" />
            <img src="/park4.jpg" className="rounded-xl object-cover" alt="park4" />
          </div>

        </div>
      </div>

      {/* ================= FOOTER (ADD LATER) ================= */}

    </div>
  );
}
