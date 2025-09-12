import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  // This function now correctly applies all specified hover and active states.
  const getNavLinkClass = ({ isActive }) => {
    // Base classes for all links to enable smooth transitions
    const baseClasses = 'inline-block font-semibold text-white transition-all duration-300';

    if (isActive) {
      // ACTIVE link styles: A different color, underlined, scaled, and pb-1
      return `${baseClasses} text-cyan-300 underline scale-105 pb-1`;
    } else {
      // INACTIVE link styles: Default white, with hover effects for scale and color
      return `${baseClasses} hover:scale-105 hover:text-gray-300`;
    }
  };

  return (
    <nav className="bg-blue-500 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Adjusted height for the new, smaller padding */}
        <div className="flex items-center justify-between h-20"> 
          
          <NavLink to="/" className="flex-shrink-0 flex flex-col items-center">
            <img src="/assets/logo4.svg" alt="Telecure Logo" className="h-14 w-14" />
            <h3 className="text-xs text-blue-100 font-medium">Care Meets Convenience</h3>
          </NavLink>

          {/* Desktop Navigation Links - Spacing adjusted for scale effect */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <NavLink to="/" className={getNavLinkClass}>Home</NavLink>
            <NavLink to="/about" className={getNavLinkClass}>About</NavLink>
            <NavLink to="/services" className={getNavLinkClass}>Services</NavLink>
            <NavLink to="/signup" className={getNavLinkClass}>Sign up</NavLink>
          </div>

          <div className="hidden md:block">
            <img src="/assets/user3.svg" alt="User Profile" className="h-12 w-12 rounded-full p-1 border-2 border-blue-500" />
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-blue-100 hover:text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-700" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-2 sm:px-3 text-center">
            <NavLink to="/" className={(navData) => `block py-2 ${getNavLinkClass(navData)}`}>Home</NavLink>
            <NavLink to="/about" className={(navData) => `block py-2 ${getNavLinkClass(navData)}`}>About</NavLink>
            <NavLink to="/services" className={(navData) => `block py-2 ${getNavLinkClass(navData)}`}>Services</NavLink>
            <NavLink to="/signup" className={(navData) => `block py-2 ${getNavLinkClass(navData)}`}>Sign up</NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Nav;