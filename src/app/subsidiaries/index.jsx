'use client'
import React,{useEffect} from "react";
import { usePathname } from "next/navigation";
import CommonBanner from "@/components/common/Banner/index";
import SubsidiariesCard from "@/components/subsidiaries/card/index";
import BannerImg from "../../../public/img/subsidiaries/banner02.jpg";
import { subsidiariesData } from "@/data/siteData";
import { useLoader } from "@/components/context/LoaderContext";
import Loader from "@/components/loader";

const index = () => {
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
          <CommonBanner
            bannerImg={BannerImg}
            bannerTitle="Subsidiaries"
            isSubsidiariesViews={false}
          />
          <div className="my-[6.25rem] max-md:my-[3rem] grid grid-cols-4 lg:grid-cols-4 md:grid-cols-3 max-md:grid-cols-2 xl:px-25 md:px-10 max-md:px-14 max-sm:px-3 gap-5">
            <SubsidiariesCard data={subsidiariesData} page={"subsidiaries"} />
          </div>
        </div>
      )}
    </>
  );
};

export default index;
