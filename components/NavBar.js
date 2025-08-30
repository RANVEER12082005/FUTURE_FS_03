"use client"; // This directive marks the component as a Client Component

import React, { useState } from "react";
import Link from "next/link";
import { IoSearchOutline } from "react-icons/io5";
import { HiMenu, HiX } from "react-icons/hi"; // Icons for hamburger menu

const NavBar = () => {
  // State to manage the mobile menu's open/close status
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/motorcycles", label: "Motorcycles" },
    { href: "/riding-gears", label: "Riding Gears" },
    { href: "/lifestyle-apparel", label: "Lifestyle Apparel" },
    { href: "/accessories", label: "Accessories" },
    { href: "/community", label: "Community" },
  ];

  return (
    <>
      {/* Main Navbar Container */}
      <div className="nav bg-black text-white h-[10vh] w-full flex items-center justify-between px-4 md:px-0 z-50 relative">
        {/* Logo - Takes up more space on desktop */}
        <div className="logo md:w-[20vw] flex justify-center">
          <Link href={"/"}>
            <img
              className="h-25 w-auto md:h-35"
              src="/images/logo.png"
              alt="logo"
            />
          </Link>
        </div>

        {/* Desktop Links - Hidden on mobile, visible on medium screens and up */}
        <div className="links hidden md:flex w-[60vw] justify-center gap-10 lg:gap-15">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              className="text-md lg:text-lg hover:underline hover:underline-offset-6"
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Search and Hamburger Menu Container */}
        <div className="search-menu-container md:w-[20vw] flex justify-center items-center gap-6">
          <Link href={"/"}>
            <IoSearchOutline className="text-2xl" />
          </Link>

          {/* Hamburger Menu Button - Visible only on mobile */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? (
                <HiX className="text-3xl" />
              ) : (
                <HiMenu className="text-3xl" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Slides in from the top, visibility is toggled by state */}
      <div
        className={`md:hidden fixed top-[10vh] left-0 w-full h-[90vh] bg-black bg-opacity-95 text-white flex flex-col items-center justify-center gap-8 transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            className="text-2xl font-bold hover:underline hover:underline-offset-6"
            href={link.href}
            onClick={() => setIsOpen(false)} // Close menu on link click
          >
            {link.label}
          </Link>
        ))}
      </div>
    </>
  );
};

export default NavBar;
