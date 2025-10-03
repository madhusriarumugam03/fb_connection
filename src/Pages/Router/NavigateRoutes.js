import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserDetails from "../UserDetailsMaintain/UserDetails";

const NavigateRoutes = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UserDetails/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default NavigateRoutes;
