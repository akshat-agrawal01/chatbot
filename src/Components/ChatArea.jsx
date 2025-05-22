import React, { useState, useEffect } from "react";
import { useSelector } from 'react-redux';
import UserChat from "./sharedUI/UserChat";
import BotChat from "./sharedUI/BotChat";
import BlankChat from "./sharedUI/BlankChat";

const ChatArea = (props) => {
    const [file, setFile] = useState(null);
    const messages = useSelector((state) => state.chat.messages);

     const removeFile = () => {
        setFile(null);
        setShowFilePreview(false);
        //fileInputRef.current = null
  };


  useEffect(() => {
    let myMsg = messages
    console.log("messages--",messages)
  
  }, [messages])
  
    if(Array.isArray(messages) && messages.length == 0){
        return(
            <BlankChat/>
        )
    }
    return (

        <div className="flex-1 p-4 overflow-y-auto">
            {messages.map((msg, index) => (
                <div
                    key={index}
                    className={`mb-2 p-2 rounded ${msg.sender === 'user' ? 'self-end' : 'self-start'
                        }`}
                >
                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} p-4`}>
                        {
                            msg.sender === 'user' ?
                            (
                             <UserChat key={index} text = {msg?.text}  />
                            //  file = {msg?.newFileUploaded}
                             )
                             :
                             <BotChat key={index} text = {msg?.text} index={index}/>
                        }
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ChatArea;
