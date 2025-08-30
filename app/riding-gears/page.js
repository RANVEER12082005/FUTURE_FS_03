import React from "react";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

const ridingGearItems = [
  {
    name: "Royal Enfield Gravity Drystar Khaki Riding Jacket",
    imageUrl:
      "https://sapmotors.com/wp-content/uploads/2023/04/Royal-Enfield-Gravity-Drystar-Khaki-Riding-Jacket-1.webp",
  },
  {
    name: "Royal Enfield Open Face Riding Helmet, Matt Black",
    imageUrl: "https://m.media-amazon.com/images/I/71eD+7vCDYL.jpg",
  },
  {
    name: "Royal Enfield Kelshi Riding Trousers (Black)",
    imageUrl:
      "https://www.rydersarena.in/cdn/shop/files/mfroyen8904393108423_6re_8659e386-19d6-490a-a541-d19af9cf37d8.webp?v=1721547992&width=1445",
  },
  {
    name: "Royal Enfield Windstorm Riding Gloves Black & White",
    imageUrl:
      "https://www.rydersarena.in/cdn/shop/files/81dKOBtJDgL._SL1500.jpg?v=1721463637",
  },
  {
    name: "Royal Enfield Long Riding Boots For Men - Black",
    imageUrl:
      "https://rukminim2.flixcart.com/image/704/844/kqjtd3k0/shoe/v/a/x/10-bos16003black-11-royal-enfield-black-original-imaezwmyhhjhhjgj.jpeg?q=20&crop=false",
  },
  {
    name: "Royal Enfield Pro Riding Jacket",
    imageUrl:
      "https://d2raye211e9z2r.cloudfront.net/catalog/product/cache/75aea685e6c397532e2c00bbaa475b19/s/t/streetwind-pro-riding-jacket---black-_12_.jpg",
  },
  {
    name: "Royal Enfield Mettle Full Face Helmet - Black",
    imageUrl:
      "https://store.royalenfield.com/media/catalog/product/1/3/13-12-23-kush16247.jpg",
  },
  {
    name: "Royal Enfield Gravity Drystar Riding Trouser",
    imageUrl:
      "https://store.royalenfield.com/media/catalog/product/t/r/trss21r01black_13re.jpg",
  },
  {
    name: "Royal Enfield Mx Lite Riding Gloves",
    imageUrl: "https://m.media-amazon.com/images/I/81EB1B8r-CL.jpg",
  },
  {
    name: "Royal Enfield E-39 Short Riding Boots (Black)",
    imageUrl:
      "https://alwaysriding.in/cdn/shop/files/e39black_2re.webp?v=1721766333",
  },
];

export default function RidingGears() {
  return (
    <>
      <NavBar />
      <div className="bike-slider h-[35vh] md:h-[70vh] w-full flex justify-center items-center bg-[url(/images/sliderBG.jpg)] bg-cover bg-center">
        <div className="bike-img w-[50vw] md:w-[35vw]">
          <img
            className="slide-in-from-left-animation -scale-x-100"
            src="/images/mainRidingGear.png"
            alt="apparel"
          />
        </div>
        <div className="main-product-info w-[50vw] md:w-[35vw] flex flex-col gap-5 text-white text-wrap slide-in-from-left-animation">
          <div className="main-product-title text-md md:text-4xl font-extrabold">
            Royal Enfield Streetwind V3 Olive Riding Jacket
          </div>
          <div className="main-product-desc hidden md:inline-block">
            Engineered to combine style and safety seamlessly, the StreetWind V3
            ensures superior impact protection with Royal Enfield Ergo pro-tech
            CE level 2 protectors at the shoulder & elbow. Conquer the streets
            with confidence, comfort, and style.
          </div>
          <div className="add-btn border border-white text-center w-20 py-1 md:w-40 md:py-2">
            <Link
              className="text-xs md:text-lg font-bold"
              href={"/motorcycles"}
            >
              Add to Cart
            </Link>
          </div>
        </div>
      </div>
      <div className="products w-full flex flex-wrap gap-5 justify-center items-center bg-black p-10">
        {ridingGearItems.map((item) => {
          return (
            <div
              key={item.imageUrl}
              className="product relative flex flex-col gap-2 text-white h-80 w-60 rounded-lg border p-2 border-white slide-in-from-bottom-animation "
            >
              <div className="product-img h-40 w-55.5 rounded-lg bg-white">
                <img
                  className="h-40 w-40 rounded-lg mx-auto"
                  src={item.imageUrl}
                  alt="image"
                />
              </div>
              <div className="product-name text-lg font-bold text-wrap">
                {item.name}
              </div>
              <div className="add-btn absolute bottom-2 left-2 text-center w-30 py-1.5 rounded-md bg-neutral-800">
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
