import React from "react";
import cover from "../../assets/Home/coverImage1.png";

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
                className="px-[18px] py-[10px] bg-[#700d1d] rounded-lg cursor-pointer"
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
      </div>
    </>
  );
}

export default Home;
