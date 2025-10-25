import React from "react";
import Image from "next/image";
import targetIcon from "../../../../public/img/aboutus/target-icon.svg";
import simplicityIcon from "../../../../public/img/aboutus/simplicity-icon.svg";
import integrityIcon from "../../../../public/img/aboutus/integrity-icon.svg";
import collaborationIcon from "../../../../public/img/aboutus/handshake-icon.svg";
import growthIcon from "../../../../public/img/aboutus/growth-icon.svg";

const VisionNMisssion = () => {
  const ourValues = [
    {
      title: "Strategic Focus",
      description:
        "We invest with intention, aligning every decision with long-term goals and sustainable growth trajectories across the pharmaceutical sector.",
      logo: targetIcon,
    },
    {
      title: "Operational Simplicity",
      description:
        "We believe that clarity drives performance. Our role is to streamline and support our companies so they can focus on delivering impact.",
      logo: simplicityIcon,
    },
    {
      title: "Integrity",
      description:
        "We uphold the highest standards of ethics, accountability, and transparency across all companies and markets we engage with.",
      logo: integrityIcon,
    },
    {
      title: "Collaboration",
      description:
        "We create synergy across our portfolio, fostering a culture of shared learning and unified direction.",
      logo: collaborationIcon,
    },
    {
      title: "Diversity & Growth",
      description:
        "We’re building a broad, balanced portfolio by consistently expanding to new regions, treatment areas, and technologies to meet the evolving needs of global healthcare",
      logo: growthIcon,
    },
  ];

  return (
    <section className="my-[3.25rem] w-full h-fit primary-bg-color">
      {/* Outermost Main Grid Starts */}
      <div className="grid grid-cols-2 max-md:grid-cols-1 lg:px-25 sm:px-14 max-sm:px-3 py-[6.25rem] max-md:py-[3rem] text-white xl:space-x-20 md:space-x-12">
        {/* Grid left Starts */}
        <div>
          <h2 className="headings-font-size secondary-font font-medium mb-[3rem]">
            Vision for Tomorrow, Mission for Today
          </h2>
          <h4 className="text-xl mb-[0.625rem] font-medium">Our Mission</h4>
          <p className="mb-[1rem] opacity-75 text-lg max-md:text-[1rem] font-light">
            To strategically invest in and empower pharmaceutical and healthcare
            companies, fostering innovation, operational excellence, and global
            impact.
          </p>
          <h4 className="text-xl mb-[0.625rem] font-medium">Our Vision</h4>
          <p className="opacity-75 text-lg max-md:text-[1rem] font-light max-md:pb-8">
            To build a global portfolio of innovative pharmaceutical companies
            by focusing solely on investment, governance, and strategic growth
          </p>
        </div>
        {/* Grid left Ends */}
        {/* Grid Right Starts */}
        <div>
          <h4 className="text-xl md:mb-[0.5rem] mb-[0.7rem] font-medium">Our Values</h4>
          {/* Inner our Values Grid Starts */}
          <div className="grid grid-cols-2 space-x-9 max-lg:grid-cols-1">
            {/* Inner our Values Grid Columns Starts */}
            {ourValues?.map((data, index) => {
              return (
                <div className="col-span-1 md:py-5 py-2.5" key={index}>
                  <div className="flex items-start gap-3">
                    <Image src={data.logo} alt={`${data.title} icon`}></Image>
                    <div className="">
                      <h6 className="pb-1 font-medium">{data.title}</h6>
                      <p className="text-sm font-light opacity-80 leading-6.5">
                        {data.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
            {/* Inner our Values Grid Columns Ends */}
          </div>
          {/* Inner our Values Grid Ends */}
        </div>
        {/* Grid Right Ends */}
      </div>
      {/* Outermost Main Grid Ends */}
    </section>
  );
};

export default VisionNMisssion;
