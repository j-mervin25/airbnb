import React from "react";
import logo from "../assets/logo.svg";

import houseIcon from "../assets/house-selected.webm";
import balloonIcon from "../assets/balloon-selected.webm";
import consiergeIcon from "../assets/consierge-selected.webm";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-6 py-4">

        {/* Top Row */}
        <div className="flex items-center justify-between">

          {/* Left: Logo */}
          <img src={logo} alt="Logo" className="h-8 cursor-pointer" />

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            <div className="flex items-center gap-2 cursor-pointer">
              <video src={houseIcon} autoPlay loop muted playsInline className="h-12 w-12" />
              <span className="font-medium">Home</span>
            </div>

            <div className="flex items-center gap-2 cursor-pointer">
              <video src={balloonIcon} autoPlay loop muted playsInline className="h-12 w-12" />
              <span className="font-medium">Experiences</span>
            </div>

            <div className="flex items-center gap-2 cursor-pointer">
              <video src={consiergeIcon} autoPlay loop muted playsInline className="h-12 w-12" />
              <span className="font-medium">Services</span>
            </div>
          </nav>

          {/* Right */}
          <div className="flex items-center gap-4">
            <span className="hidden md:inline font-medium cursor-pointer">
              Become a host
            </span>

            <button className="p-2 rounded-full hover:bg-gray-100">🌐</button>

            <button className="flex items-center gap-2 border rounded-full px-3 py-2 hover:shadow-md">
              ☰
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-6 flex justify-center">
          <div className="flex items-center border rounded-full shadow-md">

            {/* Where */}
            <div className="w-64 px-6 py-3 cursor-pointer">
              <p className="text-xs font-semibold">Where</p>
              <p className="text-sm text-gray-500">Search destinations</p>
            </div>

            <div className="h-8 w-px bg-gray-300"></div>

            {/* When */}
            <div className="w-64 px-6 py-3 cursor-pointer">
              <p className="text-xs font-semibold">When</p>
              <p className="text-sm text-gray-500">Add dates</p>
            </div>

            <div className="h-8 w-px bg-gray-300"></div>

            {/* Who */}
            <div className="w-64 px-6 py-3 cursor-pointer">
              <p className="text-xs font-semibold">Who</p>
              <p className="text-sm text-gray-500">Add guests</p>
            </div>

            {/* Search Button */}
            <button className="ml-2 mr-2 flex h-12 w-12 items-center justify-center rounded-full bg-rose-500 text-white hover:bg-rose-600">
              🔍
            </button>

          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;
