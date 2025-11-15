import SubsidiariesViewPage from "@/components/subsidiaries/subsidiariesView/index";
import BannerImg from "../../../../public/img/subsidiaries/banner02.jpg";
import { subsidiariesData } from "@/data/siteData";
import CommonBanner from "@/components/common/Banner/index";
import CommonBannerSkelton from "@/components/Skeltons/common/Banner";
import SubsidiariesViewPageSkelton from "@/components/Skeltons/subsidiaries/subsidiariesView";

const index = ({ param }) => {
  return (
    <>
      {/* Banner Starts */}
      {/* <CommonBanner
        bannerImg={BannerImg}
        isSubsidiariesViewsPage={true}
        companylogo={subsidiariesData.find(
          (item) => item.id == Number(param.id)
        )}
      /> */}
      <CommonBannerSkelton isSubsidiariesViewsPage={true}/>
      {/* Banner Ends */}
      {/* <SubsidiariesViewPage
        data={subsidiariesData.find((item) => item.id == Number(param.id))}
      /> */}
      <SubsidiariesViewPageSkelton/>
    </>
  );
};

export default index;
