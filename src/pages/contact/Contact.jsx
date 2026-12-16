import React from "react";

function Contact() {
  return (
    <>
      <div className="bg-[#f5f2ef] font-serif text-center p-[18px]">
        <div className="">
          <h1 className="text-[#570914] ">GET IN TOUCH</h1>
          <p className="text-[32px]">Contact Us</p>
        </div>
        <div className="flex items-center my-[29px]">
          <div className="flex-1 h-px bg-[#ded6cb]"></div>
          <hr className="text-[14px] tracking-[1px] text-[#292421]"></hr>
          <div className="flex-1 h-px bg-[#ded6cb]"></div>
        </div>
        <div className="grid grid-cols-2">
          <div className="grid font-serif">
            <h1 className="text-3xl ">Visit Our Atelier</h1>
            <p className="">
              We'd love to welcome you to our showroom for a personal
              <br />
              consultation. Schedule an appointment or simply walk in.
            </p>
            <div className=" my-[18px] border border-1 border-[#ded6cb] rounded-[1.5rem] m-[18px] p-5 gap-4">
              <h1>ADDRESS</h1>
              <p>Budhanilkantha-11, Kapan</p>
            </div>
            <div className=" my-[18px] border border-1 border-[#ded6cb] rounded-[1.5rem] m-[18px] p-5 gap-4">
              <h1>Phone</h1>
              <p>+977 9765970087</p>
            </div>
            <div className=" my-[18px] border border-1 border-[#ded6cb] rounded-[1.5rem] m-[18px] p-5 gap-4">
              <h1>Email</h1>
              <p>thapaaryan926@gmail.com</p>
            </div>
            <div className=" my-[18px] border border-1 border-[#ded6cb] rounded-[1.5rem] m-[18px] p-5 gap-4">
              <h1>Hours</h1>
              <p>MON-FRI:10AM - 7PM | SUN: 12PM-5PM</p>
            </div>
          </div>

          <div className="w-full bg-[#f5f2ef] py-10 px-4">
            <div className="w-full max-w-[600px] mx-auto bg-[#fcfaf7] border border-[#ded6cb] rounded-[36px] shadow-[0_15px_35px_rgba(0,0,0,0.12)] px-7 py-8 sm:px-[30px] sm:py-8">
              <form className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className=" text-sm tracking-[2px]">
                    NAME
                  </label>
                  <input
                    type="text"
                    className="w-full h-[62px] border border-[#d8d0c6] rounded-lg px-4 bg-transparent outline-none focus:border-[#700d1d]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className=" text-sm tracking-[2px]">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    className="w-full h-[62px] border border-[#d8d0c6] rounded-lg px-4 bg-transparent outline-none focus:border-[#700d1d]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm tracking-[2px]">
                    SUBJECT
                  </label>
                  <input
                    type="text"
                    className="w-full h-[62px] border border-[#d8d0c6] rounded-lg px-4 bg-transparent outline-none focus:border-[#700d1d]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm tracking-[2px]">
                    MESSAGE
                  </label>
                  <textarea
                    rows={6}
                    className="w-full h-[182px] border border-[#d8d0c6] rounded-lg px-4 py-3 bg-transparent outline-none focus:border-[#700d1d] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-[60px] bg-[#700d1d] hover:bg-[#570914] text-white rounded-lg tracking-[2px] font-medium transition-colors mt-2"
                >
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
