import React from 'react';
import { ChevronDown, Trophy, Zap, Sparkles } from 'lucide-react';
import logoImage from '../imgs/logo.jpg';

const Hero = () => {
  const scrollToSucursales = () => {
    const element = document.getElementById('sucursales');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-yellow via-brand-yellow to-brand-cyan overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 text-9xl">🦐</div>
        <div className="absolute bottom-20 right-10 text-9xl">🦀</div>
        <div className="absolute top-1/2 left-1/4 text-7xl">🐚</div>
        <div className="absolute top-1/3 right-1/4 text-7xl">🐟</div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-brand-blue leading-tight">
              La Rica Comida del Mar en{' '}
              <span className="text-brand-red">Chihuahua</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-brand-blue font-body font-medium max-w-2xl mx-auto lg:mx-0">
              Mariscos frescos, ambiente tropical y el mejor sabor del norte
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button 
                onClick={scrollToSucursales}
                className="btn btn-lg bg-brand-red hover:bg-brand-red/90 text-white border-none font-bold text-lg shadow-xl hover:scale-105 transition-transform"
              >
                Ver Sucursales
              </button>
              <button className="btn btn-lg btn-outline border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white font-bold text-lg">
                Ver Menú
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-8 max-w-xl mx-auto lg:mx-0">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Trophy className="w-10 h-10 text-brand-blue" />
                </div>
                <p className="text-sm font-body font-semibold text-brand-blue">Calidad Premium</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Zap className="w-10 h-10 text-brand-cyan" />
                </div>
                <p className="text-sm font-body font-semibold text-brand-blue">Servicio Rápido</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Sparkles className="w-10 h-10 text-brand-red" />
                </div>
                <p className="text-sm font-body font-semibold text-brand-blue">100% Fresco</p>
              </div>
            </div>
          </div>

          {/* Image/Illustration */}
          <div className="relative">
            <div className="relative w-full h-96 lg:h-[500px] bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-brand-blue">
              {/* Logo Image */}
              <img 
                src={logoImage} 
                alt="Señor Camarón - Mariscos Frescos" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-brand-red text-white px-6 py-4 rounded-2xl shadow-xl transform rotate-3">
              <p className="text-sm font-bold">+15 Años</p>
              <p className="text-xs">de Tradición</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button 
        onClick={scrollToSucursales}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ChevronDown className="w-8 h-8 text-brand-blue" />
      </button>
    </section>
  );
};

export default Hero;
