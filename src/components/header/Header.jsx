import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "../../assets/logo/logo.png";
import { Heart, ShoppingCart, User } from "lucide-react";
import { useCart } from "../../pages/cart/CartContext";
function Header() {
  const navigation = useNavigate();
  const { totalItems } = useCart();
  // Reusable navigation styling
  const navStyle = ({ isActive }) =>
    `transition duration-200 ${
      isActive
        ? "text-yellow-300 font-semibold  border-yellow-300 pb-1"
        : "text-white hover:text-yellow-300"
    }`;
  return (
    <header className="bg-[#201d1d] px-8 py-3">
      <div className="container mx-auto">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center">
          {/* Logo */}
          <div className="text-yellow-300 flex items-center gap-5">
            <img
              src={Logo}
              alt="Novara Fashion Logo"
              className="h-20 w-20 rounded-full object-cover"
            />

            <h2 className="text-2xl">Novara Fashion</h2>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-8">
            <NavLink to="/" end className={navStyle}>
              Home
            </NavLink>

            <NavLink to="/about" className={navStyle}>
              About
            </NavLink>

            <NavLink to="/collection" className={navStyle}>
              Collection
            </NavLink>

            <NavLink to="/contact" className={navStyle}>
              Contact
            </NavLink>
          </nav>

          {/* Icons */}
          <div className="flex items-center justify-end gap-5 text-white">
            <Heart className="h-6 w-6 cursor-pointer hover:text-yellow-300 transition" />

            {/* Cart */}
            <button
              onClick={() => navigation("/cart")}
              className="relative cursor-pointer hover:text-yellow-300 transition"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="h-6 w-6" />

              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#700d1d] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button onClick={() => navigation("/account")}>
              <User className="h-6 w-6 cursor-pointer hover:text-yellow-300 transition" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
