import React from "react";
import { NavLink } from "react-router";

import logo from "../assets/logo.png";
import { Github } from "lucide-react";

const Navbar = () => {
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive ? "text-blue-600 " : "text-black"
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/apps"
                  className={({ isActive }) =>
                    isActive ? "text-blue-600" : "text-black"
                  }
                >
                  Apps
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/installation"
                  className={({ isActive }) =>
                    isActive ? "text-blue-600" : "text-black"
                  }
                >
                  Installation{" "}
                </NavLink>
              </li>
            </ul>
          </div>
          <img src={logo} alt="" className="w-[40px] " />
          <NavLink to="/" className="text-[#632EE3] font-semibold">
            Hero.IO
          </NavLink>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className=" flex gap-4 menu-horizontal px-1">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-blue-600 " : "text-black"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/apps"
                className={({ isActive }) =>
                  isActive ? "text-blue-600" : "text-black"
                }
              >
                Apps
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/installation"
                className={({ isActive }) =>
                  isActive ? "text-blue-600" : "text-black"
                }
              >
                Installation{" "}
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <button className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-semibold hover:opacity-90 flex gap-2.5 px-3 py-3 rounded-sm">
            {" "}
            <span>
              <Github />
            </span>{" "}
            <span>Contribute</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
