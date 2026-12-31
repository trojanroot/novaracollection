
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const registeredUsers =
      JSON.parse(localStorage.getItem("registeredUsers")) || [];

    const emailExists = registeredUsers.some(
      (user) => user.email === email
    );

    if (emailExists) {
      setError("This email is already registered. Please sign in.");
      return;
    }

    const newUser = {
      name,
      email,
      phone,
      address,
      password,
    };

    registeredUsers.push(newUser);

    localStorage.setItem(
      "registeredUsers",
      JSON.stringify(registeredUsers)
    );

    // Redirect to Sign In after registration
    navigate("/signin");
  };

  return (
    <div className="min-h-screen bg-[#f5f2ef] flex items-center justify-center px-4 py-8 border-t-[3px] border-[#302b29]">
      <div className="w-full max-w-[620px] bg-[#fffaf6] border border-[#e2d9ce] rounded-[10px] px-6 sm:px-[37px] py-9">

        <div className="text-center mb-9">
          <h1 className="font-serif text-[32px] sm:text-[36px] text-[#211d1a]">
            Create Account
          </h1>
          <p className="text-[16px] text-[#292421]">
            Join the Novara Fashion family
          </p>
        </div>

        <form onSubmit={handleSignup}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">

            <div className="mb-[18px]">
              <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
                FULL NAME
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your full name"
                className="w-full h-[48px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
              />
            </div>

            <div className="mb-[18px]">
              <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
                EMAIL
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Your email"
                className="w-full h-[48px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
              />
            </div>

            <div className="mb-[18px]">
              <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
                PHONE NUMBER
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder="Phone number"
                className="w-full h-[48px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
              />
            </div>

            <div className="mb-[18px]">
              <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
                ADDRESS
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                placeholder="Your address"
                className="w-full h-[48px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
              />
            </div>

            <div className="mb-[18px]">
              <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
                PASSWORD
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="Create password"
                className="w-full h-[48px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
              />
            </div>

            <div className="mb-[18px]">
              <label className="block text-[14px] tracking-[1.3px] mb-2 text-[#292421]">
                CONFIRM PASSWORD
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="Confirm password"
                className="w-full h-[48px] border border-[#ded6cb] rounded-[5px] px-4 outline-none focus:border-[#690b19] bg-transparent"
              />
            </div>
          </div>

          {error && (
            <p className="text-red-600 text-sm mb-4">{error}</p>
          )}

          <button
            type="submit"
            className="w-full h-[52px] bg-[#700d1d] hover:bg-[#570914] text-white rounded-[7px] tracking-[1.5px] font-medium transition-colors"
          >
            CREATE ACCOUNT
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
            className="w-full h-[53px] border border-[#ded6cb] rounded-[5px] hover:bg-[#f5eee8] transition-colors tracking-[1.4px] text-[15px] text-[#292421]"
          >
            CONTINUE WITH GOOGLE
          </button>

          <button
            type="button"
            className="w-full h-[53px] border border-[#ded6cb] rounded-[5px] hover:bg-[#f5eee8] transition-colors tracking-[1.4px] text-[15px] text-[#292421]"
          >
            CONTINUE WITH FACEBOOK
          </button>
        </div>

        <p className="text-center text-[16px] text-[#292421] mt-[29px]">
          Already have an account?{" "}
          <Link to="/signin" className="text-[#700d1d] hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
