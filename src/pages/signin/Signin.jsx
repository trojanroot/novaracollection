
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Sign In Function
  const handleSignin = (e) => {
    e.preventDefault();

    // Get registered users
    const registeredUsers =
      JSON.parse(localStorage.getItem("registeredUsers")) || [];

    // Find user with matching email and password
    const foundUser = registeredUsers.find(
      (user) =>
        user.email === email.trim() &&
        user.password === password
    );

    if (foundUser) {
      // Save logged-in user details
      const loggedInUser = {
        name: foundUser.name,
        email: foundUser.email,
        phone: foundUser.phone,
        address: foundUser.address,
      };

      localStorage.setItem(
        "user",
        JSON.stringify(loggedInUser)
      );

      localStorage.setItem("isLoggedIn", "true");

      // Redirect to User Page
      navigate("/account");
    } else {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f2ef] flex items-center justify-center px-4 py-8 border-t-[3px] border-[#302b29]">

      <div className="w-full max-w-[520px] bg-[#fffaf6] border border-[#e2d9ce] rounded-[10px] px-6 sm:px-[37px] py-9 sm:py-[38px]">

        {/* Heading */}
        <div className="text-center mb-9">
          <h1 className="font-serif text-[32px] sm:text-[36px] text-[#211d1a] mb-1">
            Welcome Back
          </h1>

          <p className="text-[16px] text-[#292421]">
            Sign in to your Novara Fashion Account
          </p>
        </div>

        {/* Sign In Form */}
        <form onSubmit={handleSignin}>

          {/* Email */}
          <div className="mb-[18px]">
            <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
              EMAIL
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              required
              placeholder="Enter your email"
              className="w-full h-[58px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
            />
          </div>

          {/* Password */}
          <div className="mb-[18px]">
            <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
              PASSWORD
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              required
              placeholder="Enter your password"
              className="w-full h-[58px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
            />
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-600 text-sm mb-4">
              {error}
            </p>
          )}

          {/* Remember Me and Forgot Password */}
          <div className="flex items-center justify-between gap-2 mb-[27px]">

            <label className="flex items-center gap-2 text-[14px] text-[#292421] cursor-pointer">
              <input
                type="checkbox"
                className="w-[19px] h-[19px] accent-[#700d1d] cursor-pointer"
              />
              Remember me
            </label>

            <Link
              to="/forgot-password"
              className="text-[14px] text-[#650c1a] hover:underline"
            >
              Forgot Password?
            </Link>

          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full h-[56px] bg-[#700d1d] hover:bg-[#570914] text-white rounded-[7px] tracking-[1.5px] font-medium transition-colors"
          >
            SIGN IN
          </button>

        </form>

        {/* OR Divider */}
        <div className="flex items-center gap-3 my-[29px]">
          <div className="flex-1 h-px bg-[#ded6cb]"></div>

          <span className="text-[14px] tracking-[1px] text-[#292421]">
            OR
          </span>

          <div className="flex-1 h-px bg-[#ded6cb]"></div>
        </div>

        {/* Social Login */}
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

        {/* Sign Up Link */}
        <p className="text-center text-[16px] text-[#292421] mt-[29px]">
          Don't have an account?{" "}

          <Link
            to="/signup"
            className="text-[#700d1d] hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Signin;
