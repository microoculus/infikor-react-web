import React from "react";
import Image from "next/image";
import Link from "next/link";
import CommonBanner from "@/components/common/Banner/index";

const BlogViewPage = ({ data }) => {
  return (
    <>
      {/* Banner Starts */}
      <CommonBanner
        bannerImg={data?.image}
        bannerTitle="Blog & News"
        isSubsidiariesViewsPage={false}
      />
      {/* Banner Ends */}
      {/* Blog View Content Starts */}
      <div className="py-[6.25rem] max-md:py-[3rem] lg:px-23 sm:px-10 max-sm:px-4">
        <h1 className="headings-font-size secondary-font font-medium primary-text-color">
          {data.title}
        </h1>
        <Image
          src={data.image}
          alt={data.image.src.split("/").at(-1).split(".")[0] || "blogImg"}
          className="rounded-lg xl:w-[62%] object-cover my-12 md:w-[80%] max-md:w-[100%]"
        ></Image>
        <p className="text-font-size opacity-65 md:!leading-9 max-sm:!leading-6.5">
          {data.description}
        </p>
        {/* Blog View Content more Details Link Starts */}
        {data?.source ? (
          <>
            <p className="text-font-size opacity-65 pt-4">
              For more details follow the link
            </p>
            <p className="text-font-size pt-5">
              <span className="opacity-65">Source:</span>
              <Link
                href={data.source.link}
                target="_blank"
                className="primary-text-color pl-2 !hover:text-[--hover-color] transition-colors duration-500"
              >
                {data.source.name}
              </Link>
            </p>
          </>
        ) : null}
        {/* Blog View Content more Details Link Ends */}
      </div>
      {/* Blog View Content Ends */}
    </>
  );
};

export default BlogViewPage;
