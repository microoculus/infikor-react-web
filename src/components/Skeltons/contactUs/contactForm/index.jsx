import React from "react";

const ContactFormSkelton = () => {
  return (
    /* Contact Form Skeleton */
    <div className="space-y-4 mt-7">
      {/* Name field */}
      <div className="space-y-2">
        <div className="h-4 w-20 skelton-bg-color rounded"></div>
        <div className="h-12 w-full skelton-bg-color rounded-lg"></div>
      </div>

      {/* Email field */}
      <div className="space-y-2">
        <div className="h-4 w-16 skelton-bg-color rounded"></div>
        <div className="h-12 w-full skelton-bg-color rounded-lg"></div>
      </div>

      {/* Phone field */}
      <div className="space-y-2">
        <div className="h-4 w-20 skelton-bg-color rounded"></div>
        <div className="h-12 w-full skelton-bg-color rounded-lg"></div>
      </div>

      {/* Subject field */}
      <div className="space-y-2">
        <div className="h-4 w-24 skelton-bg-color rounded"></div>
        <div className="h-12 w-full skelton-bg-color rounded-lg"></div>
      </div>

      {/* Message field */}
      <div className="space-y-2">
        <div className="h-4 w-24 skelton-bg-color rounded"></div>
        <div className="h-32 w-full skelton-bg-color rounded-lg"></div>
      </div>

      {/* Submit button */}
      <div className="h-12 w-28 skelton-bg-color rounded-lg"></div>
    </div>
  );
};

export default ContactFormSkelton;
