import BlogViewPage from "@/components/blogs/blogView/index";
import BlogViewPageSkelton from "@/components/Skeltons/blogs/blogView";
import { blogContent } from "@/data/siteData";
import { Suspense } from "react";

const index = ({ param }) => {
  const viewData = blogContent.find((item) => item.id == Number(param.id));

  return (
    <>
    <Suspense fallback={<BlogViewPageSkelton/>}>
      <BlogViewPage data={viewData} />
    </Suspense>
      {/* <BlogViewPageSkelton/> */}
    </>
  );
};

export default index;
