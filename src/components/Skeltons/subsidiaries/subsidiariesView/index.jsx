import React from "react";

const SubsidiariesViewPageSkelton = () => {
  return (
    <>
      {/* View Skelton Starts */}
      <section className="grid grid-cols-3 max-md:grid-cols-1 lg:px-[5.5rem] md:px-[3.5rem] max-md:px-[3.5rem] xl:space-x-20 max-xl:space-x-15 max-md:space-x-0 lg:py-[6.25rem] max-sm:px-3 max-lg:pt-[5rem] max-md:pt-[2rem] max-lg:pb-[2.3rem]">
        {/* Left Content Section Skelton Start */}

        <div className="col-span-2 animate-pulse">
            {/* Small Heading skelton */}
            <div className="mb-2.5 h-6 w-1/2 bg-gray-300 dark:bg-gray-600 rounded"></div>
          
          {/* Heading skelton */}
          <div className="space-y-3">
            <div className="h-10 w-9/11 max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-10 w-9/12 max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-10 w-5/12 max-md:w-7/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
          {/* Description skelton */}
          <div className="pt-6 space-y-2">
            <div className="h-3 w-10/12 max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-3 w-8/12 max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-3 w-9/12 max-md:w-11/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-3 w-6/12 max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-3 w-8/12 max-md:w-10/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-3 w-5/12 max-md:w-7/12 bg-gray-300 dark:bg-gray-600 rounded"></div>

          </div>
        </div>
        {/* Left Content Section Skelton End */}

        {/* Right Contact Section Skelton Start */}

        <div className="col-span-1 max-md:pt-8 animate-pulse">
          <div className="h-5 w-50 bg-gray-300 dark:bg-gray-600 rounded"></div>
          {/* Address Skelton */}
          {/* Title */}
          <div className="mt-4 h-4 w-30 bg-gray-300 dark:bg-gray-600 rounded"></div>

          {/* Paragraph */}
          <div className="pt-3 space-y-2">
            <div className="h-2.5 w-11/12 max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-2.5 w-10/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-2.5 w-6/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>

          {/* Phone Skelton */}
          <div className="space-y-2.5">
          {/* Title */}
          <div className="mt-5.5 h-4 w-30 bg-gray-300 dark:bg-gray-600 rounded"></div>
          {/* Link */}
          <div className="h-2.5 w-5/12 bg-gray-300 dark:bg-gray-600 rounded"></div>

          </div>

          {/* Email Skelton */}
          <div className="space-y-2.5">
          {/* Title */}
          <div className="mt-5.5 h-4 w-30 bg-gray-300 dark:bg-gray-600 rounded"></div>
          {/* Link */}
          <div className="h-2.5 w-5/12 bg-gray-300 dark:bg-gray-600 rounded"></div>

          </div>
          {/* Web Skelton */}
          <div className="space-y-2.5">
          {/* Title */}
          <div className="mt-5.5 h-4 w-30 bg-gray-300 dark:bg-gray-600 rounded"></div>
          {/* Link */}
          <div className="h-2.5 w-5/12 bg-gray-300 dark:bg-gray-600 rounded"></div>

          </div>
        </div>
        {/* Right Contact Section Skelton End */}
      </section>
      {/* View Skelton Ends */}
    </>
  );
};

export default SubsidiariesViewPageSkelton;
