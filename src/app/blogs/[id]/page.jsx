import React from "react";
import BlogViewPage from "@/components/blogs/blogView/index";
import { blogContent } from "@/data/siteData";

const page = async ({ params }) => {
  const param = await params;
  const viewData = blogContent.find((item)=>item.id == Number(param.id))
  return (
    <>
      <BlogViewPage data={viewData}/>
    </>
  );
};

export default page;
