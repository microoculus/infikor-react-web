"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLoader } from "../context/LoaderContext";
import Loader from "./loader"; //spinner loader

//Function Wraps all the pages and initally give a load effect then shows pages
const LoaderWrapper = ({ children }) => {
  const { isLoading, showContent, triggerLoader } = useLoader();
  const pathname = usePathname(); // Here it is used to achieve the loading effect while click on browser back/prev button

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      triggerLoader();
    }
  }, [pathname, isMounted]);

  return (
    <>
      {/* Pages - To achieve ssr providing like this else it become csr (if Wrap inside loader) */}
      <div className={`page-content ${showContent ? "show" : ""}`}>
        {/* Pages as children */}
        {children}
      </div>
      {/* Loader */}
      {isMounted && isLoading && (
        <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
          <Loader />
        </div>
      )}
    </>
  );
};

export default LoaderWrapper;

// {isLoading ? (
//         <Loader />
//       ) : (
//         <div className={`page-content ${showContent ? "show" : ""}`}>
//           {/* Pages as children */}
//           {children}
//         </div>
//       )}
