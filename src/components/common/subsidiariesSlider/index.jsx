"use client";
import React, { useState,useEffect } from "react";
import dynamic from "next/dynamic";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";
import SubsidiariesCard from "@/components/subsidiaries/card";
import { subsidiariesData } from "@/data/siteData";

// import './cardSlider.css'

//Dynamically importing to avoid next import error
const Slider = dynamic(() => import("react-slick"), { ssr: false });

const SubsidiariesSlider = ({page}) => {
  const [sliderCount, setSliderCount] = useState(0); // To enable or Disable prev/next - arrows according to slider Count
  const [slidesToShow, setSlidesToShow] = useState(4); // default until detected

  // Detect screen width before slider loads (used because React-slick failed to detect screen width initial loading)
  useEffect(() => {
    const updateSlidesToShow = () => {
      const width = window.innerWidth;
      if (width < 480) setSlidesToShow(2);
      if (width < 640) setSlidesToShow(2);
      else if (width < 885) setSlidesToShow(3);
      else if (width < 1024) setSlidesToShow(3);
      else if (width < 1280) setSlidesToShow(4);
      else setSlidesToShow(4);
    };

    updateSlidesToShow();
    window.addEventListener("resize", updateSlidesToShow);

    return () => window.removeEventListener("resize", updateSlidesToShow);
  }, []);


  // Custom arrows

  //Next Arrow Custom
  const NextArrow = ({ onClick }) => (
    <button
      className="absolute top-1/4 -right-2.5 transform -translate-y-1/4 primary-bg-color shadow-lg p-2 rounded-sm hover:cursor-pointer z-10"
      onClick={onClick}
    >
      <HiOutlineChevronRight className="w-5 h-5 text-white hover:cursor-pointer" />
    </button>
  );

  //Prev Arrow Custom
  const PrevArrow = ({ onClick }) => (
    <button
      className="absolute top-[24%] -left-2.5 transform -translate-y-1/4 primary-bg-color shadow-lg p-2 rounded-sm hover:cursor-pointer z-10"
      onClick={onClick}

    >
      <HiOutlineChevronLeft className="w-5 h-5 text-white hover:cursor-pointer" />
    </button>
  );

  //Slider Settings
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    nextArrow: sliderCount == subsidiariesData.length - 1 ? "" : <NextArrow />,
    prevArrow: sliderCount == 0 ? "" : <PrevArrow />,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 1500,
    initialSlide: 0,
    afterChange: (current) => setSliderCount(current), // Updating the slider Counter for accordingly showing the prev&next arrows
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
        {/* To get individual Cards in the sliders providing map func here and passing the data as a array of single object **[items]** in subsidiaries card component */}
        {subsidiariesData?.map((items, index) => {
          return (
            <div className="px-3 py-2" key={index}>
              <SubsidiariesCard data={[items]} page={page} />
            </div>
          );
        })}
      </Slider>
    </div>
  );
};

export default SubsidiariesSlider;
