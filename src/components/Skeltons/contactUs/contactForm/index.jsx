import React from "react";

const ContactFormSkelton = () => {
  return (
    /* Contact Form Skeleton */
    <div className="space-y-4 mt-7">
      {/* Name field */}
      <div className="space-y-2">
        <div className="h-4 w-20 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="h-12 w-full bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
      </div>

      {/* Email field */}
      <div className="space-y-2">
        <div className="h-4 w-16 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="h-12 w-full bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
      </div>

      {/* Phone field */}
      <div className="space-y-2">
        <div className="h-4 w-20 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="h-12 w-full bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
      </div>

      {/* Subject field */}
      <div className="space-y-2">
        <div className="h-4 w-24 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="h-12 w-full bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
      </div>

      {/* Message field */}
      <div className="space-y-2">
        <div className="h-4 w-24 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="h-32 w-full bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
      </div>

      {/* Submit button */}
      <div className="h-12 w-28 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
    </div>
  );
};

export default ContactFormSkelton;
