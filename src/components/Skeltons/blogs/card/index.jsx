import React from "react";

const BlogCardSkelton = ({ count }) => {
  return (
    <>
      {Array.from({ length: count }).map((val, index) => (
        <div 
          key={index} 
          className="max-w-[25rem] w-full rounded-lg shadow-sm hover:cursor-pointer hover:-translate-y-1.5 transition-all duration-300 animate-pulse"
        >
          {/* Image skeleton */}
          <div className="w-full aspect-[16/9] skelton-bg-color rounded-t-lg flex items-center justify-center overflow-hidden">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth="2" 
              stroke="currentColor"
              className="w-12 h-12 max-md:w-10 text-gray-500 dark:text-gray-400"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round"
                d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
          </div>

          {/* Title skeleton */}
          <div className="py-3 px-1 space-y-2">
            <div className="h-4 max-sm:h-2.5 w-full bg-gray-200 dark:bg-gray-500 rounded-lg"></div>
            <div className="h-4 max-sm:h-2.5 w-3/4 bg-gray-200 dark:bg-gray-500 rounded-lg"></div>
            <div className="h-4 max-sm:h-2.5 w-full bg-gray-200 dark:bg-gray-500 rounded-lg"></div>
          </div>
        </div>
      ))}
    </>
  );
};

export default BlogCardSkelton;