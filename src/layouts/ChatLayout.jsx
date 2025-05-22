import ChatArea from "../Components/ChatArea";
import ChatInput from "../Components/ChatInput";
import ChatSidebar from "../Components/ChatSidebar/ChatSidebar";
import Topbar from "../Components/Topbar";

const ChatLayout = () => {
  return (
    <div className="h-screen flex flex-col">
      <Topbar />
      <div className="flex flex-1 overflow-hidden">
        <ChatSidebar />
        <div className="flex flex-col flex-1 justify-between">
          <ChatArea />
          <ChatInput />
        </div>
      </div>
    </div>
      
  );
};

export default ChatLayout;

