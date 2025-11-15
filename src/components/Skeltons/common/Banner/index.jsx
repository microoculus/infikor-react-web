import React from "react";
import Image from "next/image";

const CommonBannerSkelton = ({ isSubsidiariesViewsPage }) => {
  return (
    /* Banner Starts */
    <header className="relative lg:mt-6 md:mt-8 max-md:mt-0">
      {/* Banner Image Section */}
      <div
        className={`w-full ${
          isSubsidiariesViewsPage ? "h-[27.6rem]" : "h-[13.25rem]" // setting the banner height according to the page
        } bg-gray-300 dark:bg-gray-600 flex justify-center items-center animate-pulse`}
      >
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
      {/* Banner Title / cardImage(subsidiaries View Page) Section */}

      {isSubsidiariesViewsPage ? (
        <div className="absolute top-[22%] xl:left-[37%] lg:left-[32%] max-lg:left-[29%] max-md:left-[25%] max-sm:left-[12%] max-[400px]:!left-[1.5%]">
          <div className="grid grid-cols-1 place-items-center w-95 h-55 max-[400px]:w-94 rounded-lg bg-gray-300 dark:bg-gray-600 animate-pulse mb-3.5">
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
          <div className="mx-auto h-5.5 w-48 bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
        </div>
      ) : (
        <div className="absolute top-[45%] max-md:top-[60%] left-[8%] max-sm:left-[38%] max-[400px]:!left-[34%] animate-pulse">
          <div className="h-6 w-30 bg-gray-300 dark:bg-gray-500 rounded-lg max-md:opacity-60"></div>
        </div>
      )}
    </header>
    /* Banner Ends */
  );
};

export default CommonBannerSkelton;
