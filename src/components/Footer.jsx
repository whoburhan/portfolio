import React from 'react';

const Footer = () => {
  return (
    <footer className="hero-bg text-white py-10">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="https://www.linkedin.com/in/burhanlatiefdar" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition duration-300"><i className="fab fa-linkedin fa-2x"></i></a>
          <a href="https://github.com/whoburhan" className="text-gray-400 hover:text-white transition duration-300"><i className="fab fa-github fa-2x"></i></a>   
        </div>
        <p>&copy; {new Date().getFullYear()} Burhan Latief Dar. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;