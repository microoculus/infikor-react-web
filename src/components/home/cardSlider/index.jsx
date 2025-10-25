"use client";
import React,{useState} from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { HiOutlineChevronLeft,HiOutlineChevronRight } from "react-icons/hi";

import './cardSlider.css'

//Dynamically importing to avoid next import error
const Slider = dynamic(() => import("react-slick"), { ssr: false });

const CardSlider = ({ data }) => {

  const [sliderCount,setSliderCount] = useState(0)

  // Custom arrows
const NextArrow = ({ onClick }) => (
  <button
    className="absolute top-1/2 -right-2.5 transform -translate-y-1/2 primary-bg-color shadow-lg p-2 rounded-sm hover:cursor-pointerz-10"
    onClick={onClick}
  >
    <HiOutlineChevronRight className="w-5 h-5 text-white hover:cursor-pointer" />
  </button>
);

const PrevArrow = ({ onClick }) => (
  <button
    className="absolute top-1/2 -left-2.5 transform -translate-y-1/2 primary-bg-color shadow-lg p-2 rounded-sm hover:cursor-pointer z-10"
    onClick={onClick}

  >
    <HiOutlineChevronLeft className="w-5 h-5 text-white hover:cursor-pointer" />
  </button>
);

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    nextArrow: sliderCount == data.length-2? '': <NextArrow />,
    prevArrow: sliderCount == 0 ? '':<PrevArrow />,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 1500,
    afterChange: (current) => setSliderCount(current), // Updating the slider Counter for accordingly showing the prev&next arrows
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 2,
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
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div className="slider-container">
      <Slider {...settings}>
        {data?.map((data, index) => {
          return (
            <div key={index} className="px-2">
              <div className="relative w-full h-72 overflow-hidden rounded-md">
                <Image
                  src={data.image}
                  alt={data.title}
                  fill
                  className="object-cover brightness-75"
                />
                <div className="absolute bottom-4 left-0 w-full text-white text-xl text-center py-2 px-2 font-medium">
                  {data.title}
                </div>
              </div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
};

export default CardSlider;
