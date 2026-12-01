import React, { useState } from "react";

import { baseUrl, TriggerLogout } from "../Api.js";

const Logout = () => {
  const navigateToHome = () => {
    window.location.href = baseUrl;
    //navigate(baseUrl); // Use the navigate function to go to the /register route when "Register Now" is clicked
  };

  TriggerLogout();
  navigateToHome();
  return <div></div>;
};
export default Logout;
