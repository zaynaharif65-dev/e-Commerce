import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Layout from "./Layout.jsx";
import Layout2 from "./Layout2.jsx";

import Home from "./Home.jsx";
import Login from "./Login.jsx";
import Signup from "./Signup.jsx";

import AdminPortal from "./AdminPortal.jsx";
import AddProduct from "./AddProduct.jsx";
import EditProducts from "./EditProducts.jsx";
import Product from "./Product.jsx";
import AllUsers from './AllUsers.jsx'
import Checkout from './Checkout.jsx'
import MyOrders from './MyOrders.jsx'
import PendingOrders from './PendingOrders.jsx'
import Shop from './Shop.jsx'
import PaymentSuccessful from "./PaymentSuccessful.jsx";

import ProductDetails from "./ProductDetails.jsx";
import Cart from './Cart.jsx'
import Contact from './Contact.jsx'

function App() {
  return (
    <BrowserRouter>
     <Routes>

  <Route element={<Layout/>}>

    <Route path="/" element={<Home/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route path="/checkout" element={<Checkout/>}/>
    <Route path="/product/:id" element={<ProductDetails />} />
    <Route path="/myorders" element={<MyOrders/>} />
    <Route path="/shop" element={<Shop/>} />
    <Route path="/contact" element={<Contact/>} />
    <Route path="/payment-successful" element={<PaymentSuccessful />} />
   
    <Route path="/Login" element={<Login/>}/>
    <Route path="/Signup" element={<Signup/>}/>

  </Route>

  <Route element={<Layout2/>}>

  <Route path="/AdminPortal" element={<Navigate to="/Login" />} />

  <Route path="/Product" element={<Product/>}/>
  <Route path="/addproduct" element={<AddProduct/>}/>
  <Route path="/editproducts" element={<EditProducts/>}/>
  <Route path="/allusers" element={<AllUsers />} />
  <Route path="/pendingorders" element={<PendingOrders />} />


</Route>

</Routes>
    </BrowserRouter>
  );
}

export default App;
