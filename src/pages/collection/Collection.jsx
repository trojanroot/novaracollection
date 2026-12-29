import React from "react";
import DauraSuruwal from "../../assets/CollectionImage/daurasuruwal.png";
import LinenKurti from "../../assets/CollectionImage/linenkurti.png";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "../cart/CartContext";

function Collection({ product }) {
  const { addToCart } = useCart();
  return (
    <>
      <div className="bg-[#f5f2ef] font-serif">
        <div className="text-center p-[20px]">
          <p className="text-[#700d1d] text-[20px]">EXPLORE</p>
          <h2 className="text-[38px] font">Our Collections</h2>
          <p>
            Browse premium clothing made for comfort, culture, and everyday
            confidence.
          </p>
        </div>
        <div className="border border-[#ded6cb] rounded-[1.5rem] m-[10px] p-[20px] flex gap-5 cursor-pointer">
          <div className="border border-[#bb9191] rounded-[1.5rem] px-6 py-2 hover:font-semibold">
            All
          </div>
          <div className="border border-[#bb9191] rounded-[1.5rem] px-6 py-2 hover:font-semibold">
            Tradition Cloting
          </div>
          <div className="border border-[#bb9191] rounded-[1.5rem] px-6 py-2 hover:font-semibold">
            Mens
          </div>
          <div className="border border-[#bb9191] rounded-[1.5rem] px-6 py-2 hover:font-semibold">
            Womens
          </div>
        </div>
        <div className="flex gap-5">
          <div className="w-full max-w-[250px] min-h-[200px]  bg-[#faf2f2] border border-[#ded6cb] rounded-[1.5rem] m-[10px] p-[20px] flex gap-5">
            <div className="cards p-[2px] ">
              <img
                src={DauraSuruwal}
                alt="Traditional cloths"
                className="w-50 h-50  object-cover"
              />
              <div className=" border border-white w-full m-[2px] flex flex-col gap-2">
                <h2>Classic daura suruwal</h2>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={20} className="text-yellow-500" />
                  ))}
                </div>
                <div className="flex gap-6 p-4">
                  <p>Rs.10,000</p>
                  <button>
                    <ShoppingCart
                      onClick={() => addToCart("product")}
                      className="w-10 h-10 p-[10px] bg-[#9d3939] border border-[#ded6cb] rounded-full flex items-center cursor-pointer justify-center"
                    ></ShoppingCart>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full max-w-[250px] min-h-[200px]  bg-[#faf2f2] border border-[#ded6cb] rounded-[1.5rem] m-[10px] p-[20px] flex gap-5">
            <div className="cards p-[2px] ">
              <img
                src={LinenKurti}
                alt="Traditional cloths"
                className="w-50 h-50  object-cover"
              />
              <div className=" border border-white w-full m-[2px] flex flex-col gap-2">
                <h2>women linen kurti </h2>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={20} className="text-yellow-500" />
                  ))}
                </div>
                <div className="flex gap-6 p-4">
                  <p>Rs.10,000</p>
                  <button>
                    <ShoppingCart
                      onClick={() => addToCart("product")}
                      className="w-10 h-10 p-[10px] bg-[#9d3939] border border-[#ded6cb] cursor-pointer rounded-full flex items-center justify-center"
                    ></ShoppingCart>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Collection;
