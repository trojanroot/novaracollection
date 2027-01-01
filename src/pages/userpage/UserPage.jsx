
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Heart,
  ShoppingBag,
  LogOut,
  Settings,
} from "lucide-react";

function UserPage() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");
    navigate("/signin");
  };

  return (
    <div className="min-h-screen bg-[#f5f2ef] px-4 py-10 border-t-[3px] border-[#302b29]">
      <div className="max-w-6xl mx-auto">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-sm text-[#77706b] mb-2">
            Home / My Account
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#211d1a]">
            My Account
          </h1>

          <p className="text-[#655e59] mt-2">
            Welcome to your Novara Fashion account.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

          {/* Sidebar */}
          <div className="bg-[#fffaf6] border border-[#e2d9ce] rounded-[10px] p-6 h-fit">

            <div className="flex items-center gap-4 pb-6 border-b border-[#ded6cb]">
              <div className="w-14 h-14 rounded-full bg-[#700d1d] text-white flex items-center justify-center">
                <User size={28} />
              </div>

              <div className="min-w-0">
                <h2 className="font-serif text-lg text-[#211d1a]">
                  {user.name || "Customer"}
                </h2>
                <p className="text-sm text-[#77706b] truncate">
                  {user.email || "No email"}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2">

              <Link
                to="/account"
                className="flex items-center gap-3 p-3 rounded-md bg-[#700d1d] text-white"
              >
                <User size={19} />
                My Account
              </Link>

              <Link
                to="/account/profile"
                className="flex items-center gap-3 p-3 rounded-md text-[#292421] hover:bg-[#f5eee8] transition"
              >
                <Settings size={19} />
                My Profile
              </Link>

              <Link
                to="/account/orders"
                className="flex items-center gap-3 p-3 rounded-md text-[#292421] hover:bg-[#f5eee8] transition"
              >
                <Package size={19} />
                My Orders
              </Link>

              <Link
                to="/account/wishlist"
                className="flex items-center gap-3 p-3 rounded-md text-[#292421] hover:bg-[#f5eee8] transition"
              >
                <Heart size={19} />
                My Wishlist
              </Link>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 p-3 rounded-md text-[#700d1d] hover:bg-[#f5eee8] transition"
              >
                <LogOut size={19} />
                Logout
              </button>

            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">

            {/* Welcome Card */}
            <div className="bg-[#fffaf6] border border-[#e2d9ce] rounded-[10px] p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-[#211d1a] mb-2">
                Hello, {user.name || "Customer"}!
              </h2>

              <p className="text-[#655e59]">
                Welcome back to Novara Fashion. Manage your personal
                information and shopping activities here.
              </p>
            </div>

            {/* Personal Information */}
            <div className="bg-[#fffaf6] border border-[#e2d9ce] rounded-[10px] p-6 sm:p-8">

              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-2xl text-[#211d1a]">
                  Personal Information
                </h2>

                <Link
                  to="/account/profile"
                  className="text-sm text-[#700d1d] hover:underline"
                >
                  Edit Profile
                </Link>
              </div>

              <div className="space-y-5">

                <div className="flex items-start gap-4">
                  <User className="text-[#700d1d] mt-1" size={20} />
                  <div>
                    <p className="text-sm text-[#77706b]">Full Name</p>
                    <p className="text-[#211d1a] font-medium">
                      {user.name || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="text-[#700d1d] mt-1" size={20} />
                  <div>
                    <p className="text-sm text-[#77706b]">Email Address</p>
                    <p className="text-[#211d1a] font-medium">
                      {user.email || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="text-[#700d1d] mt-1" size={20} />
                  <div>
                    <p className="text-sm text-[#77706b]">Phone Number</p>
                    <p className="text-[#211d1a] font-medium">
                      {user.phone || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="text-[#700d1d] mt-1" size={20} />
                  <div>
                    <p className="text-sm text-[#77706b]">Address</p>
                    <p className="text-[#211d1a] font-medium">
                      {user.address || "Not provided"}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Shopping Card */}
            <div className="bg-[#700d1d] rounded-[10px] p-7 sm:p-8 text-white">
              <ShoppingBag size={32} className="mb-4 text-[#e2c49f]" />

              <h2 className="font-serif text-2xl mb-2">
                Discover Our Collection
              </h2>

              <p className="text-[#f3e6e2] mb-6">
                Explore our latest Nepali fashion and find something
                special for yourself.
              </p>

              <Link
                to="/collection"
                className="inline-block bg-[#fffaf6] text-[#700d1d] px-6 py-3 rounded-[5px] hover:bg-[#f5eee8] transition font-medium"
              >
                Continue Shopping
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default UserPage;
