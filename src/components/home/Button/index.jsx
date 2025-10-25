import React from "react";
import Link from "next/link";

const ReadMoreBtn = () => {
  return (
    <div className="my-10 max-md:mb-10">
      <Link href={'/aboutus'} className="primary-bg-color py-[14px] px-[20px] max-md:mb-[0.8rem] text-white font-medium border-0 !rounded-md hover:!bg-[#313272] transition-colors duration-400 ease-in-out">
      Read more
    </Link>
    </div>
  );
};

export default ReadMoreBtn;
