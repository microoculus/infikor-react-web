import React from "react";
import Link from "next/link";

const SubsidiariesViewPage = ({ data }) => {
  return (
    <>
      {/* View Starts */}
      <section className="grid grid-cols-3 max-md:grid-cols-1 lg:px-[5.5rem] md:px-[3.5rem] max-md:px-[3.5rem] xl:space-x-20 max-xl:space-x-15 max-md:space-x-0 lg:py-[6.25rem] max-sm:px-3 max-lg:pt-[5rem] max-md:pt-[2rem] max-lg:pb-[2.3rem]">
        
        {/* Left Content Section Start */}

        <div className="col-span-2">
          {/* Showing the Founded and HeadQuarters Details only when the **data** Contains it */}
          {data.founded && data.location && (
            <h5 className="pb-2.5 text-xl font-medium">
              Founded: {data.founded} | Headquarters: {data.location}
            </h5>
          )}
          {/* Condition Ends */}
          <h1 className="text-[2.625rem] leading-[1.2] headings-font-size primary-text-color secondary-font font-medium">
            Core Areas: {data.title}
          </h1>
          <p className="text-lg max-md:text-[1rem] leading-8.5 max-sm:!leading-6 pt-6 opacity-70">
            {data.description}
          </p>
        </div>
        {/* Left Content Section End */}

        {/* Right Contact Section Start */}

        <div className="col-span-1 max-md:pt-8">
          <h5 className="pb-2.5 text-xl font-medium">Contact Details</h5>
          <h6 className="text-lg max-md:text-[1rem] font-medium">Address</h6>
          <p className="text-lg max-md:text-[1rem] pb-4 opacity-65 max-sm:!leading-5 max-sm:pt-1.5">
            {data.contactDetails.address}
          </p>
          <h6 className="text-lg max-md:text-[1rem] font-medium">Phone</h6>
          <Link
            href={`tel:${data.contactDetails.phone_num1}`}
            className="primary-text-color text-lg max-md:text-[1rem] py-5 max-sm:!leading-7"
          >
            {data.contactDetails.phone_num1}
          </Link>
          <h6 className="pt-4 text-lg max-md:text-[1rem] font-medium">Email</h6>
          <Link
            href={`mailto:${data.contactDetails.email}`}
            className="primary-text-color text-lg max-md:text-[1rem] py-5 max-sm:!leading-7"
          >
            {data.contactDetails.email}
          </Link>
          <h6 className="pt-4 text-lg max-md:text-[1rem] font-medium">Web</h6>
          <Link
            href={`${data.contactDetails.web}`}
            className="primary-text-color text-lg max-md:text-[1rem] max-sm:!leading-7"
            target="_blank"
          >
            {data.contactDetails.web}
          </Link>
        </div>
        {/* Right Contact Section End */}
      </section>
      {/* View Ends */}
    </>
  );
};

export default SubsidiariesViewPage;
