import AboutSection from "@/components/home/aboutSection/index";
import Banner from "@/components/home/Banner/index";
import ContentBlock1 from "@/components/home/contentBlock1/index";
import ContentBlock2 from "@/components/home/contentBlock2/index";
import ContentBlock3 from "@/components/home/contentBlock3/index";
import HomeMap from "@/components/home/homeMap";
import LatestUpdateBlock from "@/components/home/latestUpdates";
import HomeSubsidiaryBlock from "@/components/home/subsidiaryBlock";
import ContentWithImageBlockSkelton from "@/components/Skeltons/common/ContentWithImage";
import SubsidiaryCompaniesSliderBlockSkelton from "@/components/Skeltons/common/subsidiaryCompaniesSliderBlock";
import HomeBannerSkeleton from "@/components/Skeltons/home/Banner";
import ContentBlock2Skeleton from "@/components/Skeltons/home/contentBlock2";
import ContentBlock3Skelton from "@/components/Skeltons/home/contentBlock3";
import MapSkelton from "@/components/Skeltons/home/Map";

const index = () => {
  return (
    <>
      <Banner />
      <HomeBannerSkeleton/>
      <AboutSection />
      <ContentWithImageBlockSkelton page={'home'} />
      <ContentBlock1 />
      <ContentBlock2 />
      <ContentBlock2Skeleton/>
      <ContentBlock3 />
      <ContentBlock3Skelton/>
      <HomeSubsidiaryBlock />
      <SubsidiaryCompaniesSliderBlockSkelton page="home"/>
      <HomeMap />
      <MapSkelton page={'home'}/>
      <LatestUpdateBlock />
    </>
  );
};

export default index;
