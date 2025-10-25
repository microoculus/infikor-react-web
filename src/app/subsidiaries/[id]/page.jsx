import SubsidiariesViewPage from "@/components/subsidiaries/subsidiariesView/index";
import React from "react";
import BannerImg from "../../../../public/img/subsidiaries/banner02.jpg";
import { subsidiariesData } from "@/data/siteData";
import CommonBanner from "@/components/common/Banner/index";

const page = async ({ params }) => {
  const param = await params;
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

export default page;
