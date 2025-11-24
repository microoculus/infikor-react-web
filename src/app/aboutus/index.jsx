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
import { Suspense } from "react";

const index = () => {
  return (
    <>
    <Suspense fallback={ <CommonBannerSkelton isSubsidiariesViewsPage={false}/>}>

      <CommonBanner bannerImg={BannerImg} bannerTitle="About Us" />
    </Suspense>
      {/* <CommonBannerSkelton isSubsidiariesViewsPage={false}/> */}
      <Suspense fallback={<ContentWithImageBlockSkelton page={'about'}/>}>
      <ContentWithImageBlock data={WhoWeAreContent} page={"about"} />
    </Suspense>
      {/* <ContentWithImageBlockSkelton page={'about'}/> */}
      <Suspense fallback={<VisionNMissionSkelton/>}>
      <VisionNMission />
    </Suspense>
      {/* <VisionNMissionSkelton/> */}
    <Suspense fallback={<LeaderShipBlockSkeleton/>}>
      <LeaderShipBlock />
    </Suspense>
      {/* <LeaderShipBlockSkeleton/> */}
    </>
  );
};

export default index;
