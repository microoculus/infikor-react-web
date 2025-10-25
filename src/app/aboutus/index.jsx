"use client";
import React,{useEffect} from "react";
import { usePathname } from "next/navigation";
import LeaderShipBlock from "@/components/AboutUs/leadership/index";
import VisionNMisssion from "@/components/AboutUs/visionMission/index";
import CommonBanner from "@/components/common/Banner/index";
import BannerImg from "../../../public/img/aboutus/banner01.jpg";
import { WhoWeAreContent } from "@/data/siteData";
import ContentWithImageBlock from "@/components/common/contentWithImage";
import { useLoader } from "@/components/context/LoaderContext";
import Loader from "@/components/loader";

const index = () => {
  const { isLoading, showContent ,triggerLoader} = useLoader();
  const pathname = usePathname() // Here it is used to achieve the loading effect while click on browser back/prev button
  
  useEffect(()=>{
    triggerLoader()
  },[pathname])

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className={`page-content ${showContent ? "show" : ""}`}>
          <CommonBanner bannerImg={BannerImg} bannerTitle="About Us" />
          <ContentWithImageBlock data={WhoWeAreContent} page={"about"} />
          <VisionNMisssion />
          <LeaderShipBlock />
        </div>
      )}
    </>
  );
};

export default index;
