import React from "react";

const VisionNMissionSkelton = ({ count = 5 }) => {
  return (
    <section className="my-[3.25rem] w-full h-fit primary-bg-color">
      {/* Outermost Main Grid Starts */}
      <div className="grid grid-cols-2 max-md:grid-cols-1 lg:px-25 sm:px-14 max-sm:px-3 py-[6.25rem] max-md:py-[3rem] text-white xl:space-x-20 md:space-x-12">
        {/* Grid left Skelton Starts */}
        <div className="animate-pulse">
          <div className="mb-2.5 h-10 w-11/12 bg-gray-300 rounded-lg"></div>
          <div className="mb-10 h-10 w-1/2 bg-gray-300 rounded-lg"></div>
          {/* Mission skelton  */}
          <div className="mb-2.5 h-6 w-1/3 bg-gray-300 rounded-lg"></div>

          {/* Mission description skelton  */}
          <div className="space-y-3">
            <div className="h-3.5 w-11/12 bg-gray-300 rounded-lg"></div>
            <div className="h-3.5 w-10/12 bg-gray-300 rounded-lg"></div>
            <div className="mb-10 h-3.5 w-7/12 bg-gray-300 rounded-lg"></div>
          </div>

          {/* Vision skelton  */}
          <div className="mb-2.5 h-6 w-1/3 bg-gray-300 rounded-lg"></div>

          {/* Vision deescription skelton  */}
          <div className="space-y-3">
            <div className="h-3 w-11/12 bg-gray-300 rounded-lg"></div>
            <div className="h-3 w-10/12 bg-gray-300 rounded-lg"></div>
            <div className="h-3 w-7/12 bg-gray-300 rounded-lg"></div>
          </div>
        </div>
        {/* Grid left Ends */}
        {/* Grid Right Starts */}
        <div className="max-md:mt-12">
          <div className="mb-[0.7rem] md:mb-[0.5rem] h-7 w-32 bg-gray-300 rounded-lg animate-pulse"></div>
          {/* Inner our Values Grid Skelton Starts */}
          <div className="grid grid-cols-2 space-x-9 max-lg:grid-cols-1">
            {/* Inner our Values Grid Columns Skelton Starts */}
            {Array.from({ length: count }).map((data, index) => {
              return (
                <div
                  className="col-span-1 md:py-5 py-2.5 animate-pulse"
                  key={index}
                >
                  <div className="flex items-start gap-3">
                    {/* Icon skeleton */}
                    <div className="w-9 h-9 bg-gray-300 rounded-[50%] flex-shrink-0"></div>

                    <div className="flex-1">
                      {/* Title skeleton */}
                      <div className="h-5 w-3/4 bg-gray-300 rounded mb-3.5"></div>

                      {/* Description skeleton */}
                      <div className="space-y-2.5">
                        <div className="h-2.5 w-full bg-gray-300  rounded"></div>
                        <div className="h-2.5 w-full bg-gray-300  rounded"></div>
                        <div className="h-2.5 w-4/5 bg-gray-300  rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {/* Inner our Values Grid Columns skelton Ends */}
          </div>
          {/* Inner our Values Grid skelton Ends */}
        </div>
        {/* Grid Right skelton Ends */}
      </div>
      {/* Outermost Main Grid skelton Ends */}
    </section>
  );
};

export default VisionNMissionSkelton;
