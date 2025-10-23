import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinkClass = ({ isActive }) => isActive ? 'text-indigo-600 font-bold' : 'text-gray-600 hover:text-indigo-600 font-medium';
  const mobileNavLinkClass = ({ isActive }) => isActive ? 'block py-3 px-6 text-sm bg-indigo-50 font-bold text-indigo-600' : 'block py-3 px-6 text-sm hover:bg-gray-100';

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-gray-800">Burhan Latief Dar</Link>
        <div className="hidden md:flex space-x-8">
          <a href="/#about" className="text-gray-600 hover:text-indigo-600 font-medium">About</a>
          <a href="/#experience" className="text-gray-600 hover:text-indigo-600 font-medium">Experience</a>
          <a href="/#projects" className="text-gray-600 hover:text-indigo-600 font-medium">Projects</a>
          <a href="/#achievements" className="text-gray-600 hover:text-indigo-600 font-medium">Achievements</a>
          <a href="/#skills" className="text-gray-600 hover:text-indigo-600 font-medium">Skills</a>
          <NavLink to="/blog" className={navLinkClass}>Blog</NavLink>
          <a href="/#contact" className="text-gray-600 hover:text-indigo-600 font-medium">Contact</a>
        </div>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden flex items-center">
          <i className="fas fa-bars text-2xl"></i>
        </button>
      </nav>
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <a href="/#about" onClick={() => setIsMenuOpen(false)} className="block py-3 px-6 text-sm hover:bg-gray-100">About</a>
          <a href="/#experience" onClick={() => setIsMenuOpen(false)} className="block py-3 px-6 text-sm hover:bg-gray-100">Experience</a>
          <a href="/#projects" onClick={() => setIsMenuOpen(false)} className="block py-3 px-6 text-sm hover:bg-gray-100">Projects</a>
          <a href="/#achievements" onClick={() => setIsMenuOpen(false)} className="block py-3 px-6 text-sm hover:bg-gray-100">Achievements</a>
          <a href="/#skills" onClick={() => setIsMenuOpen(false)} className="block py-3 px-6 text-sm hover:bg-gray-100">Skills</a>
          <NavLink to="/blog" onClick={() => setIsMenuOpen(false)} className={mobileNavLinkClass}>Blog</NavLink>
          <a href="/#contact" onClick={() => setIsMenuOpen(false)} className="block py-3 px-6 text-sm hover:bg-gray-100">Contact</a>
        </div>
      )}
    </header>
  );
};
export default Header;
