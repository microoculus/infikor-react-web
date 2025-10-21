import AboutSection from '@/components/home/aboutSection/index'
import Banner from '@/components/home/Banner/index'
import React from 'react'
import ContentBlock1 from '@/components/home/contentBlock1/index'

import aboutSideImg from '../../../public/img/img-1.jpg'
import ContentBlock3 from '@/components/home/contentBlock3/index'
import ContentBlock2 from '@/components/home/contentBlock2/index'
import HomeMap from '@/components/home/homeMap'


const index = () => {
  return (
    <>
     <Banner/>   
     <AboutSection sideImg={aboutSideImg}/>
     <ContentBlock1/>
     <ContentBlock2/>
     <ContentBlock3/>
     <HomeMap/>
    </>
  )
}

export default index