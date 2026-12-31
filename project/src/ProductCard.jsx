import { useEffect, useState } from "react";
import axios from "axios";
import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'

const ProductCards = () => {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const subCategory = searchParams.get("subcategory");
  const search = searchParams.get("search");

      console.log("CATEGORY:", category);
    console.log("SUBCATEGORY:", subCategory);


const fetchProducts = async () => {
  try {
    const response = await axios.get(
      `http://localhost:4000/products/fetch?category=${category || ""}&subCategory=${subCategory || ""}`
    );

    let productsData = response.data;

   if (search) {
  productsData = productsData.filter((product) =>
    product.title?.toLowerCase().includes(search.toLowerCase()) ||
    product.description?.toLowerCase().includes(search.toLowerCase()) ||
    product.category?.toLowerCase().includes(search.toLowerCase()) ||
    product.subCategory?.toLowerCase().includes(search.toLowerCase()) ||
    product.brand?.toLowerCase().includes(search.toLowerCase())
  );
}

    const shuffledProducts = [...productsData].sort(
      () => Math.random() - 0.5
    );

    setProducts(shuffledProducts);
  } catch (error) {
    console.log(error.response?.data);
  }
}; 
useEffect(() => {
   window.scrollTo({
        top: -20,
        behavior: "smooth"
    });
  fetchProducts();
}, [category, subCategory, search]);


  return (
    <div className="w-full p-5 sm:p-8">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

{products.length > 0 ? (
  products.map((product) => (
    <Link
      key={product._id}
      to={`/product/${product._id}`}
      className="block"
    >
      <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition duration-300">

        {/* Product Image */}
      {/* Product Image */}
{/* Product Image */}
<img
  src={
    product.image?.includes("http")
      ? product.image
      : `http://localhost:4000/Products/${product.image?.split(/[\\/]/).pop()}`
  }
  alt={product.title}
  className="w-full h-[350px] object-cover"
/>
        {/* Product Info */}
        <div className="p-4">
             <h2 className="text-xl font-semibold text-gray-900 truncate">
        {product.title}
      </h2>
      <p className="font-semibold text-gray-500 truncate">
        {product.description}
      </p>

          <p className="text-lg  font-bold text-indigo-600 mt-2">
            Rs.{product.price}
          </p>
          <span>{product.discount}</span>
        </div>

      </div>
    </Link>
  ))
) : (
  <div className="col-span-full w-full text-center py-20">
    <h2 className="text-2xl font-semibold text-gray-700">
      Product could not be found
    </h2>

    <p className="text-gray-500 mt-2">
      Try searching for another product.
    </p>
  </div>
)}
</div>
</div>);}
export default ProductCards;