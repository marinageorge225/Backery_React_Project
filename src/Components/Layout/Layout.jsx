import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

const Layout = () => {
  //will have the components that are common to all pages like navbar and footer
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: "70px" }}>
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default Layout;
