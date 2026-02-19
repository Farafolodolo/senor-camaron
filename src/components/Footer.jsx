import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="bg-brand-blue text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-3xl font-display font-bold">
              <span className="text-brand-yellow">Señor</span> <span className="text-brand-cyan">Camarón</span>
            </h3>
            <p className="text-white/80 font-body">
              La mejor comida del mar en Chihuahua. Mariscos frescos y un ambiente tropical único desde hace más de 15 años.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://www.facebook.com/senorcamaron" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-circle btn-sm bg-brand-cyan hover:bg-brand-yellow border-none text-white hover:text-brand-blue transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://www.instagram.com/senor.camaron.cuu/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-circle btn-sm bg-brand-cyan hover:bg-brand-yellow border-none text-white hover:text-brand-blue transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-display font-bold text-brand-yellow mb-4">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-2 font-body">
              <li>
                <button 
                  onClick={() => document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-brand-cyan transition-colors"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-brand-cyan transition-colors"
                >
                  Menú
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('sucursales')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-brand-cyan transition-colors"
                >
                  Sucursales
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-brand-cyan transition-colors"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-display font-bold text-brand-yellow mb-4">
              Contacto
            </h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brand-cyan flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-white/70">Llámanos</p>
                  <a href="tel:6144120404" className="hover:text-brand-cyan transition-colors">
                    614 415 8435
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-cyan flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-white/70">Email</p>
                  <a href="sr.camaron_@hotmail.com" className="hover:text-brand-cyan transition-colors">
                    sr.camaron_@hotmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-cyan flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-white/70">Matriz</p>
                  <p>Av. 20 de Noviembre</p>
                  <p>Chihuahua, Chih.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-xl font-display font-bold text-brand-yellow mb-4">
              Horarios
            </h4>
            <div className="space-y-3 font-body">
              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-brand-cyan font-semibold mb-2">Lunes a Domingo</p>
                <p className="text-2xl font-display font-bold text-brand-yellow">
                  11:00 AM - 9:00 PM
                </p>
              </div>
              <p className="text-sm text-white/70">
                * Horario puede variar por sucursal
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-body">
            <p className="text-white/80">
              © {currentYear} <span className="font-bold text-brand-yellow">Señor Camarón</span>. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-white/80">
              <button className="hover:text-brand-cyan transition-colors">
                Privacidad
              </button>
              <button className="hover:text-brand-cyan transition-colors">
                Términos
              </button>
              <button className="hover:text-brand-cyan transition-colors">
                Aviso Legal
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
