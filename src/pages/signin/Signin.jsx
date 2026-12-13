import React, { useState } from "react";

function Signin() {
  return (
    <div className="min-h-screen bg-[#f5f2ef] flex items-center justify-center px-4 py-8 border-t-[3px] border-[#302b29]">
      <div className="w-full max-w-[520px] bg-[#fffaf6] border border-[#e2d9ce] rounded-[10px] px-6 sm:px-[37px] py-9 sm:py-[38px]">
        <div className="text-center mb-9">
          <h1 className="font-serif text-[32px] sm:text-[36px] text-[#211d1a] mb-1">
            Welcome Back
          </h1>
          <p className="text-[16px] text-[#292421]">
            Sign in to your Novara Fashion Account
          </p>
        </div>

        <form>
          <div className="mb-[18px]">
            <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
              EMAIL
            </label>

            <input
              type="email"
              required
              className="w-full h-[58px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
            />
          </div>

          <div className="mb-[18px]">
            <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
              PASSWORD
            </label>

            <div className="relative">
              <input
                type={"password"}
                required
                className="w-full h-[58px] border border-[#ded6cb] rounded-[5px] px-4 pr-12 outline-none focus:border-[#690b19] bg-transparent"
              />

              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#211d1a] hover:text-[#710c1b]"
              ></button>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 mb-[27px]">
            <label className="flex items-center gap-2 text-[14px] text-[#292421] cursor-pointer">
              <input
                type="checkbox"
                className="w-[19px] h-[19px] accent-[#700d1d] cursor-pointer"
              />
              Remember me
            </label>

            <a
              href="/forgot-password"
              className="text-[14px] text-[#650c1a] hover:underline"
            >
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full h-[56px] bg-[#700d1d] hover:bg-[#570914] text-white rounded-[7px] tracking-[1.5px] font-medium transition-colors"
          >
            SIGN IN
          </button>
        </form>

        <div className="flex items-center gap-3 my-[29px]">
          <div className="flex-1 h-px bg-[#ded6cb]"></div>
          <span className="text-[14px] tracking-[1px] text-[#292421]">OR</span>
          <div className="flex-1 h-px bg-[#ded6cb]"></div>
        </div>
        <div className="space-y-[13px]">
          <button
            type="button"
            className="w-full h-[53px] border border-[#ded6cb] rounded-[5px] hover:bg-[#f5eee8] transition-colors tracking-[1.4px] text-[15px] text-[#292421] flex items-center justify-center gap-3"
          >
            CONTINUE WITH GOOGLE
          </button>

          <button
            type="button"
            className="w-full h-[53px] border border-[#ded6cb] rounded-[5px] hover:bg-[#f5eee8] transition-colors tracking-[1.4px] text-[15px] text-[#292421] flex items-center justify-center gap-3"
          >
            CONTINUE WITH FACEBOOK
          </button>
        </div>
        <p className="text-center text-[16px] text-[#292421] mt-[29px]">
          Don't have an account?{" "}
          <a href="/signup" className="text-[#700d1d] hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}

export default Signin;
