import React from "react";

const BlankChat = () => {
    return (
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
            <div className="">
                <h2 className="text-3xl font-semibold animate-fadeIn text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-purple-600">
                    Hello,<br />
                    How can I help you <span className="text-purple-700">today?</span>
                </h2>

                <p className="text-sm text-gray-500 mt-2">Upload Your Document & Get Instant Insights!</p>
            </div>
        </div>
    );
};

export default BlankChat;
