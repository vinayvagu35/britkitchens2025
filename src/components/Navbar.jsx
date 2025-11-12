import React from "react";

function Navbar() {
  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="max-w-content mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-heading text-gray-900">
          Brit<span className="text-primary">Kitchens</span>
        </h1>

        <ul className="hidden md:flex space-x-8 font-medium">
          <li className="hover:text-primary transition-colors cursor-pointer">Home</li>
          <li className="hover:text-primary transition-colors cursor-pointer">Kitchens</li>
          <li className="hover:text-primary transition-colors cursor-pointer">Worktops</li>
          <li className="hover:text-primary transition-colors cursor-pointer">About</li>
          <li className="hover:text-primary transition-colors cursor-pointer">Contact</li>
        </ul>

        <button className="md:hidden text-gray-900">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5M3.75 12h16.5m-16.5 6.75h16.5" />
          </svg>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
