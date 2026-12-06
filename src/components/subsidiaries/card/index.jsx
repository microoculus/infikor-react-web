import React from "react";
import Image from "next/image";
import Link from "next/link";

const SubsidiariesCard = ({ data, page }) => {
  return (
    //Subsidiaries Card Starts
    data?.map((items, index) => (
      <div
        className="max-w-[20rem] border-gray-200 rounded-lg shadow-sm hover:-translate-y-2.5 transition-all duration-500"
        key={index}
      >
        {/* Here Below the conditionally rendering each elements according to the **page** */}
        {page == "home" && (
          <Link
            href={`/subsidiaries/${items.id}`}
            className="border-0 outline-0"
          >
            <Image
              className="rounded-t-lg w-80"
              src={items.image}
              alt={items.name}
            ></Image>
          </Link>
        )}

        {page == "subsidiaries" &&
          /* Below condition to check whether have the weblink then only show the image with link else show the normal Image */
          (items?.contactDetails?.web != "" ? (
            <Link
              href={`https://${items?.contactDetails?.web}`}
              target="_blank"
            >
              <Image
                className="rounded-t-lg w-80"
                src={items.image}
                alt={items.name}
              ></Image>
            </Link>
          ) : (
            <Image
              className="rounded-t-lg w-80"
              src={items.image}
              alt={items.name}
            ></Image>
            /* Condition Ends */
          ))}

        {page == "contact" && (
          <Image
            className="rounded-t-lg w-80"
            src={items.image}
            alt={items.name}
          ></Image>
        )}

        <div className="p-2">
          <h2 className="text-[1.25rem] secondary-font font-medium">
            {items.name}
          </h2>
          <h5 className="font-light opacity-75 py-1">{items.location}</h5>
          {(page == "home" || page == "subsidiaries") && (
            <p className="mb-1 text-sm font-medium opacity-60 leading-6">
              {items.title}
            </p>
          )}
          {page == "contact" && (
            <div className="flex flex-col gap-y-1 text-sm primary-text-color hover:text-black transition-colors duration-500 break-words overflow-hidden">
              {items?.contactDetails?.phone_num1 != "" && (
                <Link href={`tel:${items?.contactDetails?.phone_num1}`}>
                  {items?.contactDetails?.phone_num1}
                </Link>
              )}
              {items?.contactDetails?.phone_num2 != "" && (
                <Link href={`tel:${items?.contactDetails?.phone_num2}`}>
                  {items?.contactDetails?.phone_num2}
                </Link>
              )}
              {items?.contactDetails?.email && (
                <Link href={`mailto:${items?.contactDetails?.email}`}>
                  {items?.contactDetails?.email}
                </Link>
              )}
              {items?.contactDetails?.web && (
                <a href={`https://${items?.contactDetails?.web}`}>
                  {items?.contactDetails?.web}
                </a>
              )}
            </div>
          )}
          {page == "home" && items?.contactDetails?.web != "" && (
            <Link
              href={items?.contactDetails?.web}
              className="text-sm text-center wrap-break-word primary-text-color hover:text-black transition-colors duration-500"
            >
              {items?.contactDetails?.web}
            </Link>
          )}
          {page == "subsidiaries" && (
            <Link
              href={`/subsidiaries/${items.id}`}
              className="text-sm text-center text-blue-500 hover:text-blue-900 transition-colors duration-500 inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <span>Read more</span>
              <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          )}
        </div>
        {/*  conditionally rendering each elements according to the **page** ends here */}
      </div>
    ))
    //Subsidiaries Card End
  );
};

export default SubsidiariesCard;
