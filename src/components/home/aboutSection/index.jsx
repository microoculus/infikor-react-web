import React from "react";
import Image from "next/image";
import ReadMoreBtn from "../Button";

const AboutSection = ({ sideImg }) => {
  return (
      <section className="grid grid-cols-2 place-items-center max-md:grid-cols-1 lg:px-[5.5rem] md:px-[3.5rem] max-md:px-[3.5rem] max-2xl:space-x-15 max-md:space-x-0 lg:py-[6.25rem] max-sm:px-3.5 max-lg:pt-[5rem] max-md:pt-[8.1rem] max-lg:pb-[2.3rem]">
        <div>
          <h5 className="pb-2.5 text-xl font-medium" >About INFIKOR</h5>
          <h1 className="text-[2.625rem] leading-[1.2] primary-text-color font-[--secondary-font] font-semibold">
            Your Strategic Partner in Health & Pharma Investments
          </h1>
          <p className="text-xl font-extralight leading-7.5 pt-6">
            INFIKOR Holdings, headquartered in Dubai and established in 2022, is
            Link visionary investment and strategic management group focused on
            advancing global healthcare. Founded after the successful
            establishment of several high-performing pharmaceutical companies,
            INFIKOR was created to bring them together under Link unified,
            strategic umbrella—ensuring they grow efficiently, collaboratively,
            and sustainably.
          </p>
          {/* Read More Button Component Start */}
            <ReadMoreBtn/>
          {/* Read More Button Component End */}

        </div>
        <div className="flex justify-center py-5 max-md:py-3">
          <Image
            src={sideImg}
            alt="aboutImage"
            className="max-w-[95%] max-md:max-w-[95%] max-sm:max-w-[100%]" // {/*w-[100%] max-md:w-[80%] max-sm:w-[90%] */}
          ></Image>
        </div>
      </section>
  );
};

export default AboutSection;
