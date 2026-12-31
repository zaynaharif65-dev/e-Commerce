import { useState, useEffect } from "react";
import { Link, NavLink, useSearchParams, useNavigate } from "react-router-dom";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { FaBars, FaXmark } from "react-icons/fa6";
import { FaUserCircle } from "react-icons/fa";
import axios from "axios";
import React from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchProduct, setSearchProduct] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
const [loggedInUser, setLoggedInUser] = useState(null);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const category = searchParams.get("category");
  const subCategory = searchParams.get("subCategory");
  const search = searchParams.get("search");

  useEffect(() => {
const checkUser = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    setIsLoggedIn(true);
    setLoggedInUser(user);
  } else {
    setIsLoggedIn(false);
    setLoggedInUser(null);
  }
};

    checkUser();
    window.addEventListener("userLogin", checkUser);

    return () => {
      window.removeEventListener("userLogin", checkUser);
    };
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },   
    { name: "Pages", path: "/pages" },   
    { name: "Contact", path: "/contact" },
  ];

  const handleLogout = () => {
  localStorage.removeItem("user");

  setIsLoggedIn(false);
  setLoggedInUser(null);
  setProfileOpen(false);

  window.dispatchEvent(new Event("userLogin"));

  navigate("/login");
};

  return (
    <header className="w-full bg-white shadow-sm">
      {/* ================================================= */}   
      {/* DESKTOP HEADER */}   
      {/* ================================================= */}   
      <div className="hidden lg:flex h-[145px] items-center justify-between px-[4%]">   

        {/* LOGO */}   
        <Link to="/" className="flex items-center">   
          <img   
            src="/logo.jpg"   
            alt="Aroma"   
            className="w-[190px] object-contain"   
          />   
        </Link>   

        <nav className="flex items-center gap-[55px]">
          <NavLink to="/" className="text-[23px] hover:text-indigo-600 transition"> 
            Home
          </NavLink>   

          {/* PRODUCTS */}
          <div className="relative group">     
            <span className="text-[23px] cursor-pointer hover:text-indigo-600 transition">   
              Products   
            </span>   
            
            {/* MAIN CATEGORY DROPDOWN */}
            <div className="absolute top-full left-0 mt-2 w-[200px] bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-300 z-50">   
              {/* ALL PRODUCTS */}   
              <Link to="/" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">   
                All Products   
              </Link>   

              {/* MEN */}   
              <div className="relative group/men">   
                <div className="flex items-center justify-between px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer">   
                  <span>Men</span>   
                  <span>›</span>   
                </div>   
                {/* MEN SUBCATEGORIES */}   
                <div className="absolute left-full top-0 w-[180px] bg-white shadow-lg rounded-lg opacity-0 invisible group-hover/men:opacity-100 group-hover/men:visible transition duration-300">   
                  <Link to="/?category=Men&subcategory=All" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">All</Link>   
                  <Link to="/?category=Men&subcategory=Watch" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">Watches</Link>   
                  <Link to="/?category=Men&subcategory=Shoes" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">Shoes</Link>   
                  <Link to="/?category=Men&subcategory=Bags" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">Bags</Link>   
                  <Link to="/?category=Men&subcategory=Accessories" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">Accessories</Link>   
                </div>   
              </div>   

              {/* WOMEN */}   
              <div className="relative group/women">   
                <div className="flex items-center justify-between px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer">   
                  <span>Women</span>   
                  <span>›</span>   
                </div>   
                {/* WOMEN SUBCATEGORIES */}   
                <div className="absolute left-full top-0 w-[180px] bg-white shadow-lg rounded-lg opacity-0 invisible group-hover/women:opacity-100 group-hover/women:visible transition duration-300">   
                  <Link to="/?category=Women&subcategory=All" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">All</Link>   
                  <Link to="/?category=Women&subcategory=Watches" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">Watches</Link>   
                  <Link to="/?category=Women&subcategory=Shoes" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">Shoes</Link>   
                  <Link to="/?category=Women&subcategory=Bags" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">Bags</Link>   
                  <Link to="/?category=Women&subcategory=Accessories" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">Accessories</Link>   
                </div>   
              </div>   

              {/* ACCESSORIES */}   
              <div className="relative group/accessories">   
                <div className="flex items-center justify-between px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer">   
                  <span>Accessories</span>   
                  <span>›</span>   
                </div>   
                {/* ACCESSORIES SUBCATEGORIES */}   
                <div className="absolute left-full top-0 w-[180px] bg-white shadow-lg rounded-lg opacity-0 invisible group-hover/accessories:opacity-100 group-hover/accessories:visible transition duration-300">   
                  <Link to="/?category=Accessories&subcategory=All" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">All</Link>   
                  <Link to="/?category=Accessories&subcategory=Watches" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">Watches</Link>   
                  <Link to="/?category=Accessories&subcategory=Shoes" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">Shoes</Link>   
                  <Link to="/?category=Accessories&subcategory=Bags" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">Bags</Link>   
                  <Link to="/?category=Accessories&subcategory=Accessories" className="block px-5 py-3 hover:bg-indigo-50 hover:text-indigo-600">Accessories</Link>   
                </div>   
              </div>
            </div>   
          </div>     
          
          <NavLink to="/shop" className="text-[23px] hover:text-indigo-600 transition">   
            Shop   
          </NavLink>     
               
          <NavLink to="/contact" className="text-[23px] hover:text-indigo-600 transition">   
            Contact   
          </NavLink>   
        </nav>   

        {/* RIGHT SIDE */}   
        <div className="flex items-center gap-8">   
          {/* SEARCH */}   
          <button onClick={() => setSearchOpen(!searchOpen)} className="text-[24px] hover:text-indigo-600 transition"> 
            <FaSearch />   
          </button>   
          
          {searchOpen && (   
            <div className="absolute top-[100px] right-[250px] bg-white shadow-lg rounded-lg p-3 z-50">   
              <input   
                type="text"   
                value={searchProduct}   
                onChange={(e) => setSearchProduct(e.target.value)}   
                onKeyDown={(e) => {   
                  if (e.key === "Enter") {   
                    navigate(`/?search=${searchProduct}`);   
                    setSearchOpen(false);   
                  }   
                }}   
                placeholder="Search products..."   
                className="border p-3 rounded w-[250px] outline-none"   
              />   
            </div>   
          )}   

          {/* CART */}   
          <Link to="/cart" className="relative text-[24px] hover:text-indigo-600 transition">   
            <FaShoppingCart />   
          </Link>   

          {/* BUY NOW / AUTH */}
        
{isLoggedIn ? (
  <div className="relative">

    {/* PROFILE ICON */}
    <button
      onClick={() => setProfileOpen(!profileOpen)}
      className="text-indigo-600 hover:text-indigo-800 transition"
    >
      <FaUserCircle size={38} />
    </button>

    {/* PROFILE DROPDOWN */}
    {profileOpen && (
      <div className="absolute right-0 top-12 w-64 bg-white shadow-xl rounded-xl border border-gray-100 z-50 p-5">

        <h3 className="text-lg font-bold text-gray-800">
          {loggedInUser?.name || "User"}
        </h3>

        <p className="text-sm text-gray-500 mt-1 break-all">
          {loggedInUser?.email}
        </p>

        <hr className="my-4" />

        <button
          onClick={handleLogout}
          className="w-full text-left text-red-600 font-semibold hover:bg-red-50 p-2 rounded-lg transition"
        >
          Logout
        </button>

      </div>
    )}
  </div>
) : (
  <Link
    to="/login"
    className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-[18px] hover:bg-indigo-700 transition"
  >
    Login
  </Link>
)}

        </div>   
      </div>
    </header>
  );
};

export default Header;
