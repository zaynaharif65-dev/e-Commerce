import axios from "axios";
import React, { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { useNavigate } from "react-router-dom";
const Checkout = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");  



 useEffect(() => {
   window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
  const savedUser = JSON.parse(localStorage.getItem("user"));

  setUser(savedUser);

  if (savedUser) {
    setName(savedUser.name || "");
    setPhone(savedUser.phone || "");
    setAddress(savedUser.address || "");
    setCity(savedUser.city || "");
    setPostalCode(savedUser.postalCode || "");

    const cartKey = `cart_${savedUser.id}`;

    const savedCart =
      JSON.parse(localStorage.getItem(cartKey)) || [];

    setCart(savedCart);
  } else {
    setCart([]);
  }
}, []);



  const total = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  const placeOrder = async () => {
  try {
    if (!user) {
      alert("Please login first");
      return;
    }

if (
  name.trim().length === 0 ||
  phone.trim().length === 0 ||
  address.trim().length === 0 ||
  city.trim().length === 0 ||
  postalCode.trim().length === 0
) {
  alert("Please fill all delivery details!");
  return;
}

    const userId = user.id;

    // 1. Update user's delivery information
    await axios.put(
      "http://localhost:4000/users/updateInfo",
      {
        userId: userId,
        phone: phone,
        address: address,
        city: city,
        postalCode: postalCode
      }
    );

    // 2. Create order
    const orderData = {
      user: userId,
      customerName: name,
      phone: phone,
      address: address,
      city: city,
      postalCode: postalCode,
      products: cart.map((product) => ({
        product: product._id,
        image: product.image,
        title: product.title,
        price: product.price,
        quantity: product.quantity
      })),
      totalPrice: total,
      paymentMethod: "Cash on Delivery"
    };

   const response = await axios.post(
  "http://localhost:4000/orders/add",
  orderData
);

alert(response.data.message);

// Empty cart from localStorage
const cartKey = `cart_${user.id}`;

localStorage.setItem(cartKey, JSON.stringify([]));

// Empty cart from state
setCart([]);

// Go to Home page
navigate("/");
  }
  catch (error) {
    console.log(error.response?.data || error);
    alert("Order could not be placed");
  }
};
const makePayment = async () => {
  if (
  name.trim().length === 0 ||
  phone.trim().length === 0 ||
  address.trim().length === 0 ||
  city.trim().length === 0 ||
  postalCode.trim().length === 0
) {
  alert("Please fill all delivery details!");
  return;
}
  try {
    const stripe = await loadStripe(
      "pk_test_51UHK84Htz5mm0GBU9XGJsXjWrjEiqm9VZz6oJ8cBiAgXdUcoppDGfJyOhHibTCcSZHyjXFjvdDjuY0BN8iWTl0Ea00NVXUyDGI"
    );

    const response = await axios.post(
      "http://localhost:4000/payment/create-checkout-session",
      {
        cart: cart
      }
    );

    window.location.href = response.data.url;

  } catch (error) {
    console.log(error);
    alert("Online payment could not be started");
  }
};

  return (
    <>
      <div className="w-full p-10">

        <h1 className="text-4xl font-bold mb-10">
          Checkout
        </h1>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* DELIVERY DETAILS */}
          <div>
            <h2 className="text-2xl font-bold mb-5">
              Delivery Details
            </h2>

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border p-3 rounded mb-4"
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border p-3 rounded mb-4"
            />

            <textarea
              placeholder="Complete Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border p-3 rounded mb-4"
              rows="4"
            ></textarea>

            <input
  type="text"
  placeholder="City"
  value={city}
  onChange={(e) => setCity(e.target.value)}
  className="w-full border p-3 rounded mb-4"
/>

<input
  type="text"
  placeholder="Postal Code"
  value={postalCode}
  onChange={(e) => setPostalCode(e.target.value)}
  className="w-full border p-3 rounded mb-4"
/>

<button
  onClick={placeOrder}
  className="bg-black text-white px-6 py-3 rounded"
>
  Cash on Delivery
</button>

<button
  onClick={makePayment}
  className="bg-blue-600 text-white px-6 py-3 rounded ml-3"
>
  Pay Online
</button>
</div>

          {/* ORDER SUMMARY */}
          <div>
            <h2 className="text-2xl font-bold mb-5">
              Your Order
            </h2>

            {cart.map((product) => (
              <div
                key={product._id}
                className="border p-4 mb-4 rounded-lg"
              >
                <h3 className="text-xl font-bold">
                  {product.title}
                </h3>
<img
  src={
    product.image?.includes("http")
      ? product.image
      : `http://localhost:4000/Products/${product.image?.split(/[\\/]/).pop()}`
  }
  alt={product.title}
  
  className="w-[120px] h-[120px] object-cover rounded-md"
/>
                <p>Price: Rs.{product.price}</p>

                <p>Quantity: {product.quantity}</p>

                <p className="font-semibold">
                  Total: Rs.{product.price * product.quantity}
                </p>
              </div>
            ))}

            <div className="border-t pt-4 mt-5">
              <h2 className="text-2xl font-bold">
                Grand Total: Rs.{total}
              </h2>
            </div>
          </div>

        </div>

      </div>
    </>
  )
}

export default Checkout;
