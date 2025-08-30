import React from "react";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

const motorcycles = [
  {
    name: "Royal Enfield Continental GT 650",
    imageUrl:
      "https://www.royalenfield.com/content/dam/royal-enfield/india/motorcycles/continental-gt/new/colours/studio-shots/mr-clean/new/mr_clean_0000.png",
  },
  {
    name: "Royal Enfield Himalayan 450",
    imageUrl:
      "https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/himalayan/colors/studio-shots/webp/kamet-white/kamet_white_000.webp",
  },
  {
    name: "Royal Enfield Scram 411",
    imageUrl:
      "https://imgd.aeplcdn.com/1280x720/n/cw/ec/1/versions/royalenfield-scram-440-trail1737527256669.jpg",
  },
  {
    name: "Royal Enfield Intercepter 650",
    imageUrl:
      "https://www.royalenfield.com/content/dam/royal-enfield/india/motorcycles/interceptor/new/colours/studio-shots/mark-2/mark2_000.png",
  },
  {
    name: "Royal Enfield Classic 350",
    imageUrl:
      "https://ridermagazine.com/wp-content/uploads/2021/09/MY22-Royal-Enfield-Classic350_GunMetalGrey_1.jpg",
  },
  {
    name: "Royal Enfield Meteor 350",
    imageUrl:
      "https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/meteor-350/colours/aurora-black/aurora-black_000.webp",
  },
  {
    name: "Royal Enfield Hunter 350",
    imageUrl:
      "https://i.pinimg.com/736x/81/76/6b/81766b219ff00d33c533cbfadcab72a2.jpg",
  },
];

export default function MotorCycles() {
  return (
    <>
      <NavBar />
      <div className="bike-slider h-[35vh] md:h-[70vh] w-full flex flex-col justify-center items-center bg-[url(/images/sliderBG.jpg)] bg-cover bg-center">
        <div className="bike-img relative">
          <img
            className="slide-in-from-right-animation md-slide-in-from-right"
            src="/images/mainBike.jpg"
            alt="bike"
          />
          <div className="headline absolute top-13 md:top-35 left-2.5 md:left-25 text-xl md:text-4xl font-extrabold text-white slide-in-from-left-animation md-slide-in-from-left">
            Forged in History. Ridden into Legend.
          </div>
        </div>
      </div>
      <div className="components h-[120vh] md:h-[30vh] w-full p-10 flex md:flex-row flex-col gap-5 md:gap-10 justify-center items-center bg-black">
        <div className="box-component h-45 w-45 text-white flex flex-col justify-center items-center gap-0.5 border border-white rounded-xl slide-in-from-left-animation md-slide-in-from-right">
          <div className="box-img">
            <img
              className="invert-100 h-30 w-40 rounded-xl"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw46l-5Fwo0qbvZl9c0GkkeKc4yYy5sJ3waQ&s"
              alt="boxImg"
            />
          </div>
          <div className="box-head text-sm font-bold">Power and Torque</div>
          <div className="box-desc text-xs opacity-80">
            6100rpm, 27Nm &#64; 4000rpm
          </div>
        </div>
        <div className="box-component h-45 w-45 text-white flex flex-col justify-center items-center gap-0.5 border border-white rounded-xl slide-in-from-right-animation md-slide-in-from-right">
          <div className="box-img">
            <img
              className="invert-100 h-30 w-40 rounded-xl"
              src="https://figures.academia-assets.com/63042047/figure_015.jpg"
              alt="boxImg"
            />
          </div>
          <div className="box-head text-sm font-bold">Chasis</div>
          <div className="box-desc text-xs opacity-80">
            Twin Downside Spine Frame
          </div>
        </div>
        <div className="box-component h-45 w-45 text-white flex flex-col justify-center items-center gap-1 md:gap-2.5 border border-white rounded-xl slide-in-from-left-animation md-slide-in-from-bottom">
          <div className="box-img h-15 w-25 flex justify-center items-center border-2 m-2.5 border-white rounded-md">
            <div className="box-img-head text-4xl font-extrabold">350</div>
          </div>
          <div className="box-head text-sm font-bold">Engine Type</div>
          <div className="box-desc text-xs opacity-80 text-center">
            Single cylinder, Fuel injected, Air-oiled cooled
          </div>
        </div>
        <div className="box-component h-45 w-45 text-white flex flex-col justify-center items-center gap-0.5 border border-white rounded-xl slide-in-from-right-animation md-slide-in-from-left">
          <div className="box-img">
            <img
              className="invert-100 h-30 w-30 rounded-xl"
              src="https://static.vecteezy.com/system/resources/previews/015/223/466/non_2x/fuel-gauge-showing-empty-icon-outline-style-vector.jpg"
              alt="boxImg"
            />
          </div>
          <div className="box-head text-sm font-bold">Fuel Capacity</div>
          <div className="box-desc text-xs opacity-80">13 litres</div>
        </div>
        <div className="box-component h-45 w-45 text-white flex flex-col justify-center items-center gap-0.5 border border-white rounded-xl slide-in-from-left-animation md-slide-in-from-left">
          <div className="box-img">
            <img
              className="invert-100 h-30 w-40 rounded-xl"
              src="https://img.freepik.com/premium-vector/car-brake-caliper-isolated-white-backgroundillustration-ink-hand-drawn-style_149452-242.jpg"
              alt="boxImg"
            />
          </div>
          <div className="box-head text-sm font-bold">Braking</div>
          <div className="box-desc text-xs opacity-80">
            Single &amp; Dual Channel ABS
          </div>
        </div>
      </div>
      <div className="products w-full flex flex-wrap gap-5 justify-center items-center bg-black">
        {motorcycles.map((item) => {
          return (
            <div
              key={item.imageUrl}
              className="product relative flex flex-col gap-2 text-white h-85 w-70 rounded-lg border p-2 border-white md-slide-in-from-bottom"
            >
              <div className="product-img rounded-lg bg-white">
                <img
                  className="h-50 w-100 rounded-lg object-cover object-center"
                  src={item.imageUrl}
                  alt="image"
                />
              </div>
              <div className="product-name text-lg font-bold text-wrap">
                {item.name}
              </div>
              <div className="add-btn absolute bottom-3 left-2 text-center w-30 py-1.5 rounded-md bg-neutral-800">
                <Link className="text-md" href={"/"}>
                  Add to Cart
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      <Footer />
    </>
  );
}
