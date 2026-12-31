import React from "react";
import { Link } from "react-router-dom";
import cover from "../../assets/Aboutpage/cover1.png";

function About() {
  return (
    <div className="container mx-auto">
      <div className="bg-[#f5f2ef] font-serif">
        {/* Hero Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 p-5 md:p-10">
          <div className="flex flex-col gap-5 md:w-1/2">
            <p className="text-[#700d1d] text-lg">Our Story</p>

            <h1 className="text-4xl md:text-6xl">Wear Your Identity</h1>

            <p className="text-[#700d1d] text-lg">
              Novara Fashion is a premium Nepali clothing store built around
              comfort, culture, and everyday confidence.
            </p>

            <div className="flex flex-wrap gap-5">
              <Link
                to="/collection"
                className="px-4 py-2 bg-[#700d1d] text-white rounded-lg hover:bg-[#500914] transition"
              >
                Explore Collection
              </Link>

              <Link
                to="/contact"
                className="px-4 py-2 border border-[#700d1d] text-[#700d1d] rounded-lg hover:bg-[#700d1d] hover:text-white transition"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="w-full md:w-1/2 h-[300px] md:h-[450px] border border-[#bb9191] p-3 md:p-5 rounded-3xl">
            <img
              src={cover}
              alt="Novara Fashion collection"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>

        {/* Brand Story */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 p-5 md:p-10">
          <div className="w-full md:w-[40%] h-[300px] md:h-[400px] border border-[#bb9191] p-3 md:p-5 rounded-3xl">
            <img
              src={cover}
              alt="Novara Fashion brand story"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          <div className="w-full md:w-[55%] flex flex-col gap-5">
            <p className="text-[#700d1d] text-lg">Brand Story</p>

            <h1 className="text-3xl md:text-4xl">
              Modern Clothing Rooted in Nepali Elegance
            </h1>

            <p className="text-[#700d1d] text-lg">
              From everyday wear to festive looks, Novara brings style closer to
              you through clean design, wearable fabrics, and details that
              respect Nepali identity.
            </p>

            <div className="w-full p-6 border border-[#FFB400] rounded-2xl bg-white flex items-center justify-center">
              <p className="text-center">
                We believe clothing should feel like identity, not just fabric.
              </p>
            </div>
          </div>
        </div>

        {/* Mission and Vision */}
        <div className="p-5 flex flex-col md:flex-row gap-5">
          <div className="w-full md:w-1/2 p-8 border border-[#070707] rounded-2xl flex flex-col gap-5">
            <h1 className="text-4xl md:text-5xl text-[#700d1d]">Mission</h1>

            <p>
              To make premium Nepali clothing accessible, comfortable, and
              meaningful for everyday life.
            </p>
          </div>

          <div className="w-full md:w-1/2 p-8 border border-[#070707] rounded-2xl flex flex-col gap-5">
            <h1 className="text-4xl md:text-5xl text-[#700d1d]">Vision</h1>

            <p>
              To build a clothing brand that carries Nepali identity with modern
              confidence.
            </p>
          </div>
        </div>

        {/* Brand Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 bg-[#2C2004] my-2 p-5">
          <div className="border border-[#644B11] p-5 text-[#EAE6DD] rounded-lg">
            <p className="text-3xl text-[#FFB400]">2022</p>
            <p>Founded in Nepal</p>
          </div>

          <div className="border border-[#644B11] p-5 text-[#EAE6DD] rounded-lg">
            <p className="text-3xl text-[#FFB400]">5K+</p>
            <p>Pieces Delivered</p>
          </div>

          <div className="border border-[#644B11] p-5 text-[#EAE6DD] rounded-lg">
            <p className="text-3xl text-[#FFB400]">9</p>
            <p>Style Categories</p>
          </div>

          <div className="border border-[#644B11] p-5 text-[#EAE6DD] rounded-lg">
            <p className="text-3xl text-[#FFB400]">15K+</p>
            <p>Happy Shoppers</p>
          </div>
        </div>

        {/* Final CTA Section */}
        <div className="flex flex-col gap-8 bg-[#060503] my-5 p-8 md:p-12 rounded-3xl">
          <div className="flex flex-col gap-5 text-center items-center">
            <p className="text-lg text-[#FFB400] tracking-widest">
              BEGIN YOUR JOURNEY
            </p>

            <h1 className="text-4xl md:text-6xl text-[#EAE6DD]">
              Discover Novara Fashion
            </h1>

            <p className="text-lg md:text-2xl text-[#FFB400]">
              Discover premium pieces made for every occasion, from everyday
              wear to festive looks.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 justify-center">
            <Link
              to="/collection"
              className="px-5 py-3 bg-[#700d1d] text-white rounded-lg hover:bg-[#500914] transition"
            >
              Explore Collection
            </Link>

            <Link
              to="/contact"
              className="px-5 py-3 border border-[#700d1d] text-[#EAE6DD] rounded-lg hover:bg-[#700d1d] transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
