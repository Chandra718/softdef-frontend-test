"use client";

import { useState } from "react";
import {
  FiSearch,
  FiShoppingBag,
  FiMenu,
  FiX,
} from "react-icons/fi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 w-full z-50">

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8 flex items-center justify-between text-white">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">🪴</span>

          <h1 className="text-2xl font-bold">
            FloraVision.
          </h1>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-10 text-sm font-light">
          <li className="cursor-pointer hover:text-green-300 transition">
            Home
          </li>

          <li className="cursor-pointer hover:text-green-300 transition">
            Plants Type
          </li>

          <li className="cursor-pointer hover:text-green-300 transition">
            More
          </li>

          <li className="cursor-pointer hover:text-green-300 transition">
            Contact
          </li>
        </ul>

        {/* Desktop Icons */}
        <div className="hidden md:flex items-center gap-6 text-xl">
          <FiSearch className="cursor-pointer" />
          <FiShoppingBag className="cursor-pointer" />
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/90 text-white px-6 py-6">
          <ul className="flex flex-col gap-5 text-sm">
            <li>Home</li>
            <li>Plants Type</li>
            <li>More</li>
            <li>Contact</li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;