import CommonBanner from "@/components/common/Banner/index";
import SubsidiariesCard from "@/components/subsidiaries/card/index";
import BannerImg from "../../../public/img/subsidiaries/banner02.jpg";
import { subsidiariesData } from "@/data/siteData";
import CommonBannerSkelton from "@/components/Skeltons/common/Banner";
import SubsidiariesCardSkelton from "@/components/Skeltons/subsidiaries/card";

const index = () => {
  return (
    <>
      {/* <CommonBanner
        bannerImg={BannerImg}
        bannerTitle="Subsidiaries"
        isSubsidiariesViews={false}
      /> */}
      <CommonBannerSkelton isSubsidiariesViews={false}/>
      <div className="my-[6.25rem] max-md:my-[3rem] grid grid-cols-4 lg:grid-cols-4 md:grid-cols-3 max-md:grid-cols-2 xl:px-25 md:px-10 max-md:px-14 max-sm:px-3 gap-5">
        {/* <SubsidiariesCard data={subsidiariesData} page={"subsidiaries"} /> */}
        <SubsidiariesCardSkelton count={8} page={"subsidiaries"} />
      </div>
    </>
  );
};

export default index;
