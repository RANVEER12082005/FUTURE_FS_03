import React from "react";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

const lifestyleApparelItems = [
  {
    name: "Cotton Royal Enfield Printed Designer T Shirt",
    imageUrl: "https://5.imimg.com/data5/TQ/WP/MY-4473339/6.jpg",
  },
  {
    name: "Royal Enfield Polo Essential - Black",
    imageUrl:
      "https://images.jdmagicbox.com/quickquotes/images_main/royal-enfield-polo-essential-black-l-42-cm-164896764-ynyvv.jpg",
  },
  {
    name: "Pure RE350 Chris Cross Premium Hoodie",
    imageUrl:
      "https://chriscross.in/cdn/shop/files/RE350Standardbikerhoodie.jpg?v=1740994135&width=1000",
  },
  {
    name: "Royal Enfield Men's Universal Fit Trousers",
    imageUrl: "https://m.media-amazon.com/images/I/61M-+-zJ-YL._UY1100_.jpg",
  },
  {
    name: "Royal Enfield Classic Tank T-Shirt",
    imageUrl:
      "https://www.bestforbritts.com/wedit/uploads/prodotti/11056/61e87jmt0el_sx679_.jpg",
  },
  {
    name: "Pure Motorcycling RE 350 T Shirt",
    imageUrl:
      "https://chriscross.in/cdn/shop/files/royalenfieldclassic350bikertshirt.jpg?v=1746835987",
  },
  {
    name: "Royal Enfield Black Men's Hoodie Black Sweatshirt",
    imageUrl:
      "https://i5.walmartimages.com/asr/ff6efd23-c685-4023-b37c-1afce6f78277.d940928d17fd68842034bb8414cef31d.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF&format=avif",
  },
  {
    name: "Royal Enfield Men's Classic Casual Mid Rise Pants",
    imageUrl: "https://m.media-amazon.com/images/I/41orT0fe+OL._SX679_.jpg",
  },
];

export default function LifestyleApparel() {
  return (
    <>
      <NavBar />
      <div className="bike-slider h-[35vh] md:h-[70vh] w-full flex justify-center items-center bg-[url(/images/sliderBG.jpg)] bg-cover bg-center">
        <div className="bike-img w-[40vw] md:w-[35vw]">
          <img
            className="h-45 md:h-135 slide-in-from-right-animation"
            src="/images/mainLifestyleApparel.png"
            alt="apparel"
          />
        </div>
        <div className="main-product-info w-[40vw] md:w-[35vw] flex flex-col gap-5 text-white text-wrap slide-in-from-left-animation">
          <div className="main-product-title text-md md:text-4xl font-extrabold">
            Royal Enfield Logo T-Shirt - White
          </div>
          <div className="main-product-desc hidden md:inline-block">
            Stand out with this 100% cotton jersey T-shirt featuring a striking
            logo play and reflective accents. Offered in classic bold multi
            color options, this tee combines sporty aesthetics with high
            visibility, ensuring you make an impression wherever you go.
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
        {lifestyleApparelItems.map((item) => {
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
