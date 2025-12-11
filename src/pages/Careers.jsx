import React from "react";

const jobs = [
  {
    title: "Finance Executive",
    type: "Full time",
    mode: "Office",
    experience: "0 to 5 years",
    location: "Kerala",
  },
  {
    title: "Program Manager Startup Incubation",
    type: "Full time",
    mode: "Office",
    experience: "3+ years",
    location: "Kochi",
  },
  {
    title: "Ecosystem Strategist",
    type: "Full time",
    mode: "Office",
    experience: "0 to 1 year",
    location: "Kerala",
  },
];

export default function Careers() {
  return (
    <div className="w-full bg-white">

      {/* ================= HERO ================= */}
      <div className="bg-[#f3faee] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Talrop is on the lookout for skilled, passionate people to join the
            team
          </h1>

          <p className="text-gray-600 max-w-4xl">
            Work in an environment of sustained growth, flat hierarchies, clear
            communication, and a crystal clear goal.
          </p>
        </div>
      </div>

      {/* ================= FILTER BAR ================= */}
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-4">
        <select className="border p-3 rounded-lg text-gray-600">
          <option>Industry</option>
        </select>

        <select className="border p-3 rounded-lg text-gray-600">
          <option>Department</option>
        </select>

        <select className="border p-3 rounded-lg text-gray-600">
          <option>Location</option>
        </select>

        <input
          type="text"
          placeholder="Search..."
          className="border p-3 rounded-lg"
        />
      </div>

      {/* ================= JOB CARDS ================= */}
      <div className="max-w-6xl mx-auto px-6 pb-20 grid grid-cols-1 md:grid-cols-3 gap-8">

        {jobs.map((job, index) => (
          <div
            key={index}
            className="bg-white border rounded-xl p-6 shadow-sm"
          >
            <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full inline-block mb-4">
              Hiring Now!
            </span>

            <h2 className="text-xl font-bold mb-3">{job.title}</h2>

            <div className="flex gap-3 mb-3">
              <span className="bg-purple-100 text-purple-700 px-3 py-1 text-sm rounded-full">
                {job.type}
              </span>

              <span className="bg-teal-100 text-teal-700 px-3 py-1 text-sm rounded-full">
                {job.mode}
              </span>
            </div>

            <p className="text-gray-600 mb-2">
              🧳 {job.experience}
            </p>

            <p className="text-gray-600 mb-4">
              📍 {job.location}
            </p>

            <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
              Apply Now
            </button>
          </div>
        ))}

      </div>

    </div>
  );
}
