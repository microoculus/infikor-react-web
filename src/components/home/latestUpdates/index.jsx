import React, { Suspense } from "react";
import BlogCard from "@/components/blogs/card";
import { blogContent } from "@/data/siteData";
import BlogCardSkelton from "@/components/Skeltons/blogs/card";

const LatestUpdateBlock = () => {
  return (
    <div className="my-[6.25rem] max-md:my-[3rem] xl:px-25 md:px-10 max-md:px-14 max-sm:px-3 ">
      <h1 className="text-[2rem] primary-text-color font-medium secondary-font mb-10">
        Latest Updates
      </h1>
      <div className="grid md:grid-cols-3 max-md:grid-cols-2 gap-5">
        <Suspense fallback={<BlogCardSkelton count={3} />}>
          <BlogCard blogs={blogContent.slice(0, 3)} />
        </Suspense>
        {/* <BlogCardSkelton count={3}/> */}
      </div>
    </div>
  );
};

export default LatestUpdateBlock;
