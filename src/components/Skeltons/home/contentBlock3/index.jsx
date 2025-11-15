import React from "react";

const ContentBlock3Skelton = ({count=4}) => {
  return (
    <div className="primary-bg-color w-full h-fit my-5">
      <div className="grid grid-cols-2 max-md:grid-cols-1">
        {/* Image Side Skelton start */}
        <div className="max-md:hidden w-full h-full bg-gray-300 flex justify-center items-center animate-pulse">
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
        {/* Image Side Skelton End */}

        {/* Content Side Skelton Starts */}

        <div className="lg:pl-15 md:px-15 max-md:px-15 max-[600px]:!px-10 max-[547px]:!px-5 max-[525px]:!px-3 py-[6.25rem] animate-pulse">
          {/* Sub-Heading */}
          <div className="mb-2.5 h-7 w-1/2 bg-gray-300 rounded-lg"></div>
          {/* Title Skelton */}
          <div className="mb-2.5 h-10 w-11/12 bg-gray-300 rounded-lg"></div>
          <div className="mb-3.5 h-10 w-3/6 bg-gray-300 rounded-lg"></div>
          
          {/* description Skelton */}
          <div className="space-y-2.5 mb-8">
            <div className="h-5 w-full bg-gray-300 rounded-lg"></div>
          <div className="h-5 w-1/3 bg-gray-300 rounded-lg"></div>
          </div>
          <ul>
            {Array.from({length:count}).map((data, index) => (
              <li key={index}>
                <div className="space-y-3 mb-8">
                    {/* sub content titles skelton */}
                    <div className="h-5 w-3/5 bg-gray-300 rounded-lg"></div>
                    {/* sub content descriptions skelton */}
                    <div className="space-y-2.5 mt-3">
                    <div className="h-2.5 w-10/12 bg-gray-300 rounded-lg"></div>
                    <div className="h-2.5 w-9/12 bg-gray-300 rounded-lg"></div>
                    </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Content Side Skelton End */}
      </div>
    </div>
  );
};

export default ContentBlock3Skelton;
