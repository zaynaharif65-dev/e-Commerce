
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
const Cart = () => {
  const [cart, setCart] = useState([]);
   const navigate = useNavigate();

useEffect(() => {

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    setCart([]);
    return;
  }

  const cartKey = `cart_${user.id}`;

  const savedCart =
    JSON.parse(localStorage.getItem(cartKey)) || [];

  setCart(savedCart);

}, []);

const removeFromCart = (id) => {

  const updatedCart = cart.filter(
    (product) => product._id !== id
  );

  setCart(updatedCart);

  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    localStorage.setItem(
  `cart_${user.id}`,
  JSON.stringify(updatedCart)
);
  }
};


const updateQuantity = (id, change) => {

  const updateCart = cart.map((product) => {

    if (product._id === id) {

      if (product.quantity + change < 1) {
        return product;
      }

      return {
        ...product,
        quantity: product.quantity + change
      };
    }

    return product;
  });

  setCart(updateCart);

  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
   localStorage.setItem(
  `cart_${user.id}`,
  JSON.stringify(updatedCart)
);
  }
};

  const totalQuantity = cart.reduce((total, product) => {
  return total + product.quantity;
}, 0);

const totalPrice = cart.reduce((total, product) => {

  const discount = Number(product.discount) || 0;

  const discountedPrice =
    product.price - (product.price * discount / 100);

  return total + (discountedPrice * product.quantity);

}, 0);

const handleCheckout = () => {
  const users = JSON.parse(localStorage.getItem("user"));

  if (!users){
    alert("please login first");
  }
  else if(cart.length===0){
    alert("cart is empty")
    return
  }else{
    navigate("/checkout");
  }
console.log("Logged in user:", users);

};
const handleMyorders = () => {
  const users = JSON.parse(localStorage.getItem("user"));

  if (!users){
    alert("please login first");
  }
  else{
    navigate("/myorders");
  }
console.log("Logged in user:", users);

};



  return (
    <div className="w-full p-10">

      <h1 className="text-4xl font-bold mb-10">
        My Cart
      </h1>
      <p className="text-xl font-semibold mb-5">
  Total Items: {totalQuantity}
</p>
<div className="flex justify-end">        
<button
  onClick={handleMyorders}
  className="mt-[-25px] bg-indigo-600 text-white px-6 py-3 rounded-lg whitespace-nowrap hover:bg-black transition"
>
  My Orders
</button>
    </div>     
      {cart.length === 0 ? (
        <p className="text-xl text-gray-600">
          Your cart is empty.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-[20px]">
          {cart.map((product) => (
            <div
              key={product._id}
              className="border rounded-lg p-4 shadow-sm"
            >

              <img
  src={
    product.image?.includes("http")
      ? product.image
      : `http://localhost:4000/Products/${product.image?.split(/[\\/]/).pop()}`
  }
  alt={product.title}
  className="w-full h-[350px] object-cover"
/>

              <h2 className="text-2xl font-bold mt-4">
                {product.title}
              </h2>

<p className="text-xl font-semibold text-indigo-600 mt-2">

  {product.discount && Number(product.discount) > 0 ? (
    <>
      <span className="line-through text-gray-500">
        Rs.{product.price}
      </span>

      <span className="ml-2">
        Rs.
        {(
          product.price -
          (product.price * Number(product.discount)) / 100
        ).toFixed(2)}
      </span>

      <span> × {product.quantity}</span>
    </>
  ) : (
    <>
      Rs.{product.price} × {product.quantity}
    </>
  )}

</p>

<p className="text-xl font-bold mt-2">

  Total: Rs.

  {(
    (
      product.price -
      (product.price * (Number(product.discount) || 0)) / 100
    ) * product.quantity
  ).toFixed(2)}

</p>

  <button
    onClick={() => updateQuantity(product._id, -1)}
    className="bg-gray-200 px-4 py-2 rounded-lg text-xl"
  >
    -
  </button>

  <span className="text-xl font-semibold">
    {product.quantity}
  </span>

  <button
    onClick={() => updateQuantity(product._id, 1)}
    className="bg-gray-200 px-4 py-2 rounded-lg text-xl"
  >
    +
  </button>


              <button
                onClick={() => removeFromCart(product._id)}
                className="mt-5 bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-black transition"
              >
                Remove
              </button>
</div>
            
          ))}

        </div>
      )}
      <div className="w-full m-[5px]">
 <div className="mt-10 border-t pt-6">
  <h2 className="text-2xl font-bold">
    Total Payment: Rs.{totalPrice}
  </h2>
</div> 
<div className="mt-10 border-t pt-6 flex flex-row justify-between">
<p className="text-xl font-semibold mb-5">Proceed to Checkout?</p>
<button
                onClick={handleCheckout}
                className="mt-[-10px] bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-black transition"
              >
                Checkout
              </button>
           </div>
           </div>
    </div>
  );
};

export default Cart;
