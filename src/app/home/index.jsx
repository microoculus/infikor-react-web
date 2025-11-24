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
import { Suspense } from "react";

const index = () => {
  return (
    <>
      <Suspense fallback={<HomeBannerSkeleton />}>
        <Banner />
      </Suspense>
      {/* <HomeBannerSkeleton/> */}
      <Suspense fallback={<ContentWithImageBlockSkelton page={"home"} />}>
        <AboutSection />
      </Suspense>
      {/* <ContentWithImageBlockSkelton page={'home'} /> */}
      {/* <Suspense fallback={<ContentWithImageBlockSkelton page={"home"} />}>
        <AboutSection />
      </Suspense> */}
      <ContentBlock1 />
      <Suspense fallback={<ContentBlock2Skeleton />}>
        <ContentBlock2 />
      </Suspense>
      {/* <ContentBlock2Skeleton/> */}
      <Suspense fallback={<ContentBlock3Skelton />}>
        <ContentBlock3 />
      </Suspense>
      {/* <ContentBlock3Skelton/> */}
      <Suspense
        fallback={<SubsidiaryCompaniesSliderBlockSkelton page="home" />}
      >
        <HomeSubsidiaryBlock />
      </Suspense>
      {/* <SubsidiaryCompaniesSliderBlockSkelton page="home"/> */}
      <Suspense fallback={<MapSkelton page={"home"} />}>
        <HomeMap />
      </Suspense>
      <LatestUpdateBlock />
    </>
  );
};

export default index;
