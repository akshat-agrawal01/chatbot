import React from "react";
import { X } from "lucide-react"; // optional: you can use any close icon

const FilePreview = ({ file, onRemove }) => {
  const isImage = file?.type?.startsWith("image/");
  const isPDF = file?.type === "application/pdf";

  console.log("File preview rendered")
  return (
    <div className="flex items-center  w-full  mb-4 mr-4 p-3 rounded-xl border border-gray-200 shadow-sm bg-white max-w-md relative">
      {/* Icon and Info */}
      <div className="flex items-center space-x-3">
        <div className="bg-pink-100 p-2 rounded-full">
          {/* Use a file icon here; can replace with image or svg */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-6 h-6 text-pink-600"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 14.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5A2.25 2.25 0 006.75 19.5h10.5a2.25 2.25 0 002.25-2.25V14.25z"
            />
          </svg>
        </div>
        <div className="text-sm">
          <div className="font-medium text-gray-900 truncate max-w-[180px]">
            {file?.name}
          </div>
          <div className="text-xs text-gray-500 uppercase">
            {isPDF ? "PDF" : isImage ? "Image" : file?.type || "File"}
          </div>
        </div>
      </div>

      {/* Close Button */}
      <button
        onClick={onRemove}
        className="absolute -top-2 -right-2 bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-gray-800"
      >
        <X size={12} />
      </button>
    </div>
  );
};

export default FilePreview;
