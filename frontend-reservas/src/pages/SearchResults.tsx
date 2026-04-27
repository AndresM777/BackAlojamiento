import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Wifi, Car, Waves, Search, SlidersHorizontal } from 'lucide-react';

// Datos mock mientras el backend está listo
const MOCK_PROPIEDADES = [
  { id: 1, nombre: 'Hotel Playa Azul', ciudad: 'Cancún', pais: 'México', tipo: 'Hotel', estrellas: 5, calificacion: 4.8, resenas: 312, precioPorNoche: 180, imagen: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&q=80', servicios: ['Wifi', 'Piscina', 'Parking'] },
  { id: 2, nombre: 'Apartamento Centro Histórico', ciudad: 'Ciudad de México', pais: 'México', tipo: 'Apartamento', estrellas: 4, calificacion: 4.5, resenas: 87, precioPorNoche: 75, imagen: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&q=80', servicios: ['Wifi', 'Cocina'] },
  { id: 3, nombre: 'Villa Montaña Verde', ciudad: 'Medellín', pais: 'Colombia', tipo: 'Villa', estrellas: 5, calificacion: 4.9, resenas: 54, precioPorNoche: 320, imagen: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80', servicios: ['Wifi', 'Piscina', 'Parking'] },
  { id: 4, nombre: 'Hostal La Candelaria', ciudad: 'Bogotá', pais: 'Colombia', tipo: 'Hostal', estrellas: 3, calificacion: 4.2, resenas: 203, precioPorNoche: 28, imagen: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80', servicios: ['Wifi'] },
  { id: 5, nombre: 'Hotel Gran Vía Madrid', ciudad: 'Madrid', pais: 'España', tipo: 'Hotel', estrellas: 4, calificacion: 4.6, resenas: 890, precioPorNoche: 140, imagen: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&q=80', servicios: ['Wifi', 'Parking'] },
  { id: 6, nombre: 'Resort Riviera Maya', ciudad: 'Cancún', pais: 'México', tipo: 'Resort', estrellas: 5, calificacion: 4.7, resenas: 1450, precioPorNoche: 450, imagen: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80', servicios: ['Wifi', 'Piscina', 'Parking'] },
];

const iconServicio = (s: string) => {
  if (s === 'Wifi') return <Wifi size={14} />;
  if (s === 'Piscina') return <Waves size={14} />;
  if (s === 'Parking') return <Car size={14} />;
  return null;
};

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const destino = searchParams.get('destino') || '';

  const [precioMax, setPrecioMax] = useState(500);
  const [tipoFiltro, setTipoFiltro] = useState('Todos');
  const [calificacionMin, setCalificacionMin] = useState(0);
  const [showFiltros, setShowFiltros] = useState(false);

  const tipos = ['Todos', 'Hotel', 'Apartamento', 'Villa', 'Hostal', 'Resort'];

  const filtradas = MOCK_PROPIEDADES.filter((p) => {
    const matchDestino = destino ? p.ciudad.toLowerCase().includes(destino.toLowerCase()) || p.pais.toLowerCase().includes(destino.toLowerCase()) : true;
    const matchPrecio = p.precioPorNoche <= precioMax;
    const matchTipo = tipoFiltro === 'Todos' || p.tipo === tipoFiltro;
    const matchCalif = p.calificacion >= calificacionMin;
    return matchDestino && matchPrecio && matchTipo && matchCalif;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {destino ? `Resultados para "${destino}"` : 'Todos los alojamientos'}
          </h1>
          <p className="text-gray-500">{filtradas.length} propiedades encontradas</p>
        </div>
        <button
          onClick={() => setShowFiltros(!showFiltros)}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition md:hidden"
        >
          <SlidersHorizontal size={18} /> Filtros
        </button>
      </div>

      <div className="flex gap-6">
        {/* Panel de filtros */}
        <aside className={`w-64 shrink-0 ${showFiltros ? 'block' : 'hidden'} md:block`}>
          <div className="bg-white rounded-2xl shadow-md p-6 sticky top-4">
            <h2 className="font-bold text-gray-800 mb-4 text-lg">Filtros</h2>

            {/* Tipo */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">Tipo</p>
              <div className="flex flex-col gap-2">
                {tipos.map((t) => (
                  <label key={t} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="tipo"
                      value={t}
                      checked={tipoFiltro === t}
                      onChange={() => setTipoFiltro(t)}
                      className="accent-blue-600"
                    />
                    <span className="text-sm text-gray-700">{t}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Precio */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                Precio máx: <span className="text-blue-600 font-bold">${precioMax}/noche</span>
              </p>
              <input
                type="range"
                min={20}
                max={1000}
                value={precioMax}
                onChange={(e) => setPrecioMax(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>

            {/* Calificación */}
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">Calificación mín.</p>
              <div className="flex gap-2">
                {[0, 3, 4, 4.5].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCalificacionMin(c)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium border transition ${calificacionMin === c ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'}`}
                  >
                    {c === 0 ? 'Todos' : `${c}+`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Grid de resultados */}
        <div className="flex-1">
          {filtradas.length === 0 ? (
            <div className="text-center py-20">
              <Search size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg">No encontramos propiedades con esos filtros.</p>
              <button onClick={() => navigate('/')} className="mt-4 text-blue-600 underline">Volver al inicio</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtradas.map((p) => (
                <div
                  key={p.id}
                  onClick={() => navigate(`/propiedad/${p.id}`)}
                  className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="relative overflow-hidden h-48">
                    <img src={p.imagen} alt={p.nombre} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 bg-white text-blue-700 text-xs font-bold px-2 py-1 rounded-full shadow">{p.tipo}</span>
                    <span className="absolute top-3 right-3 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow">
                      {'⭐'.repeat(p.estrellas)}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 text-base mb-1 truncate">{p.nombre}</h3>
                    <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                      <MapPin size={14} />
                      <span>{p.ciudad}, {p.pais}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <Star size={14} className="text-yellow-400 fill-yellow-400" />
                      <span className="font-bold text-gray-800">{p.calificacion}</span>
                      <span className="text-gray-400 text-xs">({p.resenas} reseñas)</span>
                    </div>
                    <div className="flex gap-2 mb-3">
                      {p.servicios.map((s) => (
                        <span key={s} className="flex items-center gap-1 bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                          {iconServicio(s)} {s}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-end justify-between border-t pt-3">
                      <div>
                        <span className="text-2xl font-extrabold text-blue-700">${p.precioPorNoche}</span>
                        <span className="text-gray-400 text-sm"> /noche</span>
                      </div>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition">
                        Ver detalles
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
