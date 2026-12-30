
import React, { useEffect, useState } from "react";
import {
  CheckSquare,
  Square,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useCart } from "../cart/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const [selectedIds, setSelectedIds] = useState([]);

  // Automatically select newly added products
  useEffect(() => {
    setSelectedIds((current) => [
      ...current.filter((id) =>
        cart.some((item) => item.id === id)
      ),
      ...cart
        .filter((item) => !current.includes(item.id))
        .map((item) => item.id),
    ]);
  }, [cart]);

  // Select individual product
  const toggleSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id]
    );
  };

  // Select all products
  const toggleSelectAll = () => {
    if (selectedIds.length === cart.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(cart.map((item) => item.id));
    }
  };

  // Selected products
  const selectedProducts = cart.filter((item) =>
    selectedIds.includes(item.id)
  );

  // Calculate subtotal
  const subtotal = selectedProducts.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Calculate tax
  const tax = Math.round(subtotal * 0.08);

  // Shipping
  const shipping = 0;

  // Total amount
  const total = subtotal + tax + shipping;

  // Total selected quantity
  const totalItems = selectedProducts.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Format price
  const formatPrice = (price) =>
    `Rs.${price.toLocaleString("en-IN")}`;

  const allSelected =
    cart.length > 0 && selectedIds.length === cart.length;

  return (
    <div className="min-h-screen bg-[#f5f2ef] font-serif px-5 md:px-[40px] py-10">

      {/* Heading */}
      <div className="flex flex-wrap justify-between items-center gap-5 mb-10">

        <div>
          <p className="text-[#700d1d] text-sm tracking-[5px] uppercase">
            Your Selection
          </p>

          <h1 className="text-4xl md:text-5xl mt-2">
            Shopping Cart
          </h1>
        </div>

        {cart.length > 0 && (
          <button
            onClick={toggleSelectAll}
            className="flex items-center gap-2 border border-[#ded6cb] rounded-full px-5 py-3 hover:bg-white transition"
          >
            {allSelected ? (
              <CheckSquare size={20} className="text-[#700d1d]" />
            ) : (
              <Square size={20} className="text-[#700d1d]" />
            )}

            {allSelected ? "Deselect All" : "Select All"}
          </button>
        )}

      </div>

      {/* Empty Cart */}
      {cart.length === 0 ? (

        <div className="flex flex-col items-center justify-center text-center py-24 bg-[#faf8f5] rounded-[2rem] border border-[#ded6cb]">

          <ShoppingBag
            size={65}
            strokeWidth={1}
            className="text-[#700d1d] mb-5"
          />

          <h2 className="text-3xl mb-3">
            Your Cart is Empty
          </h2>

          <p className="text-gray-500 mb-6">
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link
            to="/collection"
            className="bg-[#700d1d] text-white px-7 py-3 rounded-full hover:bg-[#500914] transition"
          >
            Explore Collections
          </Link>

        </div>

      ) : (

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_0.95fr] gap-8 items-start">

          {/* Left Side */}
          <div className="flex flex-col gap-5">

            {cart.map((item) => (

              <div
                key={item.id}
                className="bg-[#faf8f5] border border-[#ded6cb] rounded-[2rem] p-5 md:p-6 flex flex-wrap md:flex-nowrap items-center gap-5 shadow-sm"
              >

                {/* Checkbox */}
                <button
                  onClick={() => toggleSelection(item.id)}
                  className="text-[#700d1d] cursor-pointer"
                >
                  {selectedIds.includes(item.id) ? (
                    <CheckSquare size={23} />
                  ) : (
                    <Square size={23} />
                  )}
                </button>

                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-[100px] h-[110px] md:w-[120px] md:h-[120px] object-cover rounded-2xl border border-[#ded6cb]"
                />

                {/* Details */}
                <div className="flex-1 min-w-[150px]">

                  <h2 className="text-lg md:text-xl capitalize">
                    {item.name}
                  </h2>

                  <p className="text-[#700d1d] mt-2">
                    {formatPrice(item.price)}
                  </p>

                  {/* Quantity */}
                  <div className="flex items-center border border-[#ded6cb] rounded-full w-fit mt-5 overflow-hidden">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="px-3 py-2 hover:bg-[#eee7df] cursor-pointer"
                    >
                      <Minus size={15} />
                    </button>

                    <span className="px-3">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="px-3 py-2 hover:bg-[#eee7df] cursor-pointer"
                    >
                      <Plus size={15} />
                    </button>

                  </div>

                </div>

                {/* Delete */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="border border-[#ded6cb] rounded-full p-3 hover:bg-[#700d1d] hover:text-white transition cursor-pointer"
                >
                  <Trash2 size={19} />
                </button>

              </div>

            ))}

          </div>

          {/* Right Side */}
          <div className="bg-[#faf8f5] border border-[#ded6cb] rounded-[2rem] p-6 md:p-8 shadow-sm lg:sticky lg:top-5">

            <h2 className="text-2xl md:text-3xl mb-5">
              Order Summary
            </h2>

            <p className="text-xs tracking-[4px] text-gray-500 mb-7 uppercase">
              {totalItems} Items Selected
            </p>

            {/* Subtotal */}
            <div className="flex justify-between items-center mb-5 text-gray-600">
              <p>Subtotal</p>
              <p>{formatPrice(subtotal)}</p>
            </div>

            {/* Shipping */}
            <div className="flex justify-between items-center mb-5 text-gray-600">
              <p>Shipping</p>
              <p className="text-[#700d1d]">Free</p>
            </div>

            {/* Tax */}
            <div className="flex justify-between items-center mb-6 text-gray-600">
              <p>Tax (8%)</p>
              <p>{formatPrice(tax)}</p>
            </div>

            <div className="border-t border-[#ded6cb] pt-6">

              {/* Total */}
              <div className="flex justify-between items-center text-xl">

                <p>Total</p>

                <p className="text-[#700d1d] font-semibold">
                  {formatPrice(total)}
                </p>

              </div>

              {/* Checkout */}
              <button
                disabled={selectedIds.length === 0}
                className="w-full mt-8 py-4 tracking-[4px] text-sm hover:bg-[#700d1d] hover:text-white rounded-xl transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                CHECKOUT ({totalItems} ITEMS)
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Cart;
