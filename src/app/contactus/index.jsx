import CommonBanner from "@/components/common/Banner";
import BannerImg from "../../../public/img/contactus/banner04.jpg";
import ContentWithContactForm from "@/components/contactUs/contentWithContactForm";
import ContactMap from "@/components/contactUs/contactMap";
import RegionalOfficeConatctBlock from "@/components/contactUs/regionalOfficeConatct";
import ContentWithContactFormSkeleton from "@/components/Skeltons/contactUs/contentWithContactForm";
import SubsidiaryCompaniesSliderBlockSkelton from "@/components/Skeltons/common/subsidiaryCompaniesSliderBlock";
import CommonBannerSkelton from "@/components/Skeltons/common/Banner";
import MapSkelton from "@/components/Skeltons/home/Map";
import { Suspense } from "react";


const index = () => {
  return (
    <>
    <Suspense fallback={<CommonBannerSkelton isSubsidiariesViewsPage={false}/>}>
      <CommonBanner bannerImg={BannerImg} bannerTitle="Contact Us" />
    </Suspense>
      {/* <CommonBannerSkelton isSubsidiariesViewsPage={false}/> */}
      <Suspense fallback={<ContentWithContactFormSkeleton/>}>
        <ContentWithContactForm />
      </Suspense>
      {/* <ContentWithContactFormSkeleton/> */}
      <Suspense fallback={<SubsidiaryCompaniesSliderBlockSkelton page="contact" isContactPage={true}/>}>
        <RegionalOfficeConatctBlock />
      </Suspense>
      {/* <SubsidiaryCompaniesSliderBlockSkelton page="contact" isContactPage={true}/> */}
      <Suspense fallback={<MapSkelton page={'contact'}/>}>
        <ContactMap />
      </Suspense>
      {/* <MapSkelton page={'contact'}/> */}
    </>
  );
};

export default index;
