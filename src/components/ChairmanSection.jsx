import React from "react";
import ChairmanImage from "../assets/chairman.png"; // replace with your real image

export default function ChairmanSection() {
  return (
    <section className="w-full bg-[#0e3b3b] py-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* ===== LEFT CONTENT ===== */}
        <div className="text-white">
          <div className="flex items-start gap-3 mb-6">
            <span className="text-green-400 text-6xl leading-none">“</span>
            <h2 className="text-3xl font-bold">Chairman’s Message</h2>
          </div>

          <p className="text-gray-200 leading-relaxed text-lg">
            At Talrop, our unwavering objective is to make a profound and
            positive impact on society through ventures. We firmly believe
            that to achieve this, it is imperative to establish a thriving
            ecosystem that nurtures entrepreneurship and innovation.
            <br /><br />
            By fostering such an ecosystem, we can create remarkable ventures
            that not only thrive but also contribute to the betterment of
            society as a whole.
          </p>

          <div className="mt-8 inline-block bg-black px-6 py-3 rounded-full">
            <p className="text-white font-semibold">
              Safeer Najumudeen
            </p>
            <p className="text-gray-400 text-sm">
              Founder & Executive Chairman of Talrop
            </p>
          </div>
        </div>

        {/* ===== RIGHT IMAGE ===== */}
        <div className="flex justify-center">
          <img
            src={ChairmanImage}
            alt="Chairman"
            className="max-w-sm w-full object-contain"
          />
        </div>

      </div>
    </section>
  );
}
