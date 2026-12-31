import Header from "./Header.jsx"
import Footer from "./Footer.jsx";

import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
        <Header/>

        <main className="w-full ">
          <Outlet />
        </main>
      
<Footer/>
      
    </>
  );
};

export default Layout;