import React from "react";
import Link from "next/link";
import { FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    // Main container: Stacks vertically on mobile, horizontally on desktop
    <div className="w-full bg-black flex flex-col md:flex-row items-center text-white p-8 md:p-0 md:h-[35vh]">
      {/* Logo Section */}
      <div className="logo w-full md:w-[25vw] flex flex-col gap-4 justify-center items-center text-center mb-8 md:mb-0">
        <img
          className="h-32 w-32 md:h-40 md:w-40"
          src="/images/headLogo.png"
          alt="logo"
        />
        <div className="rights text-xs md:text-sm">
          &copy; Singh Brothers and company. All rights reserved.
        </div>
      </div>

      {/* Links Section: Stacks vertically on mobile, horizontally on desktop */}
      <div className="links w-full md:w-[55vw] flex flex-col md:flex-row justify-center gap-8 md:gap-12 lg:gap-20 text-center md:text-left mb-8 md:mb-0">
        {/* Column 1: Motorcycles */}
        <div className="line-links flex flex-col gap-3">
          <div className="link-head text-xl font-bold">Motorcycles</div>
          <ul className="flex flex-col gap-1">
            <li>
              <Link href={"/motorcycles"} className="hover:underline">
                Continental GT 650
              </Link>
            </li>
            <li>
              <Link href={"/motorcycles"} className="hover:underline">
                Himalayan
              </Link>
            </li>
            <li>
              <Link href={"/motorcycles"} className="hover:underline">
                Scram 411
              </Link>
            </li>
            <li>
              <Link href={"/motorcycles"} className="hover:underline">
                Interceptor 650
              </Link>
            </li>
            <li>
              <Link href={"/motorcycles"} className="hover:underline">
                Classic 350
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 2: Gear */}
        <div className="line-links flex flex-col gap-3">
          <div className="link-head text-xl font-bold">Gear</div>
          <ul className="flex flex-col gap-1">
            <li>
              <Link href={"/riding-gears"} className="hover:underline">
                Riding Jackets
              </Link>
            </li>
            <li>
              <Link href={"/riding-gears"} className="hover:underline">
                Helmets
              </Link>
            </li>
            <li>
              <Link href={"/riding-gears"} className="hover:underline">
                Gloves
              </Link>
            </li>
            <li>
              <Link href={"/lifestyle-apparel"} className="hover:underline">
                Lifestyle Apparel
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Our World */}
        <div className="line-links flex flex-col gap-3">
          <div className="link-head text-xl font-bold">Our World</div>
          <ul className="flex flex-col gap-1">
            <li>
              <Link href={"/"} className="hover:underline">
                About Us
              </Link>
            </li>
            <li>
              <Link href={"/community"} className="hover:underline">
                Community
              </Link>
            </li>
            <li>
              <Link href={"/"} className="hover:underline">
                Rides & Events
              </Link>
            </li>
            <li>
              <Link href={"/"} className="hover:underline">
                Careers
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Form & Socials Section */}
      <div className="form w-full md:w-[20vw] flex flex-col gap-5 justify-center items-center">
        <div className="title text-xl font-bold">Join our Newsletter</div>
        <div className="email-input">
          <input
            id="email"
            placeholder="Your Email"
            className="h-8 w-60 px-2 py-1 bg-black border border-gray-50 rounded-sm text-center"
            type="email"
          />
        </div>
        <div className="btn">
          <button className="h-10 w-60 px-5 py-1 text-lg border border-gray-50 rounded-sm cursor-pointer transition-colors hover:bg-white hover:text-black">
            Subscribe
          </button>
        </div>
        <div className="icons flex gap-6 justify-center items-center mt-4">
          <Link href={"/"}>
            <FaInstagram className="text-2xl transition-transform hover:scale-125" />
          </Link>
          <Link href={"/"}>
            <FaYoutube className="text-2xl transition-transform hover:scale-125" />
          </Link>
          <Link href={"/"}>
            <FaFacebook className="text-2xl transition-transform hover:scale-125" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
