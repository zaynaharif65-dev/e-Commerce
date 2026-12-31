
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate} from "react-router-dom";
import { useParams, Link } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const  navigate = useNavigate();

  useEffect(() => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
    const fetchproduct = async () => {
      let { data } = await axios.get(
        `http://localhost:4000/products/fetchByid/${id}`
      );

      setProduct(data);

      // FETCH RECOMMENDED PRODUCTS
      const response = await axios.get(
        `http://localhost:4000/products/fetch?category=${data.category}&subCategory=${data.subCategory}`
      );

      // Remove current product
      const otherProducts = response.data.filter(
        (item) => item._id !== data._id
      );

      // Random products
      const shuffledProducts = [...otherProducts].sort(
        () => Math.random() - 0.5
      );

      // Only 4 products
      setRecommendedProducts(shuffledProducts.slice(0, 4));
    };

    fetchproduct();
  }, [id]);

  // ADD TO CART
 const addToCart = () => {

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Please login first");
    return;
  }

  const cartKey = `cart_${user.id}`;

  const cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  const alreadyInCart = cart.find(
    (item) => item._id === product._id
  );

  if (!alreadyInCart) {

    cart.push({
      ...product,
      quantity: 1
    });

    localStorage.setItem(
      cartKey,
      JSON.stringify(cart)
    );

    alert("Product added to cart");
    navigate("/cart");

  } else {

    alert("Product already added to cart");
    
  }
};

  return (
    <div className="w-full p-10">

      {product ? (
        <>
          {/* PRODUCT DETAILS */}
          <div className="flex gap-10 items-start">

            {/* Product Image */}
            <div className="w-1/2">
              <img
  src={
    product.image?.includes("http")
      ? product.image
      : `http://localhost:4000/Products/${product.image?.split(/[\\/]/).pop()}`
  }
  alt={product.title}
  className="w-full h-[500px] object-cover"
/>
            </div>

            {/* Product Details */}
            <div className="w-1/2 pt-5">

              <h1 className="text-4xl font-bold text-gray-900">
                {product.title}
              </h1>

              <p className="text-lg text-gray-600 mt-6 leading-7">
                {product.description}
              </p>

              <p className="text-3xl font-bold text-indigo-600 mt-6">
                Rs.{product.price}
              </p>

              <p className="text-xl font-semibold text-green-600 mt-4">
                Discount: {product.discount}
              </p>

              <p className="text-xl mt-4">
                Brand: <b>{product.brand}</b>
              </p>

              {/* ADD TO CART BUTTON */}
              <button
                onClick={addToCart}
                className="mt-8 bg-indigo-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-black transition"
              >
                Add to Cart
              </button>

            </div>

          </div>

          {/* RECOMMENDED PRODUCTS */}
          {recommendedProducts.length > 0 && (
            <div className="mt-16">

              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                You May Also Like
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {recommendedProducts.map((item) => (
                  <Link
                    key={item._id}
                    to={`/product/${item._id}`}
                    className="block"
                  >
                    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition duration-300">

<img
  src={
    item.image?.includes("http")
      ? item.image
      : `http://localhost:4000/Products/${item.image?.split(/[\\/]/).pop()}`
  }
  alt={item.title}
  className="w-full h-[250px] object-cover"
/>


                       <div className="p-4">
             <h2 className="text-xl font-semibold text-gray-900 truncate">
        {item.title}
      </h2>

          <p className="text-lg  font-bold text-indigo-600 mt-2">
            Rs.{item.price}
          </p>
          <span className="text-gray-500 ">{product.discount}</span>
        </div>

      </div>
                  </Link>
                ))}

              </div>

            </div>
          )}

        </>
      ) : (
        <p className="text-xl">Loading...</p>
      )}

    </div>
  );
};

export default ProductDetails;

