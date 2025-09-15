import React from "react";
import { Link, useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();
  const Pages = location.pathname;

  return (
    <header className="bg-white shadow-lg flex items-center justify-between px-10 py-6 rounded-b-2xl">
      {/* Logo and Title */}
      <div className="flex items-center gap-4">
        {/* Modern Logo */}
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
          <div className="w-5 h-5 bg-white rounded-full" />
        </div>
        <Link to="/">
          <span className="font-extrabold text-2xl text-gray-900 tracking-tight">
            Post Viewer
          </span>
        </Link>
      </div>
      {/* Navigation */}
      <nav className="flex items-center gap-10 ml-12">
        <a
          href="/"
          className={`text-lg ${
            Pages === "/"
              ? "text-blue-600 font-bold underline underline-offset-4"
              : "text-gray-500 hover:text-blue-600"
          }`}
        >
          Home
        </a>
        <a
          href="/posts"
          className={`text-lg ${
            Pages === "/posts"
              ? "text-blue-600 font-bold underline underline-offset-4"
              : "text-gray-500 hover:text-blue-600"
          }`}
        >
          Posts
        </a>
        <a
          href="/users"
          className={`text-lg ${
            Pages === "/users"
              ? "text-blue-600 font-bold underline underline-offset-4"
              : "text-gray-500 hover:text-blue-600"
          }`}
        >
          Users
        </a>
      </nav>
      {/* Auth Buttons */}
      <div className="flex items-center gap-4">
        <Link
          to="/login"
          className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="px-4 py-2 rounded-lg border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50 transition"
        >
          Signup
        </Link>
      </div>
    </header>
  );
}

export default Header;
