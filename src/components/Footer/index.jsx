import React from "react";
import Image from "next/image";
import Link from "next/link";
import footerLogo from "../../../public/img/logo-l.png";
import youtubeIcon from "../../../public/img/yt-icon.svg";
import twitterIcon from "../../../public/img/tw-icon.svg";
import InstagramIcon from "../../../public/img/ins-icon.svg";
import fbIcon from "../../../public/img/facebook-icon-white.svg";
import mailIcon from "../../../public/img/mail-l-icon.svg";
import phoneIcon from "../../../public/img/phone-l-icon.svg";

export const Footer = () => {
  const footerIcons = [
    {
      name: "Youtube",
      icon: youtubeIcon,
      link: "https://www.youtube.com",
    },
    {
      name: "Twitter",
      icon: twitterIcon,
      link: "https://x.com",
    },
    {
      name: "Instagram",
      icon: InstagramIcon,
      link: "https://www.instagram.com/sky_pharma_/",
    },
    {
      name: "Facebook",
      icon: fbIcon,
      link: "https://www.facebook.com/skypharmaworld",
    },
  ];

  const footerMenu = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "About Us",
      link: "/aboutus",
    },
    {
      name: "Subsidiaries",
      link: "/subsidiaries",
    },
    {
      name: "Blog & News",
      link: "/blogs",
    },
    {
      name: "Contact Us",
      link: "/contactus",
    },
  ];

  return (
    <footer className="relative bottom-0 primary-bg-color w-full h-fit">
      {/*[26.175rem] */}
      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 xl:px-0 lg:px-8 max-sm:px-0">
        {/* row 1 */}
        <div className="grid grid-cols-3 max-md:grid-cols-1 gap-4 pt-6">
          <div className="p-8 col-span-1 max-lg:col-span-2 max-md:col-span-1">
            <Image
              src={footerLogo}
              alt="footerlogo"
              className="max-md:mx-auto"
            ></Image>
            <p className="font-light text-white text-sm mt-5 max-md:pt-4 leading-6 tracking-wider max-md:text-center">
              INFIKOR Holdings, headquartered in Dubai and established in 2022,
              is a visionary investment and strategic management group focused
              on advancing global healthcare.
            </p>
            {/* Social media Icons */}
            <ul className="flex gap-3.5 mt-5 max-md:place-content-center">
              {footerIcons?.map((data, index) => (
                <li key={index} className="hover:bg-[var(--hover-color)] rounded-2xl transition-colors duration-500">
                  <Link href={data.link} target="_blank">
                    <Image src={data.icon} alt={data.name}></Image>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Menu List start */}
          <div className="md:p-8 max-md:pl-8 max-md:pb-3 col-span-1 lg:place-items-center">
            <h5 className="text-white secondary-font font-medium text-xl mb-1 lg:-ml-9.5">
              Menu
            </h5>
            <ul className="text-white text-[0.95rem]">
              {footerMenu?.map((data, index) => {
                return (
                  <li key={index} className="py-2">
                    <Link href={data.link}>{data.name}</Link>
                  </li>
                );
              })}
            </ul>
          </div>
          {/* Support List start */}
          <div className="lg:pt-8 md:p-8 md:pt-0 max-md:pl-8 max-md:pb-8 col-span-1 lg:place-items-center">
            <h5 className="text-white secondary-font font-medium text-xl mb-1 lg:-ml-18">
              Support
            </h5>
            <ul className="text-white text-[0.95rem]">
              <li className="py-2 flex items-center">
                <Image src={mailIcon} alt="email" className="mr-2" />
                <Link href="mailto:info@infikor.com">info@infikor.com</Link>
              </li>
              <li className="py-2 flex items-center">
                <Image src={phoneIcon} alt="phone" className="mr-2" />
                <Link href="tel:+97148760540">+971 48760540</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      {/* Bottom copyright Area */}
      <div className="text-center py-7">
        <p className="text-white text-sm font-light">
          © Copyright 2025 - Infikor. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};
