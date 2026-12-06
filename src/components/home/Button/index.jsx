import React from "react";
import Link from "next/link";

const ReadMoreBtn = () => {
  return (
    <div className="my-10 max-md:mb-10">
      <Link href={'/aboutus'} className="primary-bg-color py-[14px] px-[20px] max-md:mb-[0.8rem] text-white font-medium border-0 !rounded-md hover:!bg-[#313272] transition-colors duration-400 ease-in-out inline-flex items-center gap-2 whitespace-nowrap">
        <span>Read more</span>
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </Link>
    </div>
  );
};

export default ReadMoreBtn;
