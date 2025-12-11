import React from "react";
import bannerImg from "../assets/img1.jpg"; // use your banner image

export default function TalkSeriesBanner() {
  return (
    <section className="bg-gradient-to-r from-green-950 to-green-900 py-20 px-4">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2 items-center">

        {/* LEFT IMAGE */}
        <div className="relative">
          <img
            src={bannerImg}
            alt="Talk Series"
            className="w-full h-full object-cover"
          />

          {/* PLAY BUTTON */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-red-600 w-16 h-16 flex items-center justify-center rounded-full cursor-pointer shadow-lg hover:scale-110 transition">
              ▶
            </div>
          </div>
        </div>

        {/* RIGHT TEXT */}
        <div className="p-10 text-center md:text-left">
          <h3 className="text-sm text-green-700 font-bold mb-2">
            TALROP PRESENTS
          </h3>

          <h2 className="text-4xl font-bold text-gray-900">
            Be The Next <br /> Entrepreneur
          </h2>

          <p className="mt-3 text-gray-600">
            A Talk Series for Aspiring Entrepreneurs
          </p>
        </div>

      </div>
    </section>
  );
}
