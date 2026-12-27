import React from "react";
import Logo from "../../assets/logo/logo.png";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <>
      <footer className="bg-[#201d1d] px-8 py-3">
        <div className="container">
          <div className="container grid grid-cols-5 items-center">
            <div>
              <img
                src={Logo}
                alt="Logo of company"
                className="h-20 w-20 rounded-full object-cover"
              />
              <h4 className="text-yellow-300">Novara Fashion</h4>
              <p className="text-white">
                Premium Nepali clothing crafted for comfort,
                <br /> culture, and modern style.
              </p>
              <p className="text-white">Connect With US</p>
              <div className="py-5 flex text-white gap-5 items-center">
                <FaFacebook className="h-5 w-5 cursor-pointer hover:hover:text-yellow-300" />
                <FaInstagram className="h-5 w-5 cursor-pointer hover:hover:text-yellow-300" />
                <FaTwitter className="h-5 w-5 cursor-pointer hover:hover:text-yellow-300" />
              </div>
            </div>
            <div className="text-white list-none">
              <h4 className="text-yellow-300">Shop</h4>
              <li className="cursor-pointer hover:text-yellow-100">
                Traditional Clothing
              </li>
              <li className="cursor-pointer hover:text-yellow-100">Women</li>
              <li className="cursor-pointer hover:text-yellow-100">Mens</li>
            </div>
            <div className="text-white ">
              <h4 className="text-yellow-300">Company</h4>
              <div className="grid">
                <Link
                  to="/about"
                  className="cursor-pointer hover:text-yellow-100"
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="cursor-pointer hover:text-yellow-100"
                >
                  Contact
                </Link>
                <Link
                  to="/collection"
                  className="cursor-pointer hover:text-yellow-100"
                >
                  Our Collection
                </Link>
                <Link
                  to="/underconstruction"
                  className="cursor-pointer hover:text-yellow-100"
                >
                  Track Order
                </Link>
              </div>
            </div>
            <div className="text-white">
              <h4 className="text-yellow-100">Customer Care</h4>
              <div className="grid ">
                <Link
                  to="/underconstruction"
                  className="cursor-pointer hover:text-yellow-100"
                >
                  Help Center
                </Link>
                <Link
                  to="/underconstruction"
                  className="cursor-pointer hover:text-yellow-100"
                >
                  Shipping Information
                </Link>
                <Link
                  to="/underconstruction"
                  className="cursor-pointer hover:text-yellow-100"
                >
                  Return & exchange
                </Link>
                <Link
                  to="/underconstruction"
                  className="cursor-pointer hover:text-yellow-100"
                >
                  Size Guide
                </Link>
                <Link
                  to="/underconstruction"
                  className="cursor-pointer hover:text-yellow-100"
                >
                  FAQs
                </Link>
              </div>
            </div>
            <div className="text-white">
              <h4 className="text-yellow-300">Contact </h4>
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="text-white mt-1 shrink-0" />
                  <p className="text-base leading-6">Kapan , kathmandu</p>
                </div>
                <div className="flex items-center gap-4 cursor-pointer hover:text-yellow-100">
                  <Phone size={20} className="text-white " />
                  <p>9765970087</p>
                </div>
                <div className="flex items-center gap-4 cursor-pointer hover:text-yellow-100">
                  <Mail size={20} className="text-white " />
                  <p>novarafashion@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-5">
            <div className="flex flex-cols  justify-between">
              <p className="text-sm text-yellow-100">
                All rights reserved by Novara Fashion
              </p>
              <p className="text-sm text-yellow-100">
                Cash on Delivery • Secure Payment • Easy Returns
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
