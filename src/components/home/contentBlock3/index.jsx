import React from "react";
import Image from "next/image";
import sideImg from "../../../../public/img/home/img-4.jpg";

const ContentBlock3 = () => {
  const contentData = [
    {
      heading: "Healthcare-Exclusive Focus",
      description: "Deep domain expertise across pharma, medtech, and biotech.",
    },
    {
      heading: "Collaborative Partnerships",
      description: "We co-create value with founders, not just fund them.",
    },
    {
      heading: "Global Connections",
      description: "Access to world-class networks, advisors, and markets.",
    },
    {
      heading: "Growth-Driven Capital",
      description: "Smart money for scaling life-changing innovations.",
    },
  ];

  return (
    <div className="primary-bg-color w-full h-fit my-5">
      <div className="grid grid-cols-2 max-md:grid-cols-1 place-items-center">
        {/* Image Side start */}
        <div className="max-md:hidden w-full h-full">
          <Image
            src={sideImg}
            alt="infikorImg"
            className="min-h-[100%] object-cover bg-center"
          ></Image>
        </div>
        {/* Image Side End */}

        {/* Content Side End */}

        <div className="text-white lg:pl-15 md:px-15 max-sm:px-3 py-[6.25rem]">
          <h5 className="font-medium text-xl pb-2">Why INFIKOR</h5>
          <h2 className="headings-font-size font-[--secondary-font] font-semibold">What Sets INFIKOR Apart</h2>
          <h6 className="text-xl font-light opacity-80 pt-3 mb-12">We co-create value with founders, not just fund them.</h6>
          <ul>
            {contentData?.map((data, index) => (
              <li key={index}>
                <div>
                  <h5 className="text-xl font-medium">{data.heading}</h5>
                  <p className="text-font-size pb-5 opacity-80 font-light">{data.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Content Side End */}
      </div>
    </div>
  );
};

export default ContentBlock3;
