import React from "react";

const ContentBlock2Skeleton = () => {
  return (
    <div className="grid grid-cols-2 place-items-center max-lg:grid-cols-1 lg:px-[5.5rem] md:px-[3.5rem] max-md:px-[3.5rem] xl:space-x-20 max-xl:space-x-15 max-md:space-x-0 lg:py-[6.25rem] max-sm:px-3.5 max-lg:pt-[5rem] max-md:pt-[2rem] max-lg:pb-[2.3rem]">

      {/* LEFT SIDE TEXT BLOCK */}
      <div className="space-y-4 pt-6 w-11/12 max-md:w-full animate-pulse">
        <div className="w-40 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>

        <div className="w-3/4 h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="w-2/3 h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>

        <div className="mt-8 w-11/12 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="w-10/12 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="w-8/12 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="w-4/12 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
      </div>

      {/* RIGHT SIDE — SLIDER SKELETON */}
      <div className="relative w-full animate-pulse">
        {/* slider container */}
        <div className="flex gap-4 py-5 max-md:py-5 overflow-hidden">

          {/* slider cards skelton */}
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="min-w-[18.12rem] md:min-w-[31.5%] lg:min-w-[48%] xl:min-w-[48%] max-md:min-w-[18.12rem] sm:min-w-[17.18rem] max-sm:min-w-[13.43rem] max-[480px]:!min-w-[24rem] h-72 bg-gray-400 rounded-md relative"
            >
              {/* Card title Skelton */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-42 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
            </div>
          ))}
        </div>

        {/* Next-Prev arrows skelton */}
        <div className="absolute top-[48%] -left-3 w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-sm"></div>
        <div className="absolute top-[48.5%] -right-2 w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-sm"></div>
      </div>

    </div>
  );
};

export default ContentBlock2Skeleton;
