const Shimmer = ({ className }: { className?: string }) => {
    return (
      <div className={`animate-pulse bg-gray-200 ${className}`}></div>
    );
  };
  
export default Shimmer;