import React from "react";
import cover from "../../assets/Home/coverImage1.png";
import DauraSuruwal from "../../assets/CollectionImage/daurasuruwal.png";
import LinenKurti from "../../assets/CollectionImage/linenkurti.png";
import { Star, ShoppingCart } from "lucide-react";

function Home() {
  return (
    <>
      <div className="container">
        <div className="relative w-full h-[650px] overflow-hidden ">
          <img src={cover} alt="Cover Image1" className="w-full h-[650px]" />
          <div className="absolute inset-0 flex flex-col justify-center item-start px-10 md:px-20 gap-5">
            <p className="text-[#700d1d] text-2xl">New Season Collection</p>
            <h3 className="text-6xl">
              TimeLess Culture.
              <br /> Modern You.
            </h3>
            <p className="text-lg">
              Premium Clothing inspired nepal heritage, created for everyday
              <br />
              elegance
            </p>
            <div className="flex flex-wrap gap-5">
              <button
                type="submit"
                className="px-[18px] py-[10px] bg-[#700d1d] text-white rounded-lg cursor-pointer"
              >
                Shop Collection
              </button>
              <button
                type="submit"
                className="px-[12px] py-[8px] border  border-[#700d1d] rounded-lg cursor-pointer"
              >
                Explore New Arrivals
              </button>
            </div>
          </div>
        </div>
        <div className="p-5  font-serif">
          <div className="text-center">
            <p className="text-[#700d1d]">Browse</p>
            <h2 className="text-4xl">Our Categories</h2>
            <p className="">
              Explore timeless clothing made for every occasion.
            </p>
          </div>
          <div className="flex gap-5 p-[16px]">
            <div className="w-[25%] px-[20px] py-[26px] border border-[#070707] flex flex-col rounded-lg gap-5 cursor-pointer hover:shadow-lg shadow-black">
              <p className="text-center">Traditional Dress</p>
            </div>
            <div className="w-[25%] px-[20px] py-[26px] border border-[#070707] flex flex-col rounded-lg gap-5 cursor-pointer hover:shadow-lg shadow-black">
              <p className="text-center">Womens</p>
            </div>
            <div className="w-[25%] px-[20px] py-[26px] border border-[#070707] flex flex-col rounded-lg gap-5 cursor-pointer hover:shadow-lg shadow-black">
              <p className="text-center">Mans</p>
            </div>
          </div>

          <div className="text-center p-[20px]">
            <p className="text-[#700d1d] text-[20px]">Just In</p>
            <h2 className="text-[38px] font">New Arrivals</h2>
            <p>Fresh styles designed for comfort, confidence, and culture.</p>
          </div>

          <div className="flex gap-5">
            <div className="w-full max-w-[250px] min-h-[200px]  bg-[#faf2f2] border border-[#ded6cb] rounded-[1.5rem] m-[10px] p-[20px] flex gap-5">
              <div className="cards p-[2px] ">
                <img
                  src={LinenKurti}
                  alt="Traditional cloths"
                  className="w-50 h-50  object-cover"
                />
                <div className=" border border-white w-full m-[2px] flex flex-col gap-2">
                  <h2>women linen kurti </h2>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={20} className="text-yellow-500" />
                    ))}
                  </div>
                  <div className="flex gap-6 p-4">
                    <p>Rs.10,000</p>
                    <ShoppingCart className="w-10 h-10 p-[10px] bg-[#9d3939] border border-[#ded6cb] cursor-pointer rounded-full flex items-center justify-center"></ShoppingCart>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full max-w-[250px] min-h-[200px]  bg-[#faf2f2] border border-[#ded6cb] rounded-[1.5rem] m-[10px] p-[20px] flex gap-5">
              <div className="cards p-[2px] ">
                <img
                  src={DauraSuruwal}
                  alt="Traditional cloths"
                  className="w-50 h-50  object-cover"
                />
                <div className=" border border-white w-full m-[2px] flex flex-col gap-2">
                  <h2>Classic daura suruwal</h2>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={20} className="text-yellow-500" />
                    ))}
                  </div>
                  <div className="flex gap-6 p-4">
                    <p>Rs.10,000</p>
                    <ShoppingCart className="w-10 h-10 p-[10px] bg-[#9d3939] border border-[#ded6cb] rounded-full flex items-center cursor-pointer justify-center"></ShoppingCart>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full max-w-[250px] min-h-[200px]  bg-[#faf2f2] border border-[#ded6cb] rounded-[1.5rem] m-[10px] p-[20px] flex gap-5">
              <div className="cards p-[2px] ">
                <img
                  src={LinenKurti}
                  alt="Traditional cloths"
                  className="w-50 h-50  object-cover"
                />
                <div className=" border border-white w-full m-[2px] flex flex-col gap-2">
                  <h2>women linen kurti </h2>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={20} className="text-yellow-500" />
                    ))}
                  </div>
                  <div className="flex gap-6 p-4">
                    <p>Rs.10,000</p>
                    <ShoppingCart className="w-10 h-10 p-[10px] bg-[#9d3939] border border-[#ded6cb] cursor-pointer rounded-full flex items-center justify-center"></ShoppingCart>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center p-[20px]">
            <p className="text-[#700d1d] text-[20px]">Most Loved</p>
            <h2 className="text-[38px] font">Best Sellers</h2>
            <p>Customer-favorite outfits for everyday and special occasions.</p>
          </div>

          <div className="flex gap-5">
            <div className="w-full max-w-[250px] min-h-[200px]  bg-[#faf2f2] border border-[#ded6cb] rounded-[1.5rem] m-[10px] p-[20px] flex gap-5">
              <div className="cards p-[2px] ">
                <img
                  src={DauraSuruwal}
                  alt="Traditional cloths"
                  className="w-50 h-50  object-cover"
                />
                <div className=" border border-white w-full m-[2px] flex flex-col gap-2">
                  <h2>Classic daura suruwal</h2>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={20} className="text-yellow-500" />
                    ))}
                  </div>
                  <div className="flex gap-6 p-4">
                    <p>Rs.10,000</p>
                    <ShoppingCart className="w-10 h-10 p-[10px] bg-[#9d3939] border border-[#ded6cb] rounded-full flex items-center cursor-pointer justify-center"></ShoppingCart>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full max-w-[250px] min-h-[200px]  bg-[#faf2f2] border border-[#ded6cb] rounded-[1.5rem] m-[10px] p-[20px] flex gap-5">
              <div className="cards p-[2px] ">
                <img
                  src={LinenKurti}
                  alt="Traditional cloths"
                  className="w-50 h-50  object-cover"
                />
                <div className=" border border-white w-full m-[2px] flex flex-col gap-2">
                  <h2>women linen kurti </h2>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={20} className="text-yellow-500" />
                    ))}
                  </div>
                  <div className="flex gap-6 p-4">
                    <p>Rs.10,000</p>
                    <ShoppingCart className="w-10 h-10 p-[10px] bg-[#9d3939] border border-[#ded6cb] cursor-pointer rounded-full flex items-center justify-center"></ShoppingCart>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full max-w-[250px] min-h-[200px]  bg-[#faf2f2] border border-[#ded6cb] rounded-[1.5rem] m-[10px] p-[20px] flex gap-5">
              <div className="cards p-[2px] ">
                <img
                  src={LinenKurti}
                  alt="Traditional cloths"
                  className="w-50 h-50  object-cover"
                />
                <div className=" border border-white w-full m-[2px] flex flex-col gap-2">
                  <h2>women linen kurti </h2>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={20} className="text-yellow-500" />
                    ))}
                  </div>
                  <div className="flex gap-6 p-4">
                    <p>Rs.10,000</p>
                    <ShoppingCart className="w-10 h-10 p-[10px] bg-[#9d3939] border border-[#ded6cb] cursor-pointer rounded-full flex items-center justify-center"></ShoppingCart>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-5 my-2 p-5 ">
            <div className="w-full border border-[#644B11] rounded-lg p-5 cursor-pointer hover:shadow-sm shadow-[#700d1d]">
              <p className="">Authentic Nepali Inspiration</p>
              <p>Designs rooted in culture and made for modern living.</p>
            </div>
            <div className="w-full border border-[#644B11]  rounded-lg p-5  hover:shadow-sm shadow-[#700d1d]">
              <p className="">Comfortable Fabrics</p>
              <p>Soft, wearable pieces made for everyday confidence.</p>
            </div>
            <div className="w-full border border-[#644B11] rounded-lg  p-5  hover:shadow-sm shadow-[#700d1d]">
              <p className="">Timeless Style</p>
              <p>Clothing that feels elegant today and relevant tomorrow.</p>
            </div>
            <div className="w-full border border-[#644B11] rounded-lg  p-5  hover:shadow-sm shadow-[#700d1d]">
              <p className="">Easy Shopping</p>
              <p>
                Browse, wishlist, cart, and checkout with a smooth experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
