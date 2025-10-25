import CommonBanner from '@/components/common/Banner';
import React from 'react';
import BannerImg from '../../../public/img/contactus/banner04.jpg'
import ContentWithContactForm from '@/components/contactUs/contentWithContactForm';
import ContactMap from '@/components/contactUs/contactMap';
import RegionalOfficeConatctBlock from '@/components/contactUs/regionalOfficeConatct';

const index = () => {
  return (
    <>
    <CommonBanner bannerImg={BannerImg} bannerTitle='Contact Us'/>
    <ContentWithContactForm/>
    <RegionalOfficeConatctBlock/>
    <ContactMap/>
    </>
  )
}

export default index;