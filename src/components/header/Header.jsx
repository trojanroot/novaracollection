import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/logo/logo.png";
import { Heart, ShoppingCart, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigation  = useNavigate();
  return (
    <>
      <header className=" bg-[#201d1d] px-8 py-3">
        <div className="container">
          <div className="container grid grid-cols-[1fr_auto_1fr] items-center">
            <div className="text-yellow-300 flex items-center gap-5">
              <img
                src={Logo}
                alt="img"
                className="h-20 w-20 rounded-full object-cover"
              />
              <h2 className="text-2xl ">Novara Fashion</h2>
            </div>
            <nav className="flex items-center gap-8 text-white">
              <Link to="/" className="text-yellow-300">
                Home
              </Link>
              <Link to="/about" className="hover:text-yellow-300">
                About
              </Link>
              <Link to="/collection" className="hover:text-yellow-300">
                Collection
              </Link>
              <Link to="/contact" className="hover:text-yellow-300">
                Contact
              </Link>
            </nav>
            <div className="flex items-center justify-end gap-5 text-white">
              <Heart className="h-6 w-6 cursor-pointer hover:text-yellow-300" />
              <ShoppingCart
                onClick={() => navigation("/cart")}
                className="h-6 w-6 cursor-pointer hover:text-yellow-300"
              />
              <User className="h-6 w-6 cursor-pointer hover:text-yellow-300" />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
