import React from "react";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { FaMotorcycle } from "react-icons/fa";

const worldwideExpeditions = [
  {
    name: "Alpine Conquest: Italy's Stelvio Pass",
    date: "September 20-28, 2025",
    description:
      "A breathtaking journey through the heart of the Italian Alps. Tackle the legendary hairpin bends of the Stelvio Pass and experience some of the most dramatic scenery Europe has to offer.",
    imageUrl:
      "https://www.royalenfield.com/content/dam/royal-enfield/united-arab-emirates/home/accessories/desktop/motorcycling-needs.jpg",
  },
  {
    name: "Patagonian Ends of the Earth",
    date: "December 5-18, 2025",
    description:
      "Ride Argentina's legendary Route 40 to the southernmost tip of South America. A rugged adventure through vast, windswept plains towards the jagged peaks of Patagonia.",
    imageUrl:
      "https://www.topgear.com/sites/default/files/styles/media_embed/public/2022/03/90South_byGeorge_Marshall_0048_0.jpg?itok=u2Fjy-bU",
  },
  {
    name: "The Ho Chi Minh Trail Ride",
    date: "November 10-20, 2025",
    description:
      "A culturally rich expedition through the historic Ho Chi Minh Trail in Vietnam. Journey from Hanoi to Hoi An through limestone karsts, dense jungles, and ancient villages.",
    imageUrl:
      "https://motorbikeexpeditions.com/wp-content/uploads/2024/05/Vietnam_motorbike_tours.jpg",
  },
  {
    name: "Scottish Highlands: The NC500 Loop",
    date: "September 1-8, 2025",
    description:
      "Trace the rugged coastline of Northern Scotland on the legendary North Coast 500. A journey of ancient castles, mystical lochs, and breathtaking coastal roads.",
    imageUrl: "https://cdn.visordown.com/2021-05-31-075703455.jpg?width=600",
  },
  {
    name: "Moroccan Atlas & Oasis Ride",
    date: "October 10-20, 2025",
    description:
      "From the vibrant markets of Marrakech to the winding passes of the Atlas Mountains and the edge of the Sahara. An exotic adventure filled with rich culture and ancient kasbahs.",
    imageUrl:
      "https://powertronicecu.com/wp-content/uploads/2020/01/78715280_109342453773284_2099007483200232958_n.jpg",
  },
  {
    name: "New Zealand: Southern Alps Explorer",
    date: "February 15-28, 2026",
    description:
      "Discover the jaw-dropping beauty of New Zealand's South Island. Ride from the fjords of Milford Sound to the glacial lakes and towering peaks of the Southern Alps.",
    imageUrl:
      "https://www.autocar.co.nz/wp-content/uploads/2024/12/Royal-Enfield-Shotgun-650-1.jpg",
  },
];

export default function Community() {
  return (
    <>
      <NavBar />
      <div className="bike-slider h-[35vh] md:h-[70vh] w-full flex flex-col justify-center items-center">
        <div className="map relative h-[65vh] w-full bg-[url(/images/worldMap.jpg)] bg-no-repeat bg-contain bg-center invert-100">
          <div className="headline absolute top-3 md:-top-5 left-20 md:left-145 text-2xl md:text-4xl font-extrabold slide-in-from-left-animation">
            For your next Ride.
          </div>
          <div className="location-italy text-xl font-extrabold slide-in-from-left-animation">
            <img
              className="h-10 md:h-25 absolute top-15 left-35.5 md:left-158"
              src="/images/locationIcon.png"
              alt="location"
            />
          </div>
          <div className="location-argentina text-xl font-extrabold slide-in-from-right-animation">
            <img
              className="h-10 md:h-25 absolute top-40 md:top-85 left-15 md:left-100"
              src="/images/locationIcon.png"
              alt="location"
            />
          </div>
          <div className="location-vietnam text-xl font-extrabold slide-in-from-left-animation">
            <img
              className="h-10 md:h-25 absolute top-24 md:top-35 right-17.5 md:right-110"
              src="/images/locationIcon.png"
              alt="location"
            />
          </div>
          <div className="location-scotland text-xl font-extrabold slide-in-from-right-animation">
            <img
              className="h-10 md:h-25 absolute top-11 md:top-5 left-32 md:left-148"
              src="/images/locationIcon.png"
              alt="location"
            />
          </div>
          <div className="location-sahara text-xl font-extrabold slide-in-from-right-animation">
            <img
              className="h-10 md:h-25 absolute top-18.5 md:top-25 left-31 md:left-145"
              src="/images/locationIcon.png"
              alt="location"
            />
          </div>
          <div className="location-new-zealand text-xl font-extrabold slide-in-from-left-animation">
            <img
              className="h-10 md:h-25 absolute top-41 md:top-90 right-4 md:right-66"
              src="/images/locationIcon.png"
              alt="location"
            />
          </div>
        </div>
      </div>
      <div className="upcoming-rides w-[90vw] mx-auto flex flex-col gap-5 p-5">
        <div className="upcoming-head flex items-center gap-3 font-bold text-xl md:text-3xl text-white">
          <FaMotorcycle />
          <div className="title">Upcoming Expeditions</div>
        </div>
        <div className="ride-cards flex flex-wrap justify-center items-center gap-5">
          {worldwideExpeditions.map((item) => {
            return (
              <div
                key={item.name}
                className="ride slide-in-from-bottom-animation h-110 w-80 text-white flex flex-col gap-2 bg-neutral-900 border border-neutral-700 rounded-lg p-2 transition-all duration-300 ease-in-out hover:scale-105 hover:border-white hover:shadow-lg hover:shadow-white/30"
              >
                <div className="ride-img">
                  <img
                    className="h-45 w-80 rounded-lg"
                    src={item.imageUrl}
                    alt="rideImg"
                  />
                </div>
                <div className="ride-name text-xl">{item.name}</div>
                <div className="ride-desc text-md">{item.description}</div>
                <div className="ride-date text-lg">{item.date}</div>
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </>
  );
}
