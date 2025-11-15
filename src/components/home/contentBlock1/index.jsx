'use client'
import React,{useEffect,useState} from "react";
import Image from "next/image";
import productIcon from "../../../../public/img/home/product-icon.svg";
import countryIcon from "../../../../public/img/home/county-icon.svg";
import companyIcon from "../../../../public/img/home/company-icon.svg";
import authorizationIcon from "../../../../public/img/home/authorizations-icon.svg";

const ContentBlock1 = () => {
  const content = [
    {
      name: "Products",
      count: "125",
      icon: productIcon,
    },
    {
      name: "Countries",
      count: 20,
      icon: countryIcon,
    },
    {
      name: "Companies",
      count: 8,
      icon: companyIcon,
    },
    {
      name: "Marketing Authorizations",
      count: "50",
      icon: authorizationIcon,
    },
  ];

   const [counts, setCounts] = useState(content.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      // console.log(counts,'ffffffffff')
      setCounts((prevCounts) =>
        prevCounts.map((current, index) => {
          const target = content[index].count;
          // console.log(target,'current')
          if (current < target) {
            return current + 1;
          }
          return current;
        })
      );
      console.log('still running')
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-fit py-6.5 primary-bg-color mb-5">
      <div className="grid grid-cols-4 max-md:grid-cols-2 md:place-items-center max-md:place-items-start px-25 md:py-5 md:px-10 lg:px-25 max-sm:px-3.5">
        {content && content.length > 0 ? (
          content.map((data, index) => (
            <div className="flex align-middle max-md:py-5" key={index}>
              <Image src={data.icon} alt={data.name} className="me-4 -ms-1 w-[2.63rem]"></Image>
              <div>
                <h2 className="text-white text-[2.625rem] max-md:text-[2.5rem] leading-13 secondary-font font-medium">{counts[index] + '+'}
                </h2>
                <p className="text-gray-300 text-[0.9rem]">{data.name}</p>
              </div>
            </div>)
          )
        ) : (
          <div>NoDataFound</div>
        )}
      </div>
    </div>
  );
};

export default ContentBlock1;
