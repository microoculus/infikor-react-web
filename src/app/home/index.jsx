import AboutSection from '@/components/home/aboutSection/index'
import Banner from '@/components/home/Banner/index'
import React from 'react'
import ContentBlock1 from '@/components/home/contentBlock1/index'
<<<<<<< Updated upstream
import ContentBlock3 from '@/components/home/contentBlock3/index'
import ContentBlock2 from '@/components/home/contentBlock2/index'
=======

import ContentBlock3 from '@/components/home/contentBlock3/index'
import ContentBlock2 from '@/components/home/contentBlock2/index'
import HomeMap from '@/components/home/homeMap'
>>>>>>> Stashed changes
import LatestUpdateBlock from '@/components/home/latestUpdates'
import HomeSubsidiaryBlock from '@/components/home/subsidiaryBlock'


const index = () => {

  return (
    <>
     <Banner/>   
     <AboutSection/>
     <ContentBlock1/>
     <ContentBlock2/>
     <ContentBlock3/>
     <HomeSubsidiaryBlock/>
     <HomeMap/>
     <LatestUpdateBlock/>
    </>
  )
}

export default index