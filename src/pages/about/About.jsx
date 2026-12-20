import React from "react";
import cover from "../../assets/Aboutpage/cover.png";

function About() {
  return (
    <>
      <div className="container">
        <div className="bg-[#f5f2ef] font-serif">
          <div className="flex justify-between p-5 ">
            <div className="flex flex-col gap-5">
              <p className="text-[#FFB400]">Our Story</p>
              <h1 className="text-6xl">Wear Your Identity</h1>
              <p className="text-[#FFB400] text-lg">
                Novara fashion is a premium Nepali clothing store built around
                comfort, culture, and <br /> everyday confidence.
              </p>
              <div className=" flex gap-5">
                <button
                  type="submit"
                  className="px-[12px] py-[8px] bg-[#700d1d] rounded-lg cursor-pointer"
                >
                  Explore Collection
                </button>
                <button
                  type="submit"
                  className="px-[12px] py-[8px] border  border-[#700d1d] rounded-lg cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </div>
            <div className="w-[50%] h-[450px] border border-[#bb9191] p-5 rounded-4xl ">
              <img
                src={cover}
                alt="image of the cover"
                className="w-[700px] h-[400px] "
              />
            </div>
          </div>
          <div className="flex justify-between p-5 ">
            <div className="w-[35%] h-[450px] border border-[#bb9191] p-5 rounded-4xl ">
              <img
                src={cover}
                alt="image of the cover"
                className="w-[700px] h-[400px] "
              />
            </div>
            <div className="font-serif flex flex-col gap-5">
              <p className="text-[#FFB400]">Brand Story</p>
              <h1 className="text-4xl">
                Modern Clothing Rooted in Nepali Elegance
              </h1>
              <p className="text-[#FFB400] text-lg">
                From everyday wear to festive looks, Pahiran brings style closer
                to you through clean design,
                <br /> wearable fabrics, and details that respect Nepali
                identity.
              </p>
              <div className="w-full h-[20%] border border-[#FFB400] rounded-2xl bg-white flex items-center justify-center">
                <p>
                  We believe clothing should feel like identity, not just
                  fabric.
                </p>
              </div>
            </div>
          </div>
          <div className="p-5 flex gap-5">
            <div className="w-1/2 p-[35px] border border-[#070707] flex flex-col  gap-5 ">
              <h1 className="text-5xl text-[#700d1d]">Mission</h1>
              <p>
                To make premium Nepali clothing accessile, comfortable, and
                meaningful for everyday life.
              </p>
            </div>
            <div className="w-1/2 p-[35px] border border-[#070707] flex flex-col  gap-5 ">
              <h1 className="text-5xl text-[#700d1d]">Vision</h1>
              <p>
                To build a clothing brand that carries Nepali identity with
                modern confidence.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-5 border bg-[#2C2004] my-2 p-5 ">
            <div className="w-full border border-[#644B11] p-5 text-[#EAE6DD]">
              <p className="text-[#EAE6DD]">2022</p>
              <p>Founded in Nepal</p>
            </div>
            <div className="w-full border border-[#644B11] p-5 text-[#EAE6DD]">
              <p className="text-[#EAE6DD]">5K+</p>
              <p>Pieces Delivered</p>
            </div>
            <div className="w-full border border-[#644B11] p-5 text-[#EAE6DD]">
              <p className="text-[#EAE6DD]">9</p>
              <p>Style Categories</p>
            </div>
            <div className="w-full border border-[#644B11] p-5 text-[#EAE6DD]">
              <p className="text-[#EAE6DD]">15K+</p>
              <p>Happy Shoppers</p>
            </div>
          </div>
          <div className="flex flex-col gap-5 border bg-[#060503] my-2 p-5 rounded-4xl ">
            <div className="flex flex-col gap-5 text-center justify-center">
              <p className="text-xg text-[#FFB400]">BEGIN YOUR JOURNEY</p>
              <h1 className="text-6xl text-[#EAE6DD]">
                Disover novara fashion
              </h1>
              <p className="text-2xl text-[#FFB400]">
                Discover premium pieces made for every occasion, from everyday
                wear to festive looks.
              </p>
            </div>
            <div className="flex gap-5 justify-center">
              <button
                type="submit"
                className="px-[12px] py-[8px] bg-[#700d1d] rounded-lg cursor-pointer"
              >
                Explore Collection
              </button>
              <button
                type="submit"
                className="px-[12px] py-[8px] border border-[#700d1d] text-[#EAE6DD] rounded-lg cursor-pointer"
              >
                Contact US
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
