import React from "react";
import DauraSuruwal from "../../assets/CollectionImage/daurasuruwal.png";
import LinenKurti from "../../assets/CollectionImage/linenkurti.png";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "../cart/CartContext";

function Collection() {
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: "Classic Daura Suruwal",
      price: 10000,
      image: DauraSuruwal,
    },
    {
      id: 2,
      name: "Women Linen Kurti",
      price: 10000,
      image: LinenKurti,
    },
  ];

  return (
    <div className="bg-[#f5f2ef] font-serif min-h-screen">
      {/* Heading */}
      <div className="text-center p-[20px]">
        <p className="text-[#700d1d] text-[20px]">EXPLORE</p>

        <h2 className="text-[38px] font-semibold">Our Collections</h2>

        <p>
          Browse premium clothing made for comfort, culture, and everyday
          confidence.
        </p>
      </div>

      {/* Categories */}
      <div className="border border-[#ded6cb] rounded-[1.5rem] m-[10px] p-[20px] flex flex-wrap gap-5 cursor-pointer">
        <div className="border border-[#bb9191] rounded-full px-6 py-2 hover:font-semibold">
          All
        </div>

        <div className="border border-[#bb9191] rounded-full px-6 py-2 hover:font-semibold">
          Traditional Clothing
        </div>

        <div className="border border-[#bb9191] rounded-full px-6 py-2 hover:font-semibold">
          Mens
        </div>

        <div className="border border-[#bb9191] rounded-full px-6 py-2 hover:font-semibold">
          Womens
        </div>
      </div>

      {/* Products */}
      <div className="flex flex-wrap gap-5 p-2">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-full max-w-[250px] bg-[#faf2f2] border border-[#ded6cb] rounded-[1.5rem] m-[10px] p-[20px]"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[200px] object-cover rounded-lg"
            />

            <div className="flex flex-col gap-2 mt-3">
              <h2 className="font-semibold">{product.name}</h2>

              {/* Rating */}
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={20}
                    className="text-yellow-500 fill-yellow-500"
                  />
                ))}
              </div>

              {/* Price and Cart */}
              <div className="flex justify-between items-center p-2">
                <p>Rs. {product.price.toLocaleString("en-IN")}</p>

                <button
                  onClick={() => addToCart(product)}
                  className="cursor-pointer"
                  aria-label={`Add ${product.name} to cart`}
                >
                  <ShoppingCart className="w-10 h-10 p-[10px] bg-[#9d3939] text-white border border-[#ded6cb] rounded-full" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Collection;
