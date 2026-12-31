import Dashboard from "./Dashboard.jsx";

import { Outlet } from "react-router-dom";

const Layout2 = () => {
  return (
    <>
      <div className="flex flex-col lg:flex-row w-full">
        <Dashboard />

        <main className="w-full lg:w-3/4">
          <Outlet />
        </main>
      </div>

      
    </>
  );
};

export default Layout2;