import LeaderShipBlock from "@/components/AboutUs/leadership/index";
import VisionNMission from "@/components/AboutUs/visionMission/index";
import CommonBanner from "@/components/common/Banner/index";
import BannerImg from "../../../public/img/aboutus/banner01.jpg";
import { WhoWeAreContent } from "@/data/siteData";
import ContentWithImageBlock from "@/components/common/contentWithImage";
import CommonBannerSkelton from "@/components/Skeltons/common/Banner";
import ContentWithImageBlockSkelton from "@/components/Skeltons/common/ContentWithImage";
import VisionNMissionSkelton from "@/components/Skeltons/AboutUs/visionMission";
import LeaderShipBlockSkeleton from "@/components/Skeltons/AboutUs/leadership";

const index = () => {
  return (
    <>
      {/* <CommonBanner bannerImg={BannerImg} bannerTitle="About Us" /> */}
      <CommonBannerSkelton isSubsidiariesViewsPage={false}/>
      {/* <ContentWithImageBlock data={WhoWeAreContent} page={"about"} /> */}
      <ContentWithImageBlockSkelton page={'about'}/>
      {/* <VisionNMission /> */}
      <VisionNMissionSkelton/>
      {/* <LeaderShipBlock /> */}
      <LeaderShipBlockSkeleton/>
    </>
  );
};

export default index;
