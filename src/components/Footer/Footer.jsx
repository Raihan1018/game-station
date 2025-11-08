import React from "react";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";
import NavLinks from "../NavLinks/NavLinks";
import { FaFacebook, FaGithub, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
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
    <footer>
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex justify-center text-teal-600 dark:text-teal-300">
          {/* Logo */}
          <Link
            to="/"
            className="btn btn-ghost font-bold text-3xl gap-2 items-center"
          >
            <img src={logo} alt="Game Station Logo" className="w-20" />
            <span>
              <span className="text-green-400">Game</span> Station
            </span>
          </Link>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center leading-relaxed text-gray-500 dark:text-gray-400">
          The greatest meaning isn't found in searching for a grand answer, but
          in the quiet, consistent act of creation. It's in the small, daily
          choices to be kind, to build something lasting, or to learn something
          new. Meaning is the sum of your positive impact, however small it may
          seem. Don't wait for a revelation; start making a difference exactly
          where you stand.
        </p>

        <ul className="mt-12 flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-12">
          {links}
        </ul>

        <ul className="mt-12 flex justify-center gap-6 md:gap-8">
          <Link
            className="text-xl hover:scale-105"
            to={"https://github.com/Raihan1018"}
            target="_blank"
          >
            <FaGithub />
          </Link>

          <Link
            className="text-xl hover:scale-105"
            to={"https://www.facebook.com/"}
            target="_blank"
          >
            <FaFacebook />
          </Link>

          <Link
            className="text-xl hover:scale-105"
            to={"https://instagram.com"}
            target="_blank"
          >
            <FaInstagram />
          </Link>

          <Link
            className="text-xl hover:scale-105"
            to={"https://youtube.com"}
            target="_blank"
          >
            <FaYoutube />
          </Link>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
