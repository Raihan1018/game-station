import React from "react";
import { NavLink } from "react-router-dom";

const NavLinks = ({ to, text }) => {
  return (
    <NavLink
      className={({ isActive }) =>
        isActive
          ? "text-green-300 font-semibold  underline underline-offset-8"
          : ""
      }
      to={to}
    >
      {text}
    </NavLink>
  );
};

export default NavLinks;
