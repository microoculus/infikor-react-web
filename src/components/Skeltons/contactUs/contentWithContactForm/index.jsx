import React from 'react';
import ContactFormSkelton from '../contactForm';

const ContentWithContactFormSkeleton = () => {
  return (
    /* Grid Container starts */
    <section className="grid grid-cols-2 lg:place-items-start max-lg:grid-cols-1 lg:px-[5.5rem] md:px-[3.5rem] max-md:px-[3.5rem] max-2xl:space-x-15 max-md:space-x-0 lg:py-[3.25rem] max-sm:px-3.5 max-lg:pt-[2rem] max-md:pt-[3rem] max-lg:pb-[2.3rem]">
      {/* Left Grid cols Starts */}
      <div className="col-span-1 max-md:pb-3 w-full">
        {/* Small heading skeleton */}
        <div className="mb-3 h-7 w-50 bg-gray-300 dark:bg-gray-600 rounded animate-pulse"></div>
        
        {/* Main heading skeleton */}
        <div className="space-y-3 animate-pulse">
          <div className="h-10 w-9/11 bg-gray-300 dark:bg-gray-600 rounded"></div>
          <div className="h-10 w-9/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
          <div className="h-10 w-5/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
        
        </div>
        
        {/* Paragraph skeleton */}
        <div className="pt-6 space-y-2 animate-pulse">
          <div className="h-4 w-10/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
          <div className="h-4 w-8/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
          <div className="h-4 w-4/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>
        
        {/* Icons with contact Details Section Starts */}
        <div className="pt-6 animate-pulse">
          {/* Location Block Skeleton */}
          <div className="flex gap-4 py-3">
            <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-[50%] flex-shrink-0"></div>
            <div className="flex-1">
              <div className="h-5 w-32 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
              <div className="space-y-2">
                <div className="h-3 w-9/12 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
                <div className="h-3 w-5/12 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
              </div>
            </div>
          </div>
          
          {/* Phone Block Skeleton */}
          <div className="flex gap-4 py-3">
            <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-[50%] flex-shrink-0"></div>
            <div className="flex-1">
              <div className="h-5 w-32 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
              <div className="space-y-2">
                <div className="h-3 w-9/12 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
                <div className="h-3 w-5/12 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
              </div>
            </div>
          </div>
          
          {/* Mail Block Skeleton */}
          <div className="flex gap-4 py-3">
            <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-[50%] flex-shrink-0"></div>
            <div className="flex-1">
              <div className="h-5 w-32 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
              <div className="space-y-2">
                <div className="h-3 w-4/12 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
        {/* Icons with contact Details Section Ends */}
      </div>
      {/* Left Grid cols Ends */}

      {/* Right Grid cols Starts Contact Form Skeleton */}
      <div className="col-span-1 max-lg:py-3 lg:justify-self-end lg:w-100 max-lg:w-full animate-pulse">
        <div className="max-lg:mt-5 pb-2.5 h-7 w-48 bg-gray-300 dark:bg-gray-600 rounded"></div>
         <ContactFormSkelton/>
      </div>
      {/* Right Grid cols Ends Contact Form Skeleton */}
    </section>
    /* Grid Container Ends */
  );
};

export default ContentWithContactFormSkeleton;