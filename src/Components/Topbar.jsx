import React from "react";
import UniversityLogoBox from "./UniversityLogoBox";

const Topbar = () => {
  return (
    <header className="w-full flex items-center justify-between bg-white shadow-sm">
      {/* Left: Logo */}
      <UniversityLogoBox />
      

      {/* Center: Title */}
      <div className="text-center">
        <h1 className="text-sm font-bold text-[#001C54]">Chatbot</h1>
        <p className="text-[#001C54] font-semibold text-sm relative inline-block">
          روبوت الدردشة
          <span className="block text-sm h-1 rounded-full mt-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"></span>
        </p>
      </div>

      {/* Right: Avatar */}
      <div className="rounded-full p-[2px] pr-6">
       
          <img
            src="/avatar.png" // Replace with actual avatar image path
            alt="User Avatar"
            className="w-8 h-8 rounded-full"
          />
       
      </div>
    </header>
  );
};

export default Topbar;
