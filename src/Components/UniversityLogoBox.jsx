import React from "react";
import uniLogo from "/seu-logo.svg"; // Replace with your actual path

const UniversityLogoBox = () => {
  return (
    <div className="bg-[url('/path14.png')] bg-no-repeat bg-center bg-cover flex items-center justify-center p-2 pr-6 w-fit">
      <div>

      <img src={uniLogo} alt="SEU Logo" className="w-6 h-6 min-w-8 min-h-8 object-contain mr-2" />
      </div>

      <div className="text-right leading-tight">
        <p className="text-xs font-bold text-[#13286b]">الجامعة السعودية الإلكترونية</p>
        <p className="text-xs font-bold text-[#13286b]">SAUDI ELECTRONIC UNIVERSITY</p>
        <p className="text-[10px] font-bold text-[#13286b]">2011-1432</p>
      </div>
    </div>
  );
};

export default UniversityLogoBox;

