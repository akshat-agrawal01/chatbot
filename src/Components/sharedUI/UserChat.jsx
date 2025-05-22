import React from 'react'
import  FilePreview  from "./FilePreview";

function UserChat(props) {


    const removeFile = () => {
        setFile(null);
        setShowFilePreview(false);
        //fileInputRef.current = null
    };


    return (
        <div className='flex flex-col'>
            <div className='flex'>
                <div className="border[#E2E8F0] bg-[#F6F8FF] rounded-lg rounded-br-none shadow-md px-4 py-3 max-w-md">
                    {/* {props?.file && <FilePreview file={props.file} onRemove={removeFile}/>} */}
                    <p className="text-gray-700 text-sm">
                        {props.text}
                    </p>
                </div>
                <img src="/user-logo.png" alt="User Avatar" className="w-8 h-8 rounded-full ml-2" />
            </div>
            <div className="mt-2 mr-10 text-right">
                <span className="text-gray-400 text-xs">15-01-2025 | 10:25PM</span>
            </div>
        </div>
    )
}

export default UserChat