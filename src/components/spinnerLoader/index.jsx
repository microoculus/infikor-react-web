"use client";
import React,{useEffect} from "react";
import { usePathname } from "next/navigation";
import { useLoader } from "../context/LoaderContext";
import Loader from "./loader"; //spinner loader

//Function Wraps all the pages and initally give a load effect then shows pages
const LoaderWrapper = ({ children }) => {
  const { isLoading, showContent, triggerLoader } = useLoader();
  const pathname = usePathname(); // Here it is used to achieve the loading effect while click on browser back/prev button

  useEffect(() => {
    triggerLoader();
  }, [pathname]);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className={`page-content ${showContent ? "show" : ""}`}>
          {/* Pages as children */}
          {children} 
        </div>
      )}
    </>
  );
};

export default LoaderWrapper;
