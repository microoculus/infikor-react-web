"use client";
import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import CommonBanner from "@/components/common/Banner";
import BannerImg from "../../../public/img/contactus/banner04.jpg";
import ContentWithContactForm from "@/components/contactUs/contentWithContactForm";
import ContactMap from "@/components/contactUs/contactMap";
import RegionalOfficeConatctBlock from "@/components/contactUs/regionalOfficeConatct";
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
          <CommonBanner bannerImg={BannerImg} bannerTitle="Contact Us" />
          <ContentWithContactForm />
          <RegionalOfficeConatctBlock />
          <ContactMap />
        </div>
      )}
    </>
  );
};

export default index;
