import { useEffect, useRef, useState } from "react";

function BotChat(props) {
    const [text, setText] = useState("");
    const [msgIndex, setMsgIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [typingDone, setTypingDone] = useState(false);
    const scrollRef = useRef(null); // scroll target ref

    
    // useEffect(() => {
    //     if (msgIndex < props?.text?.length) {
    //       if (charIndex < props?.text?.[msgIndex].length) {
    //         const timeout = setTimeout(() => {
    //           setText((prev) => prev + props?.text?.[msgIndex][charIndex]);
    //           setCharIndex((prev) => prev + 1);
    //         }, 50);
    //         return () => clearTimeout(timeout);
    //       } else {
    //         // Move to next message after 1s
    //         const pause = setTimeout(() => {
    //           setCharIndex(0);
    //           setText("");
    //           setMsgIndex((prev) => prev + 1);
    //         }, 1000);
    //         return () => clearTimeout(pause);
    //       }
    //     } else {
    //       setTypingDone(true);
    //     }
    //   }, [charIndex, msgIndex]);

    useEffect(() => {
        // Scroll to the latest line after each character is added
        scrollRef.current?.scrollIntoView({ behavior: "smooth" });
        console.log(props)
      }, [props?.text]);
    return (
        <>
        <div key={props?.index} className='flex flex-col'>
            <div className='flex'>
                <img src="/bot-logo.png" alt="User Avatar" className="w-8 h-8 rounded-full mr-2" />
                <div className='gradient-border rounded-br-none'>
                    <div className="bg-[#F6F8FF] rounded-lg  shadow-md px-4 py-3 max-w-md ">
                        <p className="text-gray-700 text-sm">
                            {props?.text}
                            {/* <span className={`cursor ${!typingDone ? "blink" : " hidden"}`}>|</span> */}
                        </p>
                       
                    </div>
                </div>

            </div>
            <div className="ml-10 mt-2 text-left">
                <span className="text-gray-400 text-xs">{new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'}).format(new Date())}</span>
            </div>
        </div>
        <div ref={scrollRef} />
        </>
    )
}

export default BotChat