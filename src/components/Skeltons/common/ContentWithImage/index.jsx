import React from "react";

const ContentWithImageBlockSkelton = ({ page }) => {
  return (
    <section className={`grid grid-cols-2 place-items-center animate-pulse ${page =='about' ? 'max-lg:grid-cols-1 md:px-[4.5rem] max-sm:!pb-[0rem]':'max-md:grid-cols-1 md:px-[3.5rem]'} lg:px-[5.5rem] max-md:px-[3.5rem] max-2xl:space-x-15 max-md:space-x-0 lg:py-[6.25rem] max-sm:px-3.5 max-lg:pt-[3.25rem] ${page=='home'?'max-md:pt-[3.25rem] max-sm:pt-[8.1rem]':'max-md:pt-[2.5rem]'} max-lg:pb-[2.3rem]`}>
      
      {/* Text Content Column */}
      <div className={`${page=='about'? 'order-2':''} w-full`}>
        {/* Heading skeleton */}
        <div className="mb-2.5 h-5 w-32 bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
        
        {/* Title skeleton */}
        <div className="h-10 w-full max-w-md bg-gray-300 dark:bg-gray-500 rounded-lg mb-2"></div>
        <div className="h-10 w-10/12 max-w-md bg-gray-300 dark:bg-gray-500 rounded-lg mb-6"></div>

        {/* Description lines skeleton */}
        <div className="space-y-3 pt-1">
          <div className="h-4 w-full bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
          <div className="h-4 w-full bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
          <div className="h-4 w-11/12 bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
          <div className="h-4 w-full bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
          <div className="h-4 w-10/12 bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
          <div className="h-4 w-full bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
          <div className="h-4 w-10/12 bg-gray-300 dark:bg-gray-500 rounded-lg"></div>

        </div>

        {/* About Page Extra content */}
        {page == "about" && (
          <div className="pt-6 space-y-3">
            <div className="h-2.5 w-full bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
            <div className="h-2.5 w-9/12 bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
            <div className="h-2.5 w-full bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
            <div className="h-2.5 w-9/12 bg-gray-300 dark:bg-gray-500 rounded-lg"></div>

          </div>
        )}

        {/* Button skeleton for Home Page */}
        {page == "home" && (
          <div className="mt-6 h-12 w-32 bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
        )}
      </div>

      {/* Image Column */}
      <div className={`${page=='about'? 'order-1 hidden lg:flex pr-15':'flex justify-center mt-5'} max-md:py-3 w-full`}>
        <div className="bg-gray-300 dark:bg-gray-600 w-full max-w-[95%] max-md:max-w-full aspect-[4/3] rounded-xl flex items-center justify-center">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth="2" 
            stroke="currentColor"
            className="w-12 h-12 text-gray-500 dark:text-gray-400"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round"
              d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default ContentWithImageBlockSkelton;