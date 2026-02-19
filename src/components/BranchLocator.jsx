import React, { useState } from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

const BranchLocator = () => {
  // Datos de las sucursales
  const branches = [
    {
      id: 1,
      name: '20 de Noviembre',
      phone: '614 412 0404',
      mapPlaceholder: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.7670052952026!2d-106.06586072590547!3d28.63674438389188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86ea5cac08847b99%3A0x6f6bd248dbedf0f2!2zU2XDsW9yIENhbWFyw7Nu!5e0!3m2!1ses-419!2smx!4v1771472010257!5m2!1ses-419!2smx',
      address: 'Av. 20 de Noviembre, Chihuahua'
    },
    {
      id: 2,
      name: 'San Felipe',
      phone: '614 426 6946',
      mapPlaceholder: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13079.736642199741!2d-106.10246322144921!3d28.641953617878407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86ea4339fc989d0b%3A0xf1ac0d9dd8651f9f!2zU2XDsW9yIENhbWFyw7Nu!5e0!3m2!1ses-419!2smx!4v1771473250930!5m2!1ses-419!2smx',
      address: 'San Felipe, Chihuahua'
    },
    {
      id: 3,
      name: 'Saucito',
      phone: '614 425 5902',
      mapPlaceholder: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.823621712541!2d-106.13011902590424!3d28.664999382608098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86ea42f1492f5ce9%3A0x1d4da9ca327d21!2zU2XDsW9yIENhbWFyw7Nu!5e0!3m2!1ses-419!2smx!4v1771473399003!5m2!1ses-419!2smx',
      address: 'Saucito, Chihuahua'
    },
    {
      id: 4,
      name: 'Tecnológico',
      phone: '614 389 1270',
      mapPlaceholder: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.6020677954652!2d-106.09990412590395!3d28.671631382306614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86ea4308f0d994b9%3A0x9e070d0ed5e4f424!2zU2XDsW9yIENhbWFyw7Nu!5e0!3m2!1ses-419!2smx!4v1771473461049!5m2!1ses-419!2smx',
      address: 'Zona Tecnológico, Chihuahua'
    },
    {
      id: 5,
      name: 'Pacheco',
      phone: '614 346 0370',
      mapPlaceholder: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.385113489341!2d-106.068031925905!3d28.6481853833722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86ea4358ed151399%3A0x952cb003b7e47ede!2zU2XDsW9yIENhbWFyw7Nu!5e0!3m2!1ses-419!2smx!4v1771473540534!5m2!1ses-419!2smx',
      address: 'Pacheco, Chihuahua'
    },
    {
      id: 6,
      name: 'Cantera',
      phone: '614 415 8435',
      mapPlaceholder: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.5185261235392!2d-106.14823992590519!3d28.644188983553747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86ea431eb6ed22cd%3A0x1aa8e90a9ae18112!2zU2XDsW9yIENhbWFyw7Nu!5e0!3m2!1ses-419!2smx!4v1771473595226!5m2!1ses-419!2smx',
      address: 'Cantera, Chihuahua'
    }
  ];

  const [selectedBranch, setSelectedBranch] = useState(branches[0]);

  return (
    <section id="sucursales" className="py-20 bg-gradient-to-b from-white to-brand-cyan/10">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-blue mb-4">
            Nuestras Sucursales
          </h2>
          <p className="text-xl text-brand-blue/80 font-body max-w-2xl mx-auto">
            Encuentra la sucursal más cercana a ti y disfruta del mejor marisco en Chihuahua
          </p>
        </div>

        {/* Branch Selector - Tabs (Desktop) / Dropdown (Mobile) */}
        <div className="mb-8">
          {/* Mobile Dropdown */}
          <div className="lg:hidden">
            <select 
              className="select select-bordered w-full text-lg font-body bg-white border-brand-cyan border-2"
              value={selectedBranch.id}
              onChange={(e) => {
                const branch = branches.find(b => b.id === parseInt(e.target.value));
                setSelectedBranch(branch);
              }}
            >
              {branches.map(branch => (
                <option key={branch.id} value={branch.id}>
                  📍 {branch.name}
                </option>
              ))}
            </select>
          </div>

          {/* Desktop Tabs */}
          <div className="hidden lg:block">
            <div className="tabs tabs-boxed bg-white/80 backdrop-blur-sm p-2 shadow-lg max-w-4xl mx-auto border-2 border-brand-cyan/30">
              {branches.map(branch => (
                <button
                  key={branch.id}
                  onClick={() => setSelectedBranch(branch)}
                  className={`tab tab-lg font-body font-semibold transition-all ${
                    selectedBranch.id === branch.id
                      ? 'tab-active bg-brand-cyan text-white'
                      : 'text-brand-blue hover:bg-brand-cyan/20'
                  }`}
                >
                  📍 {branch.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Branch Info */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Info Card */}
          <div className="card bg-white shadow-2xl border-2 border-brand-cyan/30">
            <div className="card-body justify-between">
              <h3 className="card-title text-3xl font-display font-bold text-brand-blue mb-8">
                Sucursal {selectedBranch.name}
              </h3>

              {/* Phone */}
              <div className="flex items-start gap-4 p-6 bg-brand-yellow/20 rounded-lg mb-6">
                <Phone className="w-7 h-7 text-brand-red flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-body font-semibold text-brand-blue/70 mb-2">
                    Teléfono
                  </p>
                  <a 
                    href={`tel:${selectedBranch.phone.replace(/\s/g, '')}`}
                    className="text-2xl font-display font-bold text-brand-blue hover:text-brand-cyan transition-colors"
                  >
                    {selectedBranch.phone}
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4 p-6 bg-brand-cyan/10 rounded-lg mb-6">
                <MapPin className="w-7 h-7 text-brand-red flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-body font-semibold text-brand-blue/70 mb-2">
                    Dirección
                  </p>
                  <p className="text-lg font-body text-brand-blue">
                    {selectedBranch.address}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 p-6 bg-brand-blue/10 rounded-lg">
                <Clock className="w-7 h-7 text-brand-red flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-body font-semibold text-brand-blue/70 mb-2">
                    Horario
                  </p>
                  <p className="text-lg font-body text-brand-blue font-semibold">
                    Lunes a Domingo
                  </p>
                  <p className="text-xl font-display font-bold text-brand-blue mt-1">
                    11:00 AM - 9:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="card bg-white shadow-2xl border-2 border-brand-cyan/30 overflow-hidden">
            <div className="relative w-full h-full min-h-[400px] lg:min-h-[500px]">
              {/* Google Maps iframe */}
              <iframe
                src={selectedBranch.mapPlaceholder}
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Mapa de ${selectedBranch.name}`}
              ></iframe>
            </div>
          </div>
        </div>

        {/* All Branches Quick View */}
        <div className="mt-16">
          <h3 className="text-2xl font-display font-bold text-brand-blue text-center mb-8">
            Todas Nuestras Ubicaciones
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {branches.map(branch => (
              <div 
                key={branch.id}
                onClick={() => {
                  setSelectedBranch(branch);
                  window.scrollTo({ top: document.getElementById('sucursales').offsetTop - 100, behavior: 'smooth' });
                }}
                className="card bg-white shadow-lg hover:shadow-2xl transition-all cursor-pointer border-2 border-transparent hover:border-brand-cyan group"
              >
                <div className="card-body">
                  <h4 className="card-title text-xl font-display text-brand-blue group-hover:text-brand-cyan transition-colors">
                    📍 {branch.name}
                  </h4>
                  <p className="text-brand-blue/70 font-body flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {branch.phone}
                  </p>
                  <button className="btn btn-sm btn-outline border-brand-cyan text-brand-cyan hover:bg-brand-cyan hover:text-white mt-2">
                    Ver Detalles
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BranchLocator;
