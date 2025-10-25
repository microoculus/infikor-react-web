'use client'
import React, { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import AboutSection from '@/components/home/aboutSection/index'
import Banner from '@/components/home/Banner/index'
import ContentBlock1 from '@/components/home/contentBlock1/index'
import ContentBlock2 from '@/components/home/contentBlock2/index'
import ContentBlock3 from '@/components/home/contentBlock3/index'
import HomeMap from '@/components/home/homeMap'
import LatestUpdateBlock from '@/components/home/latestUpdates'
import HomeSubsidiaryBlock from '@/components/home/subsidiaryBlock'
import { useLoader } from '@/components/context/LoaderContext'
import Loader from '@/components/loader'

const index = () => {

  const {isLoading,showContent,triggerLoader} = useLoader()
  const pathname = usePathname() // Here it is used to achieve the loading effect while click on browser back/prev button


  useEffect(()=>{
    triggerLoader()
  },[pathname])

  return (
    <>
    {
      isLoading ? (
        <Loader/>
      ):(
        <div className={`page-content ${showContent ? 'show':''}`}
        >
        <Banner/>   
        <AboutSection/>
        <ContentBlock1/>
        <ContentBlock2/>
        <ContentBlock3/>
        <HomeSubsidiaryBlock/>
        <HomeMap/>
        <LatestUpdateBlock/>
        </div>
      )
    }
    </>
  )
}

export default index