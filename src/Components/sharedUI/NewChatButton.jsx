

const NewChatButton = ({NewChatButton}) => {

  return (
    <button
    onClick= { NewChatButton }
    className="flex w-full items-center justify-center cursor-pointer gap-2 py-2 text-white text-base font-medium rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:opacity-90 transition">
      <span className="text-lg font-bold">+</span> New chat
    </button>
  );
};

export default NewChatButton;
