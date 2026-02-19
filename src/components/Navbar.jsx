import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar bg-white shadow-lg sticky top-0 z-50 px-4 lg:px-8">
      <div className="container mx-auto">
        <div className="flex-1">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('inicio')}
            className="text-2xl lg:text-3xl font-display font-bold text-brand-blue cursor-pointer hover:scale-105 transition-transform"
          >
            <span className="text-brand-red">Señor</span> <span className="text-brand-cyan">Camarón</span>
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="flex-none hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-base font-body font-medium">
            <li>
              <button 
                onClick={() => scrollToSection('inicio')}
                className="text-brand-blue hover:text-brand-cyan transition-colors"
              >
                Inicio
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('menu')}
                className="text-brand-blue hover:text-brand-cyan transition-colors"
              >
                Menú
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('sucursales')}
                className="text-brand-blue hover:text-brand-cyan transition-colors"
              >
                Sucursales
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('contacto')}
                className="text-brand-blue hover:text-brand-cyan transition-colors"
              >
                Contacto
              </button>
            </li>
          </ul>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex-none lg:hidden">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="btn btn-ghost btn-circle"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100">
          <ul className="menu menu-vertical px-4 py-2">
            <li>
              <button 
                onClick={() => scrollToSection('inicio')}
                className="text-brand-blue hover:text-brand-cyan transition-colors"
              >
                Inicio
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('menu')}
                className="text-brand-blue hover:text-brand-cyan transition-colors"
              >
                Menú
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('sucursales')}
                className="text-brand-blue hover:text-brand-cyan transition-colors"
              >
                Sucursales
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('contacto')}
                className="text-brand-blue hover:text-brand-cyan transition-colors"
              >
                Contacto
              </button>
            </li>
            <li className="mt-2">
              <button className="btn btn-primary text-brand-blue font-bold w-full">
                <Phone className="w-5 h-5" />
                Pedir Ahora
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
