import BlogViewPage from "@/components/blogs/blogView/index";
import { blogContent } from "@/data/siteData";

const index = ({ param }) => {
  const viewData = blogContent.find((item) => item.id == Number(param.id));

  return (
    <>
      <BlogViewPage data={viewData} />
    </>
  );
};

export default index;
