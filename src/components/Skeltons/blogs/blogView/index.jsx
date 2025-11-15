import React from "react";
import CommonBannerSkelton from "../../common/Banner";

const BlogViewPageSkelton = () => {
  return (
    <>
      {/* Banner skelton Starts */}
      <CommonBannerSkelton isSubsidiariesViewsPage={false} />
      {/* Banner skelton Ends */}
      {/* Blog View Content skelton Starts */}
      <div className="py-[6.25rem] max-md:py-[3rem] lg:px-23 sm:px-10 max-sm:px-4 animate-pulse">
        {/* Heading skelton */}
          <div className="space-y-3 mb-10">
            <div className="h-10 w-11/12 max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-10 w-7/12 max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-10 w-5/12 md:hidden max-md:w-7/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
         
         {/* Image Skelton */}

          <div className="my-6 rounded-lg bg-gray-300 dark:bg-gray-600 flex justify-center items-center xl:w-[65%] h-90 py-12 md:w-[80%] max-md:w-[100%] max-md:h-75 max-sm:h-65">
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
        {/* <Image
          src={data.image}
          alt={data.image.src.split("/").at(-1).split(".")[0] || "blogImg"}
          className="xl:w-[62%] object-cover py-12 md:w-[80%] max-md:w-[100%]"
        ></Image> */}

         {/* Description Skelton */}

        <div className="pt-6 space-y-4 mb-5">
            <div className="h-2.5 w-full max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-2.5 w-11/12 max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-2.5 w-full max-md:w-11/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-2.5 w-11/12 max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-2.5 w-9/12 max-md:w-10/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-2.5 w-10/12 max-md:w-8/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-2.5 w-11/12 max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-2.5 w-7/12 max-md:w-9/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-2.5 w-11/12 max-md:w-10/12 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-2.5 w-4/12 max-md:w-9/12 bg-gray-300 dark:bg-gray-600 rounded"></div>

          </div>
        {/* Blog View Content more Details Link Skelton Starts */}
        
          <div className="space-y-5 pt-3">
            <div className="h-3.5 w-3/12 max-md:w-7/12 bg-gray-300 dark:bg-gray-600 rounded"></div>

            <div className="h-2.5 w-7/12 max-md:w-full bg-gray-300 dark:bg-gray-600 rounded"></div>

          </div>
        
        {/* Blog View Content more Details Link Skelton Ends */}
      </div>
      {/* Blog View Content Skelton Ends */}
    </>
  );
};

export default BlogViewPageSkelton;
