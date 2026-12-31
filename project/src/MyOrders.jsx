
import { useEffect, useState } from "react";
import axios from "axios";

const MyOrders = () => {

  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
  try {

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        setOrders(
  [...response.data].reverse()
);

      return;
    }

    const response = await axios.get(
      `http://localhost:4000/orders/user/${user.id}`
    );

      setOrders(
  [...response.data].reverse()
);


  } catch (error) {
    console.log(error.response?.data);
  }
};
useEffect(() => {
  fetchOrders();
}, []);
  return (
    <>
      <div className="w-full min-h-screen p-5 sm:p-8">

        <h1 className="text-3xl sm:text-4xl font-bold mb-8">
          My Orders
        </h1>

        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[900px] border-collapse">

            <thead>
              <tr className="bg-gray-100 border-b">

                <th className="p-4 text-left">Order ID</th>

                <th className="p-4 text-left">Product</th>

                <th className="p-4 text-left">Price</th>

                <th className="p-4 text-left">Quantity</th>

                <th className="p-4 text-left">Total</th>

                <th className="p-4 text-left">Status</th>

              </tr>
            </thead>

            <tbody>

              {orders.map((order) => (

                order.products.map((product) => (

                  <tr
                    key={order._id + product.product}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-4 font-medium">
                      {order._id}
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-4">

<img
  src={
    product.image?.includes("http")
      ? product.image
      : `http://localhost:4000/Products/${product.image?.split(/[/\\]/).pop()}`
  }
  alt={product.title}
  className="w-20 h-20 object-cover rounded-lg"
/>

                        <span>
                          {product.title}
                        </span>

                      </div>
                    </td>

                    <td className="p-4">
                      Rs.{product.price}
                    </td>

                    <td className="p-4">
                      {product.quantity}
                    </td>

                    <td className="p-4">
                      Rs.{product.price * product.quantity}
                    </td>

                    <td className="p-4">
                      {order.status}
                    </td>

                  </tr>

                ))

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
};
export default MyOrders