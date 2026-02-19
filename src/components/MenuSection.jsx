import React from 'react';
import { ChefHat, Fish, Salad, Shell } from 'lucide-react';
import cevicheImg from '../imgs/Ceviche-de-Camaron.jpeg';
import camaronesCocoImg from '../imgs/camarones-coco.webp';
import coctelImg from '../imgs/coctel.jpg';
import tostadaImg from '../imgs/tostada.webp';

const MenuSection = () => {
  const menuCategories = [
    {
      id: 1,
      icon: <Fish className="w-8 h-8" />,
      title: 'Ceviches',
      description: 'Frescos y preparados al momento',
      items: ['Ceviche de Camarón', 'Ceviche de Pescado', 'Aguachile', 'Ceviche Mixto'],
      bgImage: cevicheImg,
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      id: 2,
      icon: <Shell className="w-8 h-8" />,
      title: 'Especialidades',
      description: 'Los favoritos de la casa',
      items: ['Camarones al Coco', 'Camarones Empanizados', 'Filete Zarandeado', 'Pulpo al Ajillo'],
      bgImage: camaronesCocoImg,
      gradient: 'from-orange-500 to-red-600'
    },
    {
      id: 3,
      icon: <ChefHat className="w-8 h-8" />,
      title: 'Cócteles',
      description: 'Combinaciones perfectas',
      items: ['Cóctel de Camarón', 'Vuelve a la Vida', 'Campechana', 'Cóctel de Pulpo'],
      bgImage: coctelImg,
      gradient: 'from-pink-500 to-rose-600'
    },
    {
      id: 4,
      icon: <Salad className="w-8 h-8" />,
      title: 'Tostadas',
      description: 'Crujientes y deliciosas',
      items: ['Tostada de Ceviche', 'Tostada de Atún', 'Tostada Mixta', 'Tostada Especial'],
      bgImage: tostadaImg,
      gradient: 'from-yellow-500 to-amber-600'
    }
  ];

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-blue mb-4">
            Nuestro Menú
          </h2>
          <p className="text-xl text-brand-blue/80 font-body max-w-2xl mx-auto">
            Descubre los sabores del mar con nuestras especialidades preparadas con los ingredientes más frescos
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {menuCategories.map((category) => (
            <div
              key={category.id}
              className="card bg-white shadow-xl hover:shadow-2xl transition-all overflow-hidden group cursor-pointer h-96"
            >
              {/* Hero Card con Imagen de Fondo */}
              <div 
                className="relative w-full h-full"
                style={category.bgImage ? {
                  backgroundImage: `url(${category.bgImage})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                } : {}}
              >
                {/* Gradient Overlay - Si no hay imagen, muestra gradiente completo */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} ${category.bgImage ? 'opacity-60' : 'opacity-100'} group-hover:opacity-70 transition-opacity`}></div>
                
                {/* Contenido Superpuesto */}
                <div className="relative h-full flex flex-col justify-between p-6 text-white z-10">
                  {/* Header con Icono */}
                  <div className="flex items-center justify-between">
                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full group-hover:scale-110 transition-transform">
                      {category.icon}
                    </div>
                    {!category.bgImage && (
                      <div className="badge badge-lg bg-white/20 backdrop-blur-sm border-white/40 text-white font-semibold">
                        Sin Imagen
                      </div>
                    )}
                  </div>
                  
                  {/* Contenido */}
                  <div className="space-y-3">
                    <h3 className="text-3xl font-display font-bold drop-shadow-lg">
                      {category.title}
                    </h3>
                    
                    <p className="text-sm font-body drop-shadow-md opacity-90">
                      {category.description}
                    </p>
                    
                    {/* Items - Siempre visibles */}
                    <ul className="space-y-1">
                      {category.items.map((item, index) => (
                        <li key={index} className="text-xs font-body flex items-center gap-2 drop-shadow-md">
                          <span className="text-brand-yellow font-bold">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-brand-yellow via-brand-cyan to-brand-yellow p-8 md:p-12 rounded-3xl shadow-2xl text-center">
          <h3 className="text-3xl md:text-4xl font-display font-bold text-brand-blue mb-4">
            ¿Listo para disfrutar?
          </h3>
          <p className="text-lg md:text-xl text-brand-blue/90 font-body mb-6 max-w-2xl mx-auto">
            Pide tu platillo favorito y disfruta del auténtico sabor del mar
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn btn-lg bg-brand-red hover:bg-brand-red/90 text-white border-none font-bold shadow-xl">
              Ver Menú Completo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
