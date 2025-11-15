import BlogViewPage from "@/components/blogs/blogView/index";
import BlogViewPageSkelton from "@/components/Skeltons/blogs/blogView";
import { blogContent } from "@/data/siteData";

const index = ({ param }) => {
  const viewData = blogContent.find((item) => item.id == Number(param.id));

  return (
    <>
      {/* <BlogViewPage data={viewData} /> */}
      <BlogViewPageSkelton/>
    </>
  );
};

export default index;
