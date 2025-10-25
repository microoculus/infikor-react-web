"use client";
import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import BlogViewPage from "@/components/blogs/blogView/index";
import { blogContent } from "@/data/siteData";
import { useLoader } from "@/components/context/LoaderContext";
import Loader from "@/components/loader";

const index = ({ param }) => {
  const viewData = blogContent.find((item) => item.id == Number(param.id));
  const { isLoading, showContent, triggerLoader } = useLoader();
  const pathname = usePathname() // Here it is used to achieve the loading effect while click on browser back/prev button
  
  useEffect(() => {
    triggerLoader();
  }, [pathname]);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className={`page-content ${showContent ? "show" : ""}`}>
          <BlogViewPage data={viewData} />
        </div>
      )}
    </>
  );
};

export default index;
