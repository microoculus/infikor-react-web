"use client";
import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import SubsidiariesViewPage from "@/components/subsidiaries/subsidiariesView/index";
import BannerImg from "../../../../public/img/subsidiaries/banner02.jpg";
import { subsidiariesData } from "@/data/siteData";
import CommonBanner from "@/components/common/Banner/index";
import { useLoader } from "@/components/context/LoaderContext";
import Loader from "@/components/loader";

const index = ({ param }) => {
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
        </div>
      )}
    </>
  );
};

export default index;
