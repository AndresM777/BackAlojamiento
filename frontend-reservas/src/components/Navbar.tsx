import React from 'react';
import { Plane, UserCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Plane className="h-7 w-7 text-blue-300" />
            <Link to="/" className="text-xl font-bold tracking-wider hover:text-blue-200 transition">
              AlojamientosGlobal
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/buscar" className="text-sm text-blue-200 hover:text-white transition hidden md:block">
              Explorar
            </Link>
            <button
              onClick={() => navigate('/auth')}
              className="px-4 py-2 text-sm font-medium hover:bg-blue-800 rounded-lg transition"
            >
              Inicia sesión
            </button>
            <button
              onClick={() => navigate('/auth')}
              className="px-4 py-2 text-sm font-medium bg-yellow-400 hover:bg-yellow-300 text-blue-900 rounded-lg transition shadow font-bold"
            >
              Crear cuenta
            </button>
            <UserCircle className="h-8 w-8 text-gray-300 ml-1 cursor-pointer hover:text-white transition hidden md:block" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
