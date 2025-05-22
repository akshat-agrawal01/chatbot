import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { addMessage, setSessionStorage } from '../redux/chatSlice';
import { useSendMessageMutation } from '../redux/apiSlice';
import SkeletonCard from "./sharedUI/SkeletonCard";
import FilePreview from "./sharedUI/FilePreview";
import Toast from "./sharedUI/Toast";


// doc pdf txt

const ChatInput = () => {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [showFilePreview, setShowFilePreview] = useState(false);
  const [toast, setToast] = useState(null);
//get redux storage data of session storage
  const sessionStorageData = useSelector((state) => state.chat.sessionStorage);

  const fileInputRef = useRef(null);
  const dispatch = useDispatch();
  const [sendMessage, { isLoading, error, isError }] = useSendMessageMutation();

  // useEffect(() => {
  //   setMutation(sendMessage);


  // }, [mutation])

  const triggerToast = (type, msg) => {
    setToast({ type, message: msg });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const handleSend = async () => {
    console.log("HandleSend")
  //  if (!text.trim()) return;

    dispatch(addMessage({ sender: 'user', text , newFileUploaded: showFilePreview}));
    let session_id = sessionStorageData?.session_id || '';
    let file_name = sessionStorageData?.file_name || file
    let isNewChat = session_id ? 'False' : 'True';
    let fileName = session_id ? 'filename' : 'file';
    const formData = new FormData();
    formData.append("userName", "testuser1");
    formData.append("newChat", isNewChat);
    formData.append("session_id", session_id);
    formData.append("temperature", "0.0");
    formData.append("emailID", "testuser1@gmail.com");
    formData.append(fileName, file_name);
    formData.append("query", text);
    formData.append("language", "English");
    try {
      setText('');
     // setFile(null);
     setShowFilePreview(false);
      const response = await sendMessage(formData)
      dispatch(addMessage({ sender: 'bot', text: response?.data?.Data?.response }));
      if (!session_id) {
        dispatch(
          setSessionStorage({
            session_id: response?.data?.Data?.session_id,
            file_name: file?.name,
          })
        );
      }
      console.log("response", response);
      if(response.error){
        triggerToast('error', "Upload File");
      }
    } catch (error) {
     // dispatch(addMessage({ sender: 'bot', text: 'Sample Text From the Bot' }));
      //setText('');
      triggerToast('error', error);}
      console.error("Error:", error);
  };

  const removeFile = () => {
    setFile(null);
    setShowFilePreview(false);
    //fileInputRef.current = null
  };


  const handleFileChange = (e) => {
    let selectedFile = e.target.files[0];
    console.log("selectedFile", selectedFile, file)
    if (selectedFile) {
      console.log("selectedFile ok---", selectedFile, file)
      setFile(selectedFile);
      setShowFilePreview(true);
    }
  };

  return (
    <>
      {isLoading &&
        (
          <div className="grid grid-cols-1 gap-4">
            <SkeletonCard />
          </div>
        )
      }
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      <div className="w-full px-6 py-4">


        <form className="flex flex-col items-start w-full border border-purple-300 rounded-lg px-4 py-2 bg-white shadow-sm" onSubmit={(e) => { e.preventDefault(); handleSend(); }}>

          {showFilePreview && <FilePreview file={file} onRemove={removeFile} />}
          <div className="flex items-center w-full">
            <input
              type="text"
              value={text}
              placeholder="Ask your query"
              className="flex-1 outline-none text-sm px-2"
              onChange={(e) => setText(e.target.value)}

            />
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => {
                if (e.target.files[0] !== file) {
                  handleFileChange(e);
                }
                e.target.value = null;
              }}
              className="hidden"
            />



            <button
              type="button"
              className="rounded-full cursor-pointer hover:bg-gray-100 mr-1"

              onClick={() => fileInputRef.current.click()}
            >
              <img
                className="w-8 h-8"
                src={'/attachment-icon.svg'}
                alt="Attach"
              />
            </button>
            {/* Show selected file name */}

            <button
              type="submit"
              className="rounded-full cursor-pointer hover:bg-gray-100"
              disabled={isLoading}

            >
              <img
                className="w-10 h-10"
                src={'/send-btn.svg'}
                alt="Send"
              />
            </button>
          </div>
        </form>
        {( showFilePreview) && <p className="text-sm block text-gray-700">Selected file: {file.name}</p>}
              
      </div>
     
    </>
  );
};

export default ChatInput;
