import React from "react";
import { FaLinkedin, FaYoutube, FaInstagram, FaFacebook, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#021b16] text-white mt-24">

      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* LEFT */}
        <p className="text-sm text-gray-300">
          © 2025, Talrop | All rights reserved
        </p>

        {/* CENTER */}
        <div className="flex gap-6 text-sm text-gray-300">
          <span className="hover:text-white cursor-pointer">Terms of Service</span>
          <span className="hover:text-white cursor-pointer">FAQ</span>
        </div>

        {/* RIGHT */}
        <div className="flex gap-5 text-xl">
          <FaLinkedin />
          <FaYoutube />
          <FaInstagram />
          <FaFacebook />
          <FaXTwitter />
        </div>

      </div>
    </footer>
  );
}
