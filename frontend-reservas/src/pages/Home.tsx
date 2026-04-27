import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [destino, setDestino] = useState('');
  const [fechaCheckIn, setFechaCheckIn] = useState('');
  const [fechaCheckOut, setFechaCheckOut] = useState('');
  const [huespedes, setHuespedes] = useState(2);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/buscar?destino=${destino}&checkIn=${fechaCheckIn}&checkOut=${fechaCheckOut}&huespedes=${huespedes}`);
  };

  const popularDestinos = [
    { ciudad: 'Cancún', pais: 'México', imagen: 'https://images.unsplash.com/photo-1552074284-5e88ef1aef18?w=400&q=80', propiedades: 320 },
    { ciudad: 'Ciudad de México', pais: 'México', imagen: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=400&q=80', propiedades: 850 },
    { ciudad: 'Bogotá', pais: 'Colombia', imagen: 'https://images.unsplash.com/photo-1575518994935-5b09c7e9a5d1?w=400&q=80', propiedades: 410 },
    { ciudad: 'Madrid', pais: 'España', imagen: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400&q=80', propiedades: 1200 },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div
        className="relative h-[560px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542314831-c53cd4185af1?w=1920&q=80')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 to-blue-900/20" />
        <div className="relative z-10 text-center text-white px-4 max-w-3xl">
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg leading-tight">
            Encuentra tu próximo alojamiento perfecto
          </h1>
          <p className="text-xl font-light mb-2 drop-shadow">
            Hoteles, apartamentos, villas y más en todo el mundo
          </p>
        </div>
      </div>

      {/* Buscador flotante */}
      <div className="max-w-5xl mx-auto px-4 -mt-16 relative z-20">
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-2xl shadow-2xl p-4 border-t-4 border-yellow-400 flex flex-col md:flex-row items-stretch gap-3"
        >
          {/* Destino */}
          <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-blue-500 transition">
            <MapPin className="text-blue-400 shrink-0" size={20} />
            <div className="flex flex-col w-full">
              <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Destino</label>
              <input
                type="text"
                placeholder="¿A dónde vas?"
                className="outline-none text-gray-800 text-sm bg-transparent"
                value={destino}
                onChange={(e) => setDestino(e.target.value)}
              />
            </div>
          </div>

          {/* Check-in */}
          <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-blue-500 transition">
            <Calendar className="text-blue-400 shrink-0" size={20} />
            <div className="flex flex-col w-full">
              <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Check-in</label>
              <input
                type="date"
                className="outline-none text-gray-800 text-sm bg-transparent cursor-pointer"
                value={fechaCheckIn}
                onChange={(e) => setFechaCheckIn(e.target.value)}
              />
            </div>
          </div>

          {/* Check-out */}
          <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-blue-500 transition">
            <Calendar className="text-blue-400 shrink-0" size={20} />
            <div className="flex flex-col w-full">
              <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Check-out</label>
              <input
                type="date"
                className="outline-none text-gray-800 text-sm bg-transparent cursor-pointer"
                value={fechaCheckOut}
                onChange={(e) => setFechaCheckOut(e.target.value)}
              />
            </div>
          </div>

          {/* Huéspedes */}
          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-blue-500 transition">
            <Users className="text-blue-400 shrink-0" size={20} />
            <div className="flex flex-col">
              <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Huéspedes</label>
              <input
                type="number"
                min={1}
                max={20}
                className="outline-none text-gray-800 text-sm bg-transparent w-16 cursor-pointer"
                value={huespedes}
                onChange={(e) => setHuespedes(Number(e.target.value))}
              />
            </div>
          </div>

          {/* Botón */}
          <button
            type="submit"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold rounded-xl transition-all shadow-md flex items-center gap-2 whitespace-nowrap"
          >
            <Search size={18} />
            Buscar
          </button>
        </form>
      </div>

      {/* Destinos populares */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Destinos populares</h2>
        <p className="text-gray-500 mb-8">Los lugares más buscados por nuestros viajeros</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularDestinos.map((d) => (
            <div
              key={d.ciudad}
              onClick={() => navigate(`/buscar?destino=${d.ciudad}`)}
              className="group bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="overflow-hidden h-48">
                <img
                  src={d.imagen}
                  alt={d.ciudad}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-900">{d.ciudad}</h3>
                <p className="text-gray-500 text-sm">{d.pais}</p>
                <p className="text-blue-600 text-sm font-semibold mt-1">{d.propiedades} propiedades</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tipos de alojamiento */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Busca por tipo de alojamiento</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { icon: '🏨', label: 'Hotel' },
              { icon: '🏠', label: 'Apartamento' },
              { icon: '🏡', label: 'Villa' },
              { icon: '🛏️', label: 'Hostal' },
              { icon: '🌴', label: 'Resort' },
            ].map((tipo) => (
              <button
                key={tipo.label}
                onClick={() => navigate(`/buscar?tipo=${tipo.label}`)}
                className="bg-white rounded-2xl p-6 flex flex-col items-center gap-3 shadow-sm hover:shadow-md hover:bg-blue-50 transition-all cursor-pointer"
              >
                <span className="text-4xl">{tipo.icon}</span>
                <span className="font-semibold text-gray-700">{tipo.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
