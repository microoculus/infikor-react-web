import React from "react";
import Image from "next/image";
import locationIcon from "../../../../public/img/contactus/address-icon.svg";
import phoneIcon from "../../../../public/img/contactus/phone-icon.svg";
import mailIcon from "../../../../public/img/contactus/mail-icon.svg";
import Link from "next/link";
import ContactForm from "../contactForm";

const ContentWithContactForm = () => {
  return (
    /* Grid Conatiner starts */
    <section className="grid grid-cols-2 lg:place-items-start max-lg:grid-cols-1 lg:px-[5.5rem] md:px-[3.5rem] max-md:px-[3.5rem] max-2xl:space-x-15 max-md:space-x-0 lg:py-[3.25rem] max-sm:px-3.5 max-lg:pt-[2rem] max-md:pt-[3rem] max-lg:pb-[2.3rem]">
      {/* Left Grid cols Starts */}
      <div className="col-span-1 max-md:pb-3">
        <h5 className="pb-2.5 text-xl font-medium">Our Focus Areas</h5>
        <h1 className="text-[2.625rem] leading-[1.2] primary-text-color secondary-font font-medium">
          We’re here to connect, collaborate, and create impact.
        </h1>
        <p className="text-xl font-light opacity-70 leading-7.5 pt-6">
          Whether you’re a partner, healthcare innovator, or industry
          representative, our teams are ready to hear from you.
        </p>
        {/* Icons with conatct Details Section Starts */}
        <div className="pt-6">
          {/* Location Block */}
          <div className="flex gap-4 py-3">
            <Image
              src={locationIcon}
              alt={locationIcon?.src.split("/").at(-1).split(".")[0]}
            ></Image>
            <div>
              <h5 className="font-medium mb-2">Head Office</h5>
              <p className=" text-font-size !leading-5 opacity-70">
                Business Center 1, M Floor, The Meydan Hotel, Nad Al Sheba,
                Dubai, UAE
              </p>
            </div>
          </div>
          {/* Phone Block */}

          <div className="flex gap-4 py-3">
            <Image
              src={phoneIcon}
              alt={phoneIcon?.src.split("/").at(-1).split(".")[0]}
            ></Image>
            <div>
              <h5 className="font-medium mb-2">Phone</h5>
              <p className=" text-font-size opacity-70">+971 48760540</p>
            </div>
          </div>
          {/* mail Block */}

          <div className="flex gap-4 py-3">
            <Image
              src={mailIcon}
              alt={mailIcon?.src.split("/").at(-1).split(".")[0]}
            ></Image>
            <div>
              <h5 className="font-medium mb-2">Email</h5>
              <Link
                href={"mailto:info@infikor.com"}
                className="primary-text-color text-font-size "
              >
                info@infikor.com
              </Link>
            </div>
          </div>
        </div>
        {/* Icons with conatct Details Section Ends */}
      </div>
      {/* Left Grid cols Starts */}

      {/* Right Grid cols Starts Contact Form */}
      <div className="col-span-1 max-lg:py-3 lg:justify-self-end">
        <h5 className="pb-2.5 text-xl font-medium">Leave Us a Message</h5>
          <ContactForm/>  
      </div>
      {/* Right Grid cols Ends Contact Form */}
    </section>
    /* Grid Conatiner Ends */
  );
};

export default ContentWithContactForm;
