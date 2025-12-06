import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'bg-blue-700' : '';

  const handleBackup = () => {
    window.open('http://localhost:3001/api/data', '_blank');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold">Manga/Anime Takip</h1>
        <div className="flex space-x-4 items-center">
          <Link 
            to="/" 
            className={`px-3 py-2 rounded hover:bg-blue-700 transition ${isActive('/')}`}
          >
            İzlediklerim
          </Link>
          <Link 
            to="/favorites" 
            className={`px-3 py-2 rounded hover:bg-blue-700 transition ${isActive('/favorites')}`}
          >
            Favoriler
          </Link>
          <button 
            onClick={handleBackup}
            className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded text-sm ml-4"
          >
            Yedekle (JSON)
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
