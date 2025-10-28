import SubsidiariesViewPage from "@/components/subsidiaries/subsidiariesView/index";
import BannerImg from "../../../../public/img/subsidiaries/banner02.jpg";
import { subsidiariesData } from "@/data/siteData";
import CommonBanner from "@/components/common/Banner/index";

const index = ({ param }) => {
  return (
    <>
      {/* Banner Starts */}
      <CommonBanner
        bannerImg={BannerImg}
        isSubsidiariesViewsPage={true}
        companylogo={subsidiariesData.find(
          (item) => item.id == Number(param.id)
        )}
      />
      {/* Banner Ends */}
      <SubsidiariesViewPage
        data={subsidiariesData.find((item) => item.id == Number(param.id))}
      />
    </>
  );
};

export default index;
