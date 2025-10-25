import React from 'react'
import LeaderShipBlock from '@/components/AboutUs/leadership/index'
import VisionNMisssion from '@/components/AboutUs/visionMission/index'
import CommonBanner from '@/components/common/Banner/index'
import BannerImg from '../../../public/img/aboutus/banner01.jpg'
import { WhoWeAreContent } from '@/data/siteData'
import ContentWithImageBlock from '@/components/common/contentWithImage'

const index = () => {
  return (
    <>
    <CommonBanner bannerImg={BannerImg} bannerTitle='About Us'/>
    <ContentWithImageBlock data={WhoWeAreContent} page={'about'} />
    <VisionNMisssion/>
    <LeaderShipBlock/>
    </>
  )
}

export default index