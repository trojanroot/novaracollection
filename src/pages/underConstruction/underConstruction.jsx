import React from "react";
import { useNavigate } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import img from "../../assets/underconstruction/img.png";

function underConstruction() {
  const navigate = useNavigate();
  return (
    <>
      <div className="flex flex-col gap-1">
        <div className="relative h-[550px] w-full overflow-hidden">
          <img
            src={img}
            alt="Under Construction"
            className="h-full w-full object-contain"
          />
          <div className="absolute inset-0 flex flex-col items-start justify-center gap-3 px-10 md:px-20">
            <h1 className="text-4xl font-serif text-[#700d1d] md:text-5xl">
              Our website is <br />
              under construction
            </h1>
            <p className="text-gray-600">
              We're working hard to bring this page to you.
              <br />
              Please check back soon!
            </p>
            <button
              onClick={() => navigate("/")}
              className="w-fit rounded-lg bg-[#700d1d] px-[18px] py-[10px] text-white cursor-pointer transition duration-300 hover:bg-[#4e0915]"
            >
              Back To Home
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-2 py-2">
        <h3 className="text-lg font-medium text-[#700d1d]">Follow us</h3>
        <div className="flex items-center gap-5 text-[#700d1d]">
          <FaFacebook className="h-5 w-5 cursor-pointer" />
          <FaInstagram className="h-5 w-5 cursor-pointer" />
          <FaTwitter className="h-5 w-5 cursor-pointer" />
        </div>
      </div>
    </>
  );
}

export default underConstruction;
