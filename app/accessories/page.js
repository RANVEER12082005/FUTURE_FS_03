import React from "react";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Link from "next/link";

const accessoriesItems = [
  {
    name: "Royal Enfield Ride More Ripstop Cap -  Navy",
    imageUrl: "https://m.media-amazon.com/images/I/31m6AYW3GIL.jpg",
  },
  {
    name: "Royal Enfield Ride More Ripstop Cap -  Navy",
    imageUrl:
      "https://store.royalenfield.com/media/catalog/product/a/s/asdfafgsasf_2_.jpg",
  },
  {
    name: "Royal Enfield Unisex's Baseball Cap",
    imageUrl: "https://m.media-amazon.com/images/I/31rPZ7U+iLL._UY1100_.jpg",
  },
  {
    name: "Royal Enfield Classic Sling Bag - Black",
    imageUrl:
      "https://store.royalenfield.com/media/catalog/product/1/_/1_61_1.jpg",
  },
];

export default function Accessories() {
  return (
    <>
      <NavBar />
      <div className="bike-slider h-[35vh] md:h-[70vh] w-full flex justify-center items-center bg-[url(/images/sliderBG.jpg)] bg-cover bg-center">
        <div className="bike-img w-[50vw] md:w-[35vw]">
          <img
            className="slide-in-from-right-animation"
            src="/images/mainAccessories.png"
            alt="apparel"
          />
        </div>
        <div className="main-product-info w-[50vw] md:w-[35vw] flex flex-col gap-5 text-white text-wrap slide-in-from-left-animation">
          <div className="main-product-title text-md md:text-4xl font-extrabold">
            Royal Enfield Traveller Backpack - Black
          </div>
          <div className="main-product-desc hidden md:inline-block">
            The Royal Enfield Traveller Backpack is more than just a bag; it's a
            companion for your adventures. Its sleek design, inspired by the
            Continental GT motorcycle, exudes a timeless elegance. Crafted from
            durable PU-coated 600D polyester, this backpack is built to
            withstand the elements, keeping your belongings safe and dry. The
            moulded foam padding at the back provides ergonomic comfort, while
            the spacious laptop compartment and multiple pockets offer ample
            storage for your essentials.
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
        {accessoriesItems.map((item) => {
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
