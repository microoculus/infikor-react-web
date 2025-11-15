import React from "react";

const SubsidiariesCardSkelton = ({ count, page }) => {
  return (
    //Subsidiaries Card Skelton Starts
    Array.from({ length: count }).map((items, index) => (
      <div
        className="max-w-[20rem] border-gray-200 rounded-lg shadow-sm hover:-translate-y-2.5 transition-all duration-500"
        key={index}
      >
        {/* Card Image Skelton */}
        <div className="aspect-[16/9] bg-gray-300 dark:bg-gray-600 rounded-lg flex justify-center items-center animate-pulse">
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

        <div className="p-2 animate-pulse">
          {/* card heading Skelton */}
          <div className="h-4 my-2 max-sm:h-2.5 w-11/12 bg-gray-200 dark:bg-gray-500 rounded-lg"></div>

          {/* card location section Skelton */}
          <div className="h-3 my-2 max-sm:h-2.5 w-25 bg-gray-200 dark:bg-gray-500 rounded-lg"></div>

          {(page == "home" || page == "subsidiaries") && (
            <div className="space-y-2">
              <div className="h-2.5 w-full bg-gray-300 dark:bg-gray-500 rounded"></div>
              <div className="h-2.5 w-3/5 bg-gray-300 dark:bg-gray-500 rounded"></div>
              <div className="h-2.5 w-4/5 bg-gray-300 dark:bg-gray-500 rounded"></div>
              <div className="h-2.5 w-full bg-gray-300 dark:bg-gray-500 rounded"></div>
            </div>
          )}
          {page == "contact" && (
            <div className="flex flex-col gap-y-1 text-sm primary-text-color hover:text-black transition-colors duration-500 break-words overflow-hidden">
              <div className="h-3 w-40 bg-gray-300 dark:bg-gray-500 rounded"></div>
              <div className="h-3 w-40 bg-gray-300 dark:bg-gray-500 rounded"></div>
              <div className="h-3 w-50 bg-gray-300 dark:bg-gray-500 rounded"></div>
              <div className="h-3 w-40 bg-gray-300 dark:bg-gray-500 rounded"></div>
            </div>
          )}
          {page == "subsidiaries" && (
            <div className="h-3 my-2 w-25 bg-gray-300 dark:bg-gray-500 rounded"></div>
          )}
        </div>
      </div>
    ))
    //Subsidiaries Card Skelton End
  );
};

export default SubsidiariesCardSkelton;
