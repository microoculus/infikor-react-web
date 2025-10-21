import React from "react";
// import BannerVideo from '../../../../public/videos/banner-videos.mp4'

const HomeBanner = () => {
  return (
    <>
      <div className="mt-6 max-lg:mt-10 md:mt-6.5 max-md:mt-0">
        {/* Banner Video start */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="relative w-full h-screen object-cover object-left max-sm:scale-125"
        >
          <source src="videos/banner-videos.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Banner Video End */}

        {/* Banner Content Start */}

        <div className="absolute top-6/12 max-sm:top-6/13 xl:px-85 lg:px-55 md:px-48 sm:px-25 max-sm:px-6">
          <div className="grid grid-cols-1 place-content-center">
            <div className="text-white text-center">
              <h1 className="font-[--secondary-font] text-[3.975rem] leading-15.5 text-center font-semibold">
                Empowering Healthcare. Uniting Excellence. Globally.
              </h1>
              <p className="font-light text-[1.25rem] leading-7.5 mt-3">
                At INFIKOR, we invest in visionary healthcare ventures
                transforming how the world heals, treats, and thrives.
              </p>
            </div>
          </div>
        </div>

        {/* Banner Content End */}
      </div>
    </>
  );
};

export default HomeBanner;
