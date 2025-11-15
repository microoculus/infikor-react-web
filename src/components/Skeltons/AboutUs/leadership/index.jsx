import React from 'react';

const LeaderShipBlockSkeleton = () => {
  return (
    <section className="grid grid-cols-2 place-items-start max-md:grid-cols-1 lg:px-[5.5rem] md:px-[3.5rem] max-md:px-[3.5rem] max-2xl:space-x-15 max-md:space-x-0 lg:py-[3.25rem] max-sm:px-3.5 max-lg:pt-[2rem] max-md:pt-0 max-lg:pb-[2.3rem] animate-pulse">
      <div className='col-span-1 max-md:pb-3 w-full'>
        {/* Small heading skeleton */}
        <div className="mb-2.5 h-7 max-md:h-4.5 w-32 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
        
        {/* Main heading skeleton */}
        <div className="space-y-3 pt-1">
          <div className="h-10 max-md:h-7 w-3/4 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
        </div>
        
        {/* Paragraph skeleton */}
        <div className="pt-6 space-y-2">
          <div className="h-5 max-md:h-3 w-11/12 max-sm:w-11/12 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
          <div className="h-5 max-md:h-3 w-2/3 max-sm:w-11/12 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
          <div className="h-5 max-md:h-3 w-2/5 max-sm:w-11/12 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
        </div>
      </div>
      
      <div className="col-span-1 flex gap-6 max-md:py-3 w-full">
        {/* First leader card skeleton */}
        <div className="flex-1">
          <div className="w-full aspect-[1/1] bg-gray-300 dark:bg-gray-600 rounded-xl"></div>
          <div className="mt-5 h-6 max-md:h-4 w-3/4 mx-auto bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
          <div className="mt-2 h-4 max-md:h-3 w-2/4 mx-auto bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
        </div>
        
        {/* Second leader card skeleton */}
        <div className="flex-1">
          <div className="w-full aspect-[1/1] bg-gray-300 dark:bg-gray-600 rounded-xl"></div>
          <div className="mt-5 h-6 max-md:h-4 w-3/4 mx-auto bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
          <div className="mt-2 h-4 max-md:h-3 w-2/4 mx-auto bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
        </div>
      </div>
    </section>
  );
};

export default LeaderShipBlockSkeleton;