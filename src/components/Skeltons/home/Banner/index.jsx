import React from "react";

const HomeBannerSkeleton = () => {
  return (
    <div
      role="status"
      className="relative w-full h-screen bg-gray-300 dark:bg-gray-700 animate-pulse overflow-hidden"
    >
      {/* Video Placeholder */}
      <div className="absolute inset-0 bg-gray-300 dark:bg-gray-700 animate-pulse"></div>

      {/* Center SVG Loader */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-center animate-pulse">
        {/* SVG Icon */}
        <svg
          className="w-14 h-14 text-gray-200 dark:text-gray-500 mb-6"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 16 20"
        >
          <path d="M5 5V.13a2.96 2.96 0 0 0-1.293.749L.879 3.707A2.98 2.98 0 0 0 .13 5H5Z" />
          <path d="M14.066 0H7v5a2 2 0 0 1-2 2H0v11a1.97 1.97 0 0 0 1.934 2h12.132A1.97 1.97 0 0 0 16 18V2a1.97 1.97 0 0 0-1.934-2ZM9 13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2Zm4 .382a1 1 0 0 1-1.447.894L10 13v-2l1.553-1.276a1 1 0 0 1 1.447.894v2.764Z" />
        </svg>

        {/* Text placeholders */}
        <div className="mx-auto mb-3 h-10 w-100 bg-gray-200 dark:bg-gray-500 rounded-lg"></div>
        <div className="mx-auto mb-4 h-10 w-100 bg-gray-200 dark:bg-gray-500 rounded-lg"></div>

        <div className="mx-auto mt-4 h-6 w-100 bg-gray-200 dark:bg-gray-500 rounded-lg"></div>
        <div className="mx-auto mt-2 h-6 w-100 bg-gray-200 dark:bg-gray-500 rounded-lg"></div>
      </div>

      <span className="sr-only">Loading banner...</span>
    </div>
  );
};

export default HomeBannerSkeleton;
