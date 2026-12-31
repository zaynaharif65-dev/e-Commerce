import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaCartShopping } from "react-icons/fa6";
import { FaSearch, FaHeart } from "react-icons/fa";
const Dashboard = ()=>{
    
      const [menuOpen, setMenuOpen] = useState(false);
    return(
        <>
    <div className="w-full lg:w-1/4">

      {/* ================= MOBILE HEADER ================= */}

      <div className="flex lg:hidden w-full h-[105px] bg-white shadow-md items-center justify-between px-6 sm:px-10 relative z-50">

        <Link to="/">
          <img
            src="/logo.jpg"
            alt="Logo"
            className="w-[120px] sm:w-[140px]"
          />
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-4xl text-amber-400"
        >
          ☰
        </button>

      </div>


      {/* ================= MOBILE MENU ================= */}

      {menuOpen && (
        <div className="lg:hidden bg-white shadow-md relative z-40">

          <nav className="p-8">

            <ul className="space-y-6">

              <li>
                <Link
                  to="/"
                  className="block hover:text-amber-400"
                  onClick={() => setMenuOpen(false)}
                >
                  HOME
                </Link>
              </li>


              <li>
                <Link
                  to="/shop"
                  className="block hover:text-amber-400"
                  onClick={() => setMenuOpen(false)}
                >
                  SHOP
                </Link>
              </li>


              <li>
                <Link
                  to="/ProductDetails"
                  className="block hover:text-amber-400"
                  onClick={() => setMenuOpen(false)}
                >
                  PRODUCT
                </Link>
              </li>


              <li>
                <Link
                  to="/Cart"
                  className="block hover:text-amber-400"
                  onClick={() => setMenuOpen(false)}
                >
                  CART
                </Link>
              </li>


              <li>
                <Link
                  to="/Checkout"
                  className="block hover:text-amber-400"
                  onClick={() => setMenuOpen(false)}
                >
                  CHECKOUT
                </Link>
              </li>

<li>
  <Link
    to="/Product?filter=discount"
    className="block p-[19px] bg-amber-300 transition duration-500 hover:bg-black hover:text-white"
    onClick={() => setMenuOpen(false)}
  >
    % DISCOUNT %
  </Link>
</li>


<li>
  <Link
    to="/Product?filter=new"
    className="block p-[20px] bg-zinc-950 text-white"
    onClick={() => setMenuOpen(false)}
  >
    New This Week
  </Link>
</li>


              {/* MOBILE CART ICON */}
<li>
  <Link
    to="/cart"
    onClick={() => setMenuOpen(false)}
  >
    <FaCartShopping className="text-2xl hover:text-amber-400 cursor-pointer" />
  </Link>
</li>

<li>
  <Link
    to="/search"
    onClick={() => setMenuOpen(false)}
  >
    <FaSearch className="text-2xl hover:text-amber-400 cursor-pointer" />
  </Link>
</li>

<li>
  <Link
    to="/favorite"
    onClick={() => setMenuOpen(false)}
  >
    <FaHeart className="text-2xl hover:text-amber-400 cursor-pointer" />
  </Link>
</li>

            </ul>

          </nav>

        </div>
      )}


      {/* ================= DESKTOP SIDEBAR ================= */}

      <aside className="hidden lg:block w-full min-h-screen">

        <nav className="w-full p-[50px]">

          <ul className="space-y-10">

            {/* LOGO */}

            <li>
              <Link to="/">
                <img src="logo.jpg" alt="Logo" />
              </Link>
            </li>


            {/* HOME */}

            <li className="group relative">
               <NavLink to="/Product" className={({ isActive }) =>`relative inline-block group ${isActive ? "text-indigo-600" : "text-black hover:text-indigo-600"}`}>
                
    {({ isActive }) => (
      <>
                PRODUCTS
              <span className={`absolute left-0 -bottom-3 h-[3px] bg-indigo-600 transition-all duration-300 ${isActive ? "w-10" : "w-0 group-hover:w-10"}`}/>
      </>   )}
           </NavLink>
              </li>


            {/* SHOP */}

            <li className="group relative">
               <NavLink to="/AddProduct" className={({ isActive }) =>`relative inline-block group ${isActive ? "text-indigo-600" : "text-black hover:text-indigo-600"}`}>
                {({ isActive }) =>(
                <>
                ADD NEW ITEMS
              <span className={`absolute left-0 -bottom-3 h-[3px] bg-indigo-600 transition-all duration-300 ${isActive ? "w-10" : "w-0 group-hover:w-10"}`}></span>
               </> 
                )}
              </NavLink>
            </li>


            {/* PRODUCT */}

          <li className="group relative">
               <NavLink to="/EditProducts" className={({ isActive }) =>`relative inline-block group ${isActive ? "text-indigo-600" : "text-black hover:text-indigo-600"}`}>
               {({ isActive }) =>(
                <>
                EDIT PRODUCTS
              <span className={`absolute left-0 -bottom-3 h-[3px] bg-indigo-600 transition-all duration-300 ${isActive ? "w-10" : "w-0 group-hover:w-10"}`}/>
              </>  )}
              </NavLink>
            </li>

            {/* All Users */}

          <li className="group relative">
               <NavLink to="/allusers" className={({ isActive }) =>`relative inline-block group ${isActive ? "text-indigo-600" : "text-black hover:text-indigo-600"}`}>
               {({ isActive }) =>(
                <>
                ALL USERS
              <span className={`absolute left-0 -bottom-3 h-[3px] bg-indigo-600 transition-all duration-300 ${isActive ? "w-10" : "w-0 group-hover:w-10"}`}/>
              </>  )}
              </NavLink>
            </li>

            {/* PENDING ORDERS */}

                <li className="group relative">
               <NavLink to="/pendingorders" className={({ isActive }) =>`relative inline-block group ${isActive ? "text-indigo-600" : "text-black hover:text-indigo-600"}`}>
               {({ isActive }) =>(
                <>
                PENDING ORDERS
              <span className={`absolute left-0 -bottom-3 h-[3px] bg-indigo-600 transition-all duration-300 ${isActive ? "w-10" : "w-0 group-hover:w-10"}`}/>
              </>  )}
              </NavLink>
            </li>


            {/* DISCOUNT */}

            <li>
  <Link
    to="/Product?filter=discount"
    className="inline-block p-[19px] bg-indigo-600 text-white transition duration-500 hover:bg-black"
  >
    % DISCOUNT %
  </Link>
</li>


            {/* NEW THIS WEEK */}
<li>
  <Link
    to="/Product?filter=new"
    className="inline-block p-[20px] bg-zinc-950 border border-transparent text-white transition duration-500 hover:bg-transparent hover:border-indigo-600 hover:text-black"
  >
    New This Week
  </Link>
</li>

            {/* CART ICON */}

        <li>
  <Link
    className="w-[90px] flex flex-row justify-evenly hover:text-indigo-600 cursor-pointer"
  >
    <FaCartShopping className="text-2xl " />
    <span className="text-xl">Search</span>
  </Link>
</li>
<li>
  <Link
    className="w-[90px] flex flex-row justify-evenly hover:text-indigo-600 cursor-pointer"
  >
    <FaSearch className="text-2xl hover:text-amber-400 cursor-pointer" />
    <span className="text-xl">Search</span>
  </Link>
</li>

<li>
  <Link
    className="w-[90px] flex flex-row justify-evenly hover:text-indigo-600 cursor-pointer"
  >
    <FaHeart className="text-2xl hover:text-amber-400 cursor-pointer" />
    <span className="text-xl">Favorite</span>
  </Link>
</li>

          </ul>

        </nav>

      </aside>

    </div>
  
        </>
    )
}
export default Dashboard;