import React from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";

import cover from "../../assets/Home/coverImage1.png";
import DauraSuruwal from "../../assets/CollectionImage/daurasuruwal.png";
import LinenKurti from "../../assets/CollectionImage/linenkurti.png";

import { useCart } from "../cart/CartContext";

// Reusable Product Card
function ProductCard({ product, addToCart }) {
  return (
    <div className="w-full bg-[#faf2f2] border border-[#ded6cb] rounded-[1.5rem] p-5">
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
  );
}

function Home() {
  const { addToCart } = useCart();

  // Product Data
  // Keep the same IDs as Collection.jsx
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

  // New Arrivals
  const newArrivals = [products[1], products[0], products[1]];

  // Best Sellers
  const bestSellers = [products[0], products[1], products[1]];

  return (
    <>
      <div className="container mx-auto font-serif">
        {/* Hero Section */}
        <div className="relative w-full h-[650px] overflow-hidden">
          <img
            src={cover}
            alt="Cover Image"
            className="w-full h-[650px] object-cover"
          />

          <div className="absolute inset-0 flex flex-col justify-center items-start px-10 md:px-20 gap-5">
            <p className="text-[#700d1d] text-2xl">New Season Collection</p>

            <h3 className="text-4xl md:text-6xl">
              TimeLess Culture.
              <br />
              Modern You.
            </h3>

            <p className="text-lg">
              Premium Clothing inspired by Nepal's heritage, created for
              everyday
              <br />
              elegance.
            </p>

            <div className="flex flex-wrap gap-5">
              <Link
                to="/collection"
                className="px-[18px] py-[10px] bg-[#700d1d] text-white rounded-lg cursor-pointer"
              >
                Shop Collection
              </Link>

              <Link
                to="/collection"
                className="px-[12px] py-[8px] border border-[#700d1d] rounded-lg cursor-pointer"
              >
                Explore New Arrivals
              </Link>
            </div>
          </div>
        </div>

        {/* Categories Section */}
        <div className="p-5">
          <div className="text-center">
            <p className="text-[#700d1d]">Browse</p>

            <h2 className="text-4xl">Our Categories</h2>

            <p>Explore timeless clothing made for every occasion.</p>
          </div>

          <div className="flex flex-wrap gap-5 p-4">
            <Link
              to="/collection"
              className="w-full md:w-[25%] px-5 py-7 border border-[#070707] flex flex-col rounded-lg gap-5 cursor-pointer hover:shadow-lg"
            >
              <p className="text-center">Traditional Dress</p>
            </Link>

            <Link
              to="/collection"
              className="w-full md:w-[25%] px-5 py-7 border border-[#070707] flex flex-col rounded-lg gap-5 cursor-pointer hover:shadow-lg"
            >
              <p className="text-center">Womens</p>
            </Link>

            <Link
              to="/collection"
              className="w-full md:w-[25%] px-5 py-7 border border-[#070707] flex flex-col rounded-lg gap-5 cursor-pointer hover:shadow-lg"
            >
              <p className="text-center">Mens</p>
            </Link>
          </div>

          {/* New Arrivals */}
          <div className="text-center p-5">
            <p className="text-[#700d1d] text-xl">Just In</p>

            <h2 className="text-[38px] font-semibold">New Arrivals</h2>

            <p>Fresh styles designed for comfort, confidence, and culture.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {newArrivals.map((product, index) => (
              <ProductCard
                key={`new-${index}`}
                product={product}
                addToCart={addToCart}
              />
            ))}
          </div>

          {/* Best Sellers */}
          <div className="text-center p-5">
            <p className="text-[#700d1d] text-xl">Most Loved</p>

            <h2 className="text-[38px] font-semibold">Best Sellers</h2>

            <p>Customer-favorite outfits for everyday and special occasions.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {bestSellers.map((product, index) => (
              <ProductCard
                key={`best-${index}`}
                product={product}
                addToCart={addToCart}
              />
            ))}
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 my-5 p-5">
            <div className="border border-[#644B11] rounded-lg p-5 hover:shadow-md">
              <p className="font-semibold">Authentic Nepali Inspiration</p>

              <p>Designs rooted in culture and made for modern living.</p>
            </div>

            <div className="border border-[#644B11] rounded-lg p-5 hover:shadow-md">
              <p className="font-semibold">Comfortable Fabrics</p>

              <p>Soft, wearable pieces made for everyday confidence.</p>
            </div>

            <div className="border border-[#644B11] rounded-lg p-5 hover:shadow-md">
              <p className="font-semibold">Timeless Style</p>

              <p>Clothing that feels elegant today and relevant tomorrow.</p>
            </div>

            <div className="border border-[#644B11] rounded-lg p-5 hover:shadow-md">
              <p className="font-semibold">Easy Shopping</p>

              <p>
                Browse, wishlist, cart, and checkout with a smooth experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
