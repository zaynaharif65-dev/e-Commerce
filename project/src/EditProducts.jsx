import { useEffect, useState } from "react";
import axios from "axios";



const EditProducts = () =>{

      const [products, setProducts] = useState([]);

  const [editProduct, setEditProduct] = useState(null);

  const [image, setImage] = useState(null);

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
    fetchProducts();
  }, []);

  
  // DELETE PRODUCT
  const deleteProduct = async (id) => { 
  const confirmDelete = window.confirm( "Are you sure you want to delete this product?" ); 
  if (!confirmDelete) { return; } 
  try { 
    await axios.delete( `http://localhost:4000/products/delete/${id}` ); 
    
    alert("Product deleted"); fetchProducts(); 
  } 
    catch (error) 
    { 
      console.log(error.response?.data); 
    } };

  const handleEdit = (product) => {

    setEditProduct(product);

    setImage(null);

  };

  // UPDATE PRODUCT
  const handleUpdate = async (e) => {

    e.preventDefault();

    try {

      const formData = new FormData();

      formData.append("title", editProduct.title);
      formData.append("description", editProduct.description);
      formData.append("price", editProduct.price);
      formData.append("category", editProduct.category);
      formData.append("subCategory", editProduct.subCategory);
      formData.append("discount", editProduct.discount);
      formData.append("quantity", editProduct.quantity);
      formData.append("brand", editProduct.brand);

      if (image) {
        formData.append("image", image);
      }

      await axios.post(
        `http://localhost:4000/products/update/${editProduct._id}`,
        formData
      );

      alert("Product updated");

      setEditProduct(null);

      setImage(null);

      fetchProducts();

    } catch (error) {

      console.log(error.response?.data);

    }
  };
    return(
        <>

    <div className="w-full min-h-screen p-5 sm:p-8">

      <h1 className="text-3xl sm:text-4xl font-bold mb-8">
        Edit Prodcuts
      </h1>
      {/* EDIT FORM */}

      {editProduct && (

        <div className="mb-10 p-6 border rounded-lg shadow">

          <h2 className="text-2xl font-bold mb-6">
            Edit Product
          </h2>


          <form onSubmit={handleUpdate}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


              {/* TITLE */}

              <input
                type="text"
                value={editProduct.title}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    title: e.target.value
                  })
                }
                placeholder="Product Name"
                className="border p-3 rounded"
              />


              {/* PRICE */}

              <input
                type="number"
                value={editProduct.price}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    price: e.target.value
                  })
                }
                placeholder="Price"
                className="border p-3 rounded"
              />


              {/* CATEGORY */}

              <input
                type="text"
                value={editProduct.category}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    category: e.target.value
                  })
                }
                placeholder="Category"
                className="border p-3 rounded"
              />
              {/* SUB CATEGORY */}

              <input
                type="text"
                value={editProduct.subCategory}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    category: e.target.value
                  })
                }
                placeholder="Sub-Category"
                className="border p-3 rounded"
              />


              {/* BRAND */}

              <input
                type="text"
                value={editProduct.brand}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    brand: e.target.value
                  })
                }
                placeholder="Brand"
                className="border p-3 rounded"
              />


              {/* QUANTITY */}

              <input
                type="number"
                value={editProduct.quantity}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    quantity: e.target.value
                  })
                }
                placeholder="Quantity"
                className="border p-3 rounded"
              />


              {/* DISCOUNT */}

              <input
                type="number"
                value={editProduct.discount || ""}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    discount: e.target.value
                  })
                }
                placeholder="Discount"
                className="border p-3 rounded"
              />


              {/* DESCRIPTION */}

              <textarea
                value={editProduct.description}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    description: e.target.value
                  })
                }
                placeholder="Description"
                className="border p-3 rounded md:col-span-2"
              />


              {/* IMAGE */}


<img
  src={
    editProduct.image?.includes("http")
      ? editProduct.image
      : `http://localhost:4000/Products/${editProduct.image?.split(/[/\\]/).pop()}`
  }
  alt={editProduct.title}
  className="w-20 h-20 object-cover rounded-lg"
/>


            </div>


            {/* BUTTONS */}

            <div className="flex gap-3 mt-6">

              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-3 rounded"
              >
                Update
              </button>

              <button
                type="button"
                onClick={() => setEditProduct(null)}
                className="bg-gray-500 text-white px-6 py-3 rounded"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      )}

{/* PRODUCTS TABLE */}

<div className="w-full overflow-x-auto">

  <table className="w-full min-w-[900px] border-collapse">

    <thead>

      <tr className="bg-gray-100 border-b">

        <th className="p-4 text-left">Image</th>
        <th className="p-4 text-left">Name</th>
        <th className="p-4 text-left">ID</th>
        <th className="p-4 text-left">Category</th>
        <th className="p-4 text-left">Sub-Category</th>
        <th className="p-4 text-left">Brand</th>
        <th className="p-4 text-left">Price</th>
        <th className="p-4 text-left">Quantity</th>
        <th className="p-4 text-left">Discount</th>
        <th className="p-4 text-left">Actions</th>

      </tr>

    </thead>

    <tbody>

      {products.map((product) => (

        <tr
          key={product._id}
          className="border-b hover:bg-gray-50"
        >

          <td className="p-4">

           <img
  src={
    product.image?.includes("http")
      ? product.image
      : `http://localhost:4000/Products/${product.image?.split(/[/\\]/).pop()}`
  }
  alt={product.title}
  className="w-20 h-20 object-cover rounded-lg"
/>

          </td>

          <td className="p-4 font-medium">
            {product.title}
          </td>
          <td className="p-4 font-medium">
            {product._id}
          </td>

          <td className="p-4">
            {product.category}
          </td>
          <td className="p-4">
            {product.subCategory}
          </td>

          <td className="p-4">
            {product.brand}
          </td>

          <td className="p-4">
            Rs.{product.price}
          </td>

          <td className="p-4">
            {product.quantity}
          </td>

          <td className="p-4">
            {product.discount || "0"}
          </td>

          <td className="p-4">

            <div className="flex gap-2">

              <button
                onClick={() => handleEdit(product)}
                className="bg-blue-600 text-white px-3 py-2 rounded"
              >
                Edit
              </button>

              
              <button
                      onClick={() => deleteProduct(product._id)}
                      className="bg-red-600 text-white px-3 py-2 rounded"
                    >
                      Delete
                    </button>

            </div>

          </td>

        </tr>

      ))}

    </tbody>

  </table>

</div>
</div>
      
        </>
    )
}

export default EditProducts