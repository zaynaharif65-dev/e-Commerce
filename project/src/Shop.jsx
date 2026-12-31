import { useEffect, useState } from "react";
import axios from "axios";
import React from "react";
import { Link } from "react-router-dom";

const Shop = () => {

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {

      const response = await axios.get(
        "http://localhost:4000/products/fetch"
      );

      setProducts(response.data);

    } catch (error) {
      console.log(error.response?.data);
    }
  };

  useEffect(() => {
       window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
    fetchProducts();
  }, []);


  const menProducts = products.filter(
    (product) => product.category === "Men"
  );

  const womenProducts = products.filter(
    (product) => product.category === "Women"
  );

  const accessoriesProducts = products.filter(
    (product) => product.category === "Accessories"
  );


  const showProducts = (productList) => {

    const shuffledProducts = [...productList].sort(
      () => Math.random() - 0.5
    );

    return shuffledProducts;
  };


  return (
    <>

      {/* MEN */}

      <div className="w-full p-5 sm:p-8">

        <h1 className="text-4xl font-bold mb-8">
          Men
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {showProducts(menProducts).map((product) => (

            <Link
              key={product._id}
              to={`/product/${product._id}`}
            >

             <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition duration-300">

                <img
  src={
    product.image?.includes("http")
      ? product.image
      : `http://localhost:4000/Products/${product.image?.split(/[\\/]/).pop()}`
  }
  alt={product.title}
  className="w-full h-[350px] object-cover"
/>

           <div className="p-4">
             <h2 className="text-xl font-semibold text-gray-900 truncate">
        {product.title}
      </h2>

          <p className="text-lg font-bold text-indigo-600 mt-2">
            Rs.{product.price}
          </p>
        </div>

      </div>

            </Link>

          ))}

        </div>

      </div>


      {/* WOMEN */}

      <div className="w-full p-5 sm:p-8">

        <h1 className="text-4xl font-bold mb-8">
          Women
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {showProducts(womenProducts).map((product) => (

            <Link
              key={product._id}
              to={`/product/${product._id}`}
              className="block"
            >

              <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition duration-300">

                <img
  src={
    product.image?.includes("http")
      ? product.image
      : `http://localhost:4000/Products/${product.image?.split(/[\\/]/).pop()}`
  }
  alt={product.title}
  className="w-full h-[350px] object-cover"
/>
    <div className="p-4">
             <h2 className="text-xl font-semibold text-gray-900 truncate">
        {product.title}
      </h2>

          <p className="text-lg font-bold text-indigo-600 mt-2">
            Rs.{product.price}
          </p>
        </div>

      </div>

            </Link>

          ))}

        </div>

      </div>


      {/* ACCESSORIES */}

      <div className="w-full p-5 sm:p-8">

        <h1 className="text-4xl font-bold mb-8">
          Accessories
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {showProducts(accessoriesProducts).map((product) => (

            <Link
              key={product._id}
              to={`/product/${product._id}`}
              className="block"
            >

              <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition duration-300">

                <img
  src={
    product.image?.includes("http")
      ? product.image
      : `http://localhost:4000/Products/${product.image?.split(/[\\/]/).pop()}`
  }
  alt={product.title}
  className="w-full h-[350px] object-cover"
/>

           <div className="p-4">
             <h2 className="text-xl font-semibold text-gray-900 truncate">
        {product.title}
      </h2>

          <p className="text-lg font-bold text-indigo-600 mt-2">
            Rs.{product.price}
          </p>
        </div>

      </div>

            </Link>

          ))}

        </div>

      </div>

    </>
  );
};

export default Shop;