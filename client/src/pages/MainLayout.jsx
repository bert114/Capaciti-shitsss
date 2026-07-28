import React from "react";
import { Outlet } from "react-router-dom";
import HeaderMain from "../components/HeaderMain.jsx";

function MainLayout() {
  return (
    <>
      {/* <HeaderMain /> */}
      <HeaderMain />

      <Outlet />
    </>
  );
}

export default MainLayout;
