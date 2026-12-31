import { useEffect, useState } from "react";
import axios from "axios";

const PendingOrders = () => {

  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {

      const response = await axios.get(
        "http://localhost:4000/orders/fetch"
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

  const updateStatus = async (orderId, status) => {
  try {

    const response = await axios.put(
      `http://localhost:4000/orders/status/${orderId}`,
      {
        status: status
      }
    );

    console.log(response.data);

    fetchOrders();

  } catch (error) {
    console.log(error.response?.data);
  }
};

  return (
    <>
      <div className="w-full min-h-screen p-5 sm:p-8">

        <h1 className="text-3xl sm:text-4xl font-bold mb-8">
          Pending Orders
        </h1>

        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[1100px] border-collapse">

            <thead>
              <tr className="bg-gray-100 border-b">

                <th className="p-4 text-left">Order ID</th>

                <th className="p-4 text-left">Customer</th>

                <th className="p-4 text-left">Phone</th>

                <th className="p-4 text-left">Product</th>

                <th className="p-4 text-left">Price</th>

                <th className="p-4 text-left">Quantity</th>

                <th className="p-4 text-left">Total</th>

                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Action</th>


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
                      {order.customerName}
                    </td>

                    <td className="p-4">
                      {order.phone}
                    </td>

                    <td className="p-4">

                      <div className="flex items-center gap-3">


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
                    <td className="p-4">

  {order.status === "Pending" && (
    <div className="flex flex-col gap-2">

      <button
        onClick={() => updateStatus(order._id, "Done")}
        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
      >
        Done
      </button>

      <button
        onClick={() => updateStatus(order._id, "Cancelled")}
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
      >
        Cancel
      </button>

    </div>
  )}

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

export default PendingOrders;