"use client";
import React, { useState } from "react";
import { usePathname } from "next/navigation";
import logo from "../../../public/img/logo.png";
import globeIcon from "../../../public/img/globe-icon.svg";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoClose } from "react-icons/io5";
import Link from "next/link";
import Image from "next/image";
import "./navbar.css";

const Navbar = () => {
  const pathname = usePathname();
  const [isClicked, setIsClicked] = useState(false);
  const [showLang, setShowLang] = useState(false);

  const handleNavMenuShow = () => {
    setIsClicked(!isClicked);
  };

  const handleGlobalLangShow = () => {
    setShowLang(!showLang);
  };

  const languages = ["English", "Malayalam", "Tamil", "Hindi"];

  return (
    <header className="h-16">
      <nav className="fixed top-0 w-full px-8 md:py-5 max-md:pt-3 max-md:px-3 shadow-sm navbar bg-white z-[80]">
        <div className="flex justify-between items-center">
          <Link href={'/'}>
          <Image
            src={logo}
            alt="navLogo"
            className="md:w-32 md:h-12 p-0.5 max-md:w-30 max-md:h-11.5 max-sm:w-28 max-sm:h-11"
          >
          </Image>
          </Link>
          
          <ul className="hidden lg:flex space-x-8 leading-10 text-md font-normal">
            <li>
              <Link
                href="/"
                className={`hover:[color:var(--hover-color)] ${
                  pathname == "/" ? "active" : ""
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/aboutus"
                className={`hover:[color:var(--hover-color)] ${
                  pathname == "/aboutus" ? "active" : ""
                }`}
              >
                About Us
              </Link>
            </li>
            <li className="flex">
              <Link
                href="/subsidiaries"
                className={`hover:[color:var(--hover-color)] ${
                  pathname == "/subsidiaries" ? "active" : ""
                }`}
              >
                Subsidiaries
              </Link>
            </li>
            <li>
              <Link
                href="/blogs"
                className={`hover:[color:var(--hover-color)] ${
                  pathname == "/blogs" ? "active" : ""
                }`}
              >
                Blog & News
              </Link>
            </li>
            <li>
              <Link
                href="/contactus"
                className={`hover:[color:var(--hover-color)] ${
                  pathname == "/contactus" ? "active" : ""
                }`}
              >
                Contact Us
              </Link>
            </li>
            {/* Globe icons shows on large devices otherwise hidden */}
            <li>
              <div className="relative max-lg:hidden">
                
                <button
                  className="flex gap-1.5 hover:cursor-pointer"
                  role="button"
                  onClick={handleGlobalLangShow}
                >
                  <Image src={globeIcon} alt="globeIcon"></Image><span className="primary-text-color hover:!text-black transition-colors duration-300">Global</span>
                </button>
              </div>
            </li>
          </ul>
          {/* Languages Submenu starts */}
          {showLang && (
            <ul className="absolute py-2  bg-white rounded-lg w-52 top-18 right-10 max-md:top-13 shadow-lg shadow-gray-500 transition-all duration-200 ease-in-out">
              {/* Language Loop start */}
              {languages?.map((lang, index) => {
                return (
                  <React.Fragment key={index}>
                    <li
                      className="text-sm p-2 hover:bg-slate-100 hover:cursor-pointer leading-8"
                    >
                      <Link href="#">{lang}</Link>
                    </li>
                  </React.Fragment>
                );
              })}
              {/* Language Loop End */}
            </ul>
          )}

          {/* Languages Submenu ends */}

          {/* Mobile menu icon */}

          <div className="flex gap-3 lg:hidden">
            {/* Global group start */}
            <div className="flex">
              <button
                className="pt-1 flex gap-x-1.5 hover:cursor-pointer"
                role="button"
                onClick={handleGlobalLangShow}
              >
                <Image src={globeIcon} alt="globeIcon"></Image><span className="text-font-size primary-text-color hover:!text-black transition-colors duration-300 max-sm:!text-[1rem] max-sm:pt-1">Global</span>
              </button>
            </div>
            {/* Global group end */}
            <button
              id="mobile-icon"
              onClick={handleNavMenuShow}
              className="lg:hidden flex hover:cursor-pointer"
            >
              {/* Conditionally rendering the close button */}
              {isClicked ? (
                <IoClose size={33} />
              ) : (
                <RxHamburgerMenu size={33} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}

        <div className="lg:hidden flex justify-center mt-3 w-full">
          <div
            id="mobile-menu"
            className={`absolute top-16 max-md:top-14 w-full ${
              isClicked ? "mobile-menu active" : "mobile-menu"
            }`}
          >
            {/* add hidden here later */}
            <ul className="bg-white mt-1 max-lg:pt-2 shadow-lg text-sm leading-10 font-medium h-screen">
              <li className="hover:[color:var(--hover-color)] pl-4 max-lg:pl-5">
                <Link
                  href="/"
                  className={`block ${pathname == "/" ? "active" : ""}`}
                  onClick={handleNavMenuShow}
                >
                  Home
                </Link>
              </li>
              <li className="hover:[color:var(--hover-color)] pl-4 max-lg:pl-5">
                <Link
                  href="/aboutus"
                  className={`block ${pathname == "/aboutus" ? "active" : ""}`}
                  onClick={handleNavMenuShow}
                >
                  About Us
                </Link>
              </li>
              <li className="hover:[color:var(--hover-color)] pl-4 max-lg:pl-5">
                <Link
                  href="/subsidiaries"
                  className={`block ${
                    pathname == "/subsidiaries" ? "active" : ""
                  }`}
                  onClick={handleNavMenuShow}

                >
                  Subsidiaries
                </Link>
              </li>
              <li className="hover:[color:var(--hover-color)] pl-4 max-lg:pl-5">
                <Link
                  href="/blogs"
                  className={`block ${pathname == "/blogs" ? "active" : ""}`}
                  onClick={handleNavMenuShow}
                >
                  Blog & News
                </Link>
              </li>
              <li className="hover:[color:var(--hover-color)] pl-4 max-lg:pl-5">
                <Link
                  href="/contactus"
                  className={`block ${
                    pathname == "/contactus" ? "active" : ""
                  }`}
                  onClick={handleNavMenuShow}
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
