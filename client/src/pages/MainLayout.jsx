import React from "react";
import AppHeader from "../components/header/header.jsx";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <AppHeader />
      <Outlet />
    </>
  );
}

export default MainLayout;
