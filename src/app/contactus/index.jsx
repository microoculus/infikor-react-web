import CommonBanner from "@/components/common/Banner";
import BannerImg from "../../../public/img/contactus/banner04.jpg";
import ContentWithContactForm from "@/components/contactUs/contentWithContactForm";
import ContactMap from "@/components/contactUs/contactMap";
import RegionalOfficeConatctBlock from "@/components/contactUs/regionalOfficeConatct";
import ContentWithContactFormSkeleton from "@/components/Skeltons/contactUs/contentWithContactForm";
import SubsidiaryCompaniesSliderBlockSkelton from "@/components/Skeltons/common/subsidiaryCompaniesSliderBlock";
import CommonBannerSkelton from "@/components/Skeltons/common/Banner";
import MapSkelton from "@/components/Skeltons/home/Map";

const index = () => {
  return (
    <>
      <CommonBanner bannerImg={BannerImg} bannerTitle="Contact Us" />
      <CommonBannerSkelton isSubsidiariesViewsPage={false}/>
      <ContentWithContactForm />
      <ContentWithContactFormSkeleton/>
      <RegionalOfficeConatctBlock />
      <SubsidiaryCompaniesSliderBlockSkelton page="contact" isContactPage={true}/>
      <ContactMap />
      <MapSkelton page={'contact'}/>
    </>
  );
};

export default index;
