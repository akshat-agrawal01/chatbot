const SkeletonCard = () => {
    return (
      <div className="animate-pulse ml-10 space-y-4 p-4 rounded-lg shadow-md max-w-sm">
        <div className="h-4 bg-gray-300 rounded w-1/4"></div>
        <div className="h-4 bg-gray-300 rounded w-full"></div>
        <div className="h-4 bg-gray-300 rounded w-full"></div>
        {/* <div className="h-32 bg-gray-300 rounded"></div> */}
      </div>
    );
  };
  
  export default SkeletonCard;
  