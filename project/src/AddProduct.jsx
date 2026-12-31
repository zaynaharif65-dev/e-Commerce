import { useState } from "react";
import axios from "axios";
import { useRef } from "react";

const AddProduct = () => {
  
  const [productImage, setProductImage] = useState("");
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [brand, setBrand] = useState("");
  const [discount, setDiscount] = useState("");
  const fileInputRef = useRef(null);
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();

    formData.append("image", productImage);
    formData.append("title", productName);
    formData.append("category", category);
    formData.append("subCategory", subCategory);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("quantity", quantity);
    formData.append("brand", brand);
    formData.append("discount", discount);

    const response = await axios.post(
      "http://localhost:4000/products/add",
      formData
    );

    console.log(response.data);

  } catch (error) {
    console.log(error.response?.data);
  }
  setProductImage("");
setProductName("");
setCategory("");
setSubCategory("");
setDescription("");
setPrice("");
setQuantity("");
setBrand("");
setDiscount("");

fileInputRef.current.value = "";
  
};

  return (
    <>
    <div className="w-full min-h-screen p-5 sm:p-8">

      <h1 className="text-3xl sm:text-4xl font-bold mb-8">
        Add Product
      </h1>

      <div className="w-full max-w-4xl">

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
        >

          {/* PRODUCT IMAGE */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">
              Product Image
            </label>
      <input
  type="file"
  accept="image/*"
  ref={fileInputRef}
  onChange={(e) => setProductImage(e.target.files[0])}
  className="w-full border border-gray-300 rounded-lg p-3"
/>
          </div>


          {/* PRODUCT NAME */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">
              Product Name
            </label>

          <input
              type="text"
              placeholder="Enter product name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
            />
          </div>


          {/* CATEGORY */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
            >
              <option value="">Select Category</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>
          {/* CATEGORY */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">
              Sub Category
            </label>
            <select
              value={subCategory}
              onChange={(e) => setSubCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
            >
              <option value="">Select Sub Category</option>
              <option value="Men">Watches</option>
              <option value="Women">Shoes</option>
              <option value="Women">Bags</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>


          {/* BRAND */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">
              Brand
            </label>

            <input
              type="text"
              placeholder="Enter brand name"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
            />
          </div>


          {/* DESCRIPTION */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">
              Product Description
            </label>

            <textarea
              placeholder="Enter product description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="5"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600 resize-none"
            ></textarea>
          </div>


          {/* PRICE + QUANTITY */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div className="flex flex-col gap-2">
              <label className="font-semibold">
                Price
              </label>

              <input
                type="number"
                placeholder="Enter price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
              />
            </div>


            <div className="flex flex-col gap-2">
              <label className="font-semibold">
                Quantity
              </label>

              <input
                type="number"
                placeholder="Enter quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
              />
            </div>

          </div>


          {/* DISCOUNT */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">
              Discount (%)
            </label>

            <input
              type="number"
              placeholder="Enter discount percentage"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
            />
          </div>


          {/* BUTTON */}
          <button
            type="submit"
            className="w-full sm:w-fit bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300"
          >
            Add Product
          </button>

        </form>

      </div>

    </div>


      </>

    )
}
export default AddProduct