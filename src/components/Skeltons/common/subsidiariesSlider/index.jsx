"use client";
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import SubsidiariesCardSkelton from "../../subsidiaries/card";

//Dynamically importing to avoid next import error
const Slider = dynamic(() => import("react-slick"), { ssr: false });

const SubsidiariesSliderSkelton = ({ page }) => {
  const [slidesToShow, setSlidesToShow] = useState(4); // default until detected

  // Detect screen width before slider loads (used because React-slick failed to detect screen width initial loading)
  useEffect(() => {
    const updateSlidesToShow = () => {
      const width = window.innerWidth;
      if (width < 480) setSlidesToShow(2);
      else if (width < 640) setSlidesToShow(2);
      else if (width < 885) setSlidesToShow(3);
      else if (width < 1024) setSlidesToShow(3);
      else if (width < 1280) setSlidesToShow(4);
      else setSlidesToShow(4);
    };

    updateSlidesToShow();
    window.addEventListener("resize", updateSlidesToShow);

    return () => window.removeEventListener("resize", updateSlidesToShow);
  }, []);

  const NextArrow = () => {
    return (
      <div className="absolute top-1/4 -right-2.5 w-9 h-9 !bg-gray-300 dark:!bg-gray-700 transform -translate-y-1/4 primary-bg-color shadow-lg p-2 rounded-sm hover:cursor-pointer z-10 animate-pulse" />
    );
  };

  const PrevArrow = () => {
    return (
      <div className="absolute top-[24%] -left-2.5 w-9 h-9 !bg-gray-300 dark:!bg-gray-700 transform -translate-y-1/4 primary-bg-color shadow-lg p-2 rounded-sm hover:cursor-pointer z-10 animate-pulse" />
    );
  };

  //Slider Settings
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1700,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 885,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div className="slider-container">
      <Slider {...settings}>
        {Array.from({ length: 10 })?.map((_, index) => {
          return (
            <div className="px-3 py-2" key={index}>
              <SubsidiariesCardSkelton count={1} page={page} />
            </div>
          );
        })}
      </Slider>
    </div>
  );
};

export default SubsidiariesSliderSkelton;
