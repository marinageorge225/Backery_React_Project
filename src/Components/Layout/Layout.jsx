import React from "react";
import { Outlet } from "react-router";
import { useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

const Layout = () => {
  const { pathname } = useLocation();

  // ✅ Hide navbar and footer on these routes
  const hideChrome = ["/login", "/register"].includes(pathname);

  //will have the components that are common to all pages like navbar and footer
  return (
    <>
      {!hideChrome && <Navbar />}
      <div style={{ paddingTop: hideChrome ? "0" : "70px" }}>
        <Outlet />
      </div>
      {!hideChrome && <Footer />}
    </>
  );
};

export default Layout;
