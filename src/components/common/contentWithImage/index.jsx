import React from "react";
import Image from "next/image";
<<<<<<< Updated upstream
import ReadMoreBtn from "@/components/home/Button/index";
=======
import ReadMoreBtn from "@/components/home/Button";
>>>>>>> Stashed changes

const ContentWithImageBlock = ({ data, page }) => {
  return (
    <section className={`grid grid-cols-2 place-items-center max-md:grid-cols-1 lg:px-[5.5rem] md:px-[3.5rem] max-md:px-[3.5rem] max-2xl:space-x-15 max-md:space-x-0 lg:py-[6.25rem] max-sm:px-3.5 max-lg:pt-[3.25rem] ${page=='home'?'max-md:pt-[3.25rem] max-sm:pt-[8.1rem]':'max-md:pt-[2.5rem]'} max-lg:pb-[2.3rem]`}>
      <div className={`${page=='about'? 'order-2':''}`}> {/* Change the order of grid cols according to page */}
        <h5 className="pb-2.5 text-xl font-medium">{data.heading}</h5>
        <h1 className="text-[2.625rem] leading-[1.2] primary-text-color secondary-font font-medium">
          {data.title}
        </h1>
        <p className="text-xl font-light opacity-70 leading-7.5 pt-6">
          {data.description}
        </p>

        {/* About Page Extra content Starts */}
        {page == "about" && (
          <p className="text-font-size font-light opacity-70 leading-7.5 pt-6">
            {data?.subDescription || ""}
          </p>
        )}
        {/* About Page Extra content Ends */}

        {/* Button showing only on Home Page */}
        {page == "home" && (
          /* Read More Button Component Start */
          <ReadMoreBtn />
          /* Read More Button Component End */
        )}
        {/* Button condition Ends */}
      </div>
      <div className={`${page=='about'? 'order-1 hidden md:flex pr-15':'flex justify-center'} max-md:py-3`}>
        <Image
          src={data.sideImg}
          alt="aboutImage"
          className="max-w-[95%] max-md:max-w-[100%] rounded-xl" // {/*w-[100%] max-md:w-[80%] max-sm:w-[90%] */}
        ></Image>
      </div>
    </section>
  );
};

export default ContentWithImageBlock;
