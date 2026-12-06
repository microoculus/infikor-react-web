import React from "react";
import SubsidiariesSlider from "@/components/common/subsidiariesSlider";

const RegionalOfficeConatctBlock = () => {
  return (
    <section className="my-[3.25rem] max-lg:my-0 max-md:mb-[3rem] px-25 max-lg:px-15 max-sm:px-4">
      <div>
        <h5 className="pb-2.5 text-xl font-medium">Regional Office Contact</h5>
        <h1 className="text-[2.625rem] leading-[1.2] headings-font-size primary-text-color secondary-font font-medium">
          Our Subsidiary Companies
        </h1>
      </div>
      <div className="mt-12">
        <SubsidiariesSlider page='contact'/>
      </div>
    </section>
  );
};

export default RegionalOfficeConatctBlock;
