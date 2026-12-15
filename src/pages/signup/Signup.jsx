import React from "react";

function Signup() {
  return (
    <>
      <div className="min-h-screen bg-[#f5f2ef] flex items-center justify-center px-4 py-8 boarder-t-[3px] boarder-[#302b29]">
        <div className="w-full max-w-[520px] bg-[#fffaf6] boader boader-[#e2d9ce]  rounded-[10px] px-6 sm:py-[38px] ">
          <div className="text-center mb-9">
            <h1 className="font-serif text-[32px]">Create Account</h1>
            <p className="text-[16px] text-[#292421]">
              Join to Novara Fashion family
            </p>
          </div>
          <form>
            <div className="grid grid-cols-2 gap-5">
              <div className="mb-[18px]">
                <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full h-[48px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
                />
              </div>
              <div className="mb-[18px]">
                <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
                  Email
                </label>
                <input
                  type="text"
                  className="w-full h-[48px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
                />
              </div>
              <div className="mb-[18px]">
                <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
                  Phone Number
                </label>
                <input
                  type="text"
                  className="w-full h-[48px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
                />
              </div>
              <div className="mb-[18px]">
                <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
                  Address
                </label>
                <input
                  type="text"
                  className="w-full h-[48px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
                />
              </div>
              <div className="mb-[18px]">
                <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
                  Password
                </label>
                <input
                  type="text"
                  className="w-full h-[48px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
                />
              </div>
              <div className="mb-[18px]">
                <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
                  Confirm Password
                </label>
                <input
                  type="text"
                  className="w-full h-[48px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full h-[48px] bg-[#700d1d] hover:bg-[#570914] text-white rounded-[7px] tracking-[1.5px] font-medium "
            >
              Create Account
            </button>
          </form>

          <div className="flex items-center gap-3 my-[29px]">
            <div className="flex-1 h-px bg-[#ded6cb]"></div>
            <span className="text-[14px] tracking-[1px] text-[#292421]">
              OR
            </span>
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
            Already have an account?{" "}
            <a href="/signup" className="text-[#700d1d] hover:underline">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </>
  );
}

export default Signup;
