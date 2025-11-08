import React, { useEffect, useState, useContext } from "react";
import NavLinks from "../NavLinks/NavLinks";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import Loading from "../Loading/Loading";
import Lottie from "lottie-react";
import userAnimation from "../../Animation/Profile.json";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import toast from "react-hot-toast";

const Header = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    signOutUser()
      .then(() => {
        toast.success("Logged out successfully");
        navigate("/"); 
      })
      .catch((error) => toast.error(error.message));
  };

  useEffect(() => {
    if (!searchTerm.trim()) {
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    const timer = setTimeout(() => {
      navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
      setIsTyping(false);
    }, 250);

    return () => clearTimeout(timer);
  }, [searchTerm, navigate]);

  const links = (
    <>
      <li className="text-lg">
        <NavLinks to="/" text="Home" />
      </li>
      <li className="text-lg">
        <NavLinks to="/all-games" text="All Games" />
      </li>
      <li className="text-lg">
        <NavLinks to="/about" text="About" />
      </li>
      <li className="text-lg">
        <NavLinks to="/blogs" text="Blogs" />
      </li>
      <li className="text-lg">
        <NavLinks to="/community" text="Community" />
      </li>
      <li className="text-lg">
        <NavLinks to="/events" text="Events" />
      </li>
      <li className="text-lg">
        <NavLinks to="/contact" text="Contact" />
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm px-4 sticky top-0 z-50">
      <div className="flex-1">
        {/* Mobile Dropdown */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            {links}
          </ul>
        </div>

        {/* Logo */}
        <Link
          to="/"
          className="btn btn-ghost font-bold text-2xl gap-2 items-center"
        >
          <img src={logo} alt="Game Station Logo" className="w-8 h-8" />
          <span className="text-2xl">
            <span className="text-green-400 ">Game</span> Station
          </span>
        </Link>
      </div>

      {/* Middle Links */}
      <div className="hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium items-center">
          {links}
        </ul>
      </div>

      {/* Search + User */}
      <div className="flex gap-2 ml-4 items-center">
        <div className="hidden md:flex relative">
          <input
            type="text"
            placeholder="Search games..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input input-bordered w-48"
          />
          {isTyping && (
            <div className="absolute inset-0 flex justify-center items-center bg-black/30 rounded-md">
              <Loading />
            </div>
          )}
        </div>

        {user ? (
          // User Avatar + Dropdown when logged in
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full overflow-hidden">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="User Avatar" />
                ) : (
                  <Lottie animationData={userAnimation} loop />
                )}
              </div>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <li>
                <Link to="/profile">Profile</Link>
              </li>
              <li>
                <button onClick={handleLogout} className="">
                  Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          // Login Button when not logged in
          <Link
            to="/login"
            className="btn bg-green-400 hover:bg-green-500 text-black px-4 py-2 rounded-lg"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Header;
