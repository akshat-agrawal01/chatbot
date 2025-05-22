import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useGetChatHistoryMutation, useChatHistoryBySessionMutation  } from '../../redux/apiSlice';
import { useNavigate } from 'react-router-dom';
import { addHistoryMessage } from '../../redux/historySlice';
import NewChatButton from '../sharedUI/NewChatButton';
import { addMessage, resetChat, setAllMessages } from '../../redux/chatSlice';

function ChatSidebar() {
  const [historyMessagesList, setHistoryMessagesList] = useState([]);
   const navigate = useNavigate();
  const dispatch = useDispatch();
  const [ getChatHistory ] = useGetChatHistoryMutation();
  const [ chatHistoryBySession] = useChatHistoryBySessionMutation();
  const historyMessages = useSelector((state) => state.history.historyMessages);

  useEffect(() => {
    console.log("historyMessages", historyMessages)
    setHistoryMessagesList(historyMessages)
  }, [historyMessages]);

  // Fetch messages on initial mount
  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await getChatHistory().unwrap();
      dispatch(addHistoryMessage(res)); // assumes res is an array
      console.log('Chat History:', res);
    } catch (err) {
      console.error('History Error:', err);
    }
  };

  const historyDataLoad = async( message ) => {
    // puch router to the message.session_is
  
    dispatch(dispatch(resetChat()));
    navigate(`/c/${message?.session_id}`);
    const formData = new FormData();
    formData.append("sessionId", message?.session_id || '');

    const response = await chatHistoryBySession(formData);
    console.log("response---", response)
    let chatDataList = []
    response.data.map((ele) => {
      
      const userChatObj = {
        sender: 'user',
        text: ele?.query,

        ...ele
      };
      
      chatDataList.push(userChatObj)
      const botChatObj = {

        sender: 'bot',
        text: ele?.response,
        ...ele

      };
      chatDataList.push(botChatObj)
    });
    dispatch(setAllMessages(chatDataList));
  }

  const handlenewChat = () => {
    dispatch(resetChat());
    navigate('/');
  }

  return (
    <aside className="w-[250px] mt-0.5 bg-white p-4 border-r rounded-r-lg border-gray-200">
      <NewChatButton NewChatButton = {handlenewChat} />
      <ul className="space-y-2 overflow-y-auto max-h-[calc(100vh-140px)]">
        {historyMessagesList[0]?.map((message,i) => (
        
          <li
            key={i}
            onClick={(e)=>{
              e.stopPropagation();
              historyDataLoad(message)
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-gray-100 cursor-pointer"
          >
            <img src="/chat-icon.svg" alt="Chat" className="w-4 h-4" />
            <span className="text-sm text-gray-700 truncate">{
              message?.title?.length > 20 ? message?.title.slice(0, 20) + '...' : message?.title
              
              }</span>
          </li>
         )
        )}
      </ul>
    </aside>
  );
}

export default ChatSidebar;
