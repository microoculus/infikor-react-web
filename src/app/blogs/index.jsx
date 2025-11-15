import BannerImg from "../../../public/img/blogs/banner03.jpg";
import CommonBanner from "@/components/common/Banner/index";
import BlogCard from "@/components/blogs/card/index";
import { blogContent } from "@/data/siteData";
import CommonBannerSkelton from "@/components/Skeltons/common/Banner";
import BlogCardSkelton from "@/components/Skeltons/blogs/card";

const index = () => {
  return (
    <>
      {/* <CommonBanner
        bannerImg={BannerImg}
        bannerTitle="Blog & News"
        isSubsidiariesViews={false}
      /> */}
      <CommonBannerSkelton isSubsidiariesViews={false}/>
      <div className="my-[6.25rem] max-md:my-[3rem] grid md:grid-cols-3 max-md:grid-cols-2 xl:px-25 md:px-10 max-md:px-14 max-sm:px-3 gap-5">
        {/* <BlogCard blogs={blogContent} /> */}
        <BlogCardSkelton count={4}/>
      </div>
    </>
  );
};

export default index;
