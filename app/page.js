import React from "react";
import Link from "next/link";

export default function Home() {
  return (
    // The main container for the background image
    // We use flexbox here to center the content container
    <div className="main-img relative h-screen w-screen bg-[url(/images/home.png)] bg-cover bg-center bg-no-repeat flex justify-center items-center">
      {/* A container for our text and button, centered on the page */}
      <div className="content-container text-center flex flex-col items-center gap-80 md:gap-140">
        {/* 1. The Heading */}
        <div
          className="home-head text-white font-extrabold 
                     text-2xl md:text-5xl
                     text-shadow-white text-shadow-lg/30 
                     slide-in-from-top-animation"
        >
          More Than a Machine. It's a Pulse.
        </div>

        {/* 2. The Button */}
        <div className="home-btn bg-white px-6 py-2 slide-in-from-bottom-animation transition-transform hover:scale-110">
          <Link className="text-md font-bold text-black" href={"/motorcycles"}>
            Explore Now
          </Link>
        </div>
      </div>
    </div>
  );
}
