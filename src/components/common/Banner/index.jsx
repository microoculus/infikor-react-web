import React from "react";
import Image from "next/image";

const CommonBanner = ({ bannerImg,bannerTitle, isSubsidiariesViewsPage, companylogo }) => {
  return (
    /* Banner Starts */
    <header className="relative lg:mt-6 md:mt-8 max-md:mt-0">
      <Image
        src={bannerImg || ''}
        alt={bannerImg?.src.split("/").at(-1).split(".")[0] || 'bannerImg'}
        className={`w-full ${
          isSubsidiariesViewsPage ? "h-[27.6rem]" : "h-[13.25rem]" // setting the banner height according to the page
        }  object-cover brightness-50`}
      ></Image>
      {isSubsidiariesViewsPage ? (
        <div className="absolute top-[22%] xl:left-[37%] lg:left-[32%] max-lg:left-[29%] max-md:left-[25%] max-sm:left-[12%] max-[400px]:!left-[1.5%] font-[--secondary-font] text-white bannerText-size">
          <div className="grid grid-cols-1 place-items-center">
            <Image
              src={companylogo.image || ''}
              alt={companylogo.name || ""}
              className='max-w-sm rounded-lg'
            ></Image>
          </div>
          <h5 className="text-[1.8rem] pt-4.5 text-center">{companylogo.name || 'NoDataFound'}</h5>
        </div>
      ) : (
        <div className="absolute top-[45%] left-[8%] max-sm:left-[38%] max-[400px]:!left-[34%] secondary-font !font-normal text-white bannerText-size">
          <div className="grid grid-cols-1">
            <h3>{bannerTitle}</h3>
          </div>
        </div>
      )}
    </header>
    /* Banner Starts */
  );
};

export default CommonBanner;
