import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Wifi, Car, Waves, ChevronLeft, ChevronRight, Check, Users, BedDouble, Bath } from 'lucide-react';

const MOCK_PROPIEDADES: Record<string, any> = {
  '1': {
    id: 1, nombre: 'Hotel Playa Azul', ciudad: 'Cancún', pais: 'México', tipo: 'Hotel', estrellas: 5,
    calificacion: 4.8, resenas: 312, descripcion: 'Un hotel de lujo frente al mar Caribe, con vistas espectaculares y servicio premium. Disfruta de nuestra piscina infinita, spa y restaurantes de autor. Perfecto para parejas y familias.',
    fotos: [
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80',
      'https://images.unsplash.com/photo-1615460549969-36fa19521a4f?w=800&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80',
    ],
    servicios: ['Wifi Gratis', 'Piscina', 'Estacionamiento', 'Spa', 'Restaurante', 'Recepción 24h'],
    politicas: { checkIn: '15:00', checkOut: '12:00', cancelacion: 'Cancelación gratuita hasta 48h antes', edadMinima: 18 },
    habitaciones: [
      { id: 1, nombre: 'Habitación Estándar Vista Mar', capacidad: 2, banos: 1, camas: 1, precio: 180 },
      { id: 2, nombre: 'Suite Junior con Balcón', capacidad: 2, banos: 1, camas: 1, precio: 280 },
      { id: 3, nombre: 'Suite Familiar', capacidad: 4, banos: 2, camas: 2, precio: 420 },
    ],
  },
  '3': {
    id: 3, nombre: 'Villa Montaña Verde', ciudad: 'Medellín', pais: 'Colombia', tipo: 'Villa', estrellas: 5,
    calificacion: 4.9, resenas: 54, descripcion: 'Villa exclusiva en las montañas de Medellín con vistas panorámicas. Ambiente íntimo y tranquilo ideal para escapadas románticas o retiros de trabajo.',
    fotos: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80',
    ],
    servicios: ['Wifi Gratis', 'Piscina Privada', 'Estacionamiento', 'Cocina Equipada'],
    politicas: { checkIn: '14:00', checkOut: '11:00', cancelacion: 'Cancelación gratuita hasta 72h antes', edadMinima: 21 },
    habitaciones: [
      { id: 1, nombre: 'Suite Principal', capacidad: 2, banos: 2, camas: 1, precio: 320 },
      { id: 2, nombre: 'Habitación Secundaria', capacidad: 2, banos: 1, camas: 1, precio: 200 },
    ],
  },
};

const iconServicio = (s: string) => {
  if (s.includes('Wifi')) return <Wifi size={16} className="text-blue-500" />;
  if (s.includes('Piscina')) return <Waves size={16} className="text-blue-500" />;
  if (s.includes('Estacionamiento') || s.includes('Parking')) return <Car size={16} className="text-blue-500" />;
  return <Check size={16} className="text-green-500" />;
};

const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [fotoActual, setFotoActual] = useState(0);
  const [habitacionSeleccionada, setHabitacionSeleccionada] = useState<number | null>(null);

  const propiedad = MOCK_PROPIEDADES[id || '1'] || MOCK_PROPIEDADES['1'];
  const fotos = propiedad.fotos;

  const prevFoto = () => setFotoActual((prev) => (prev === 0 ? fotos.length - 1 : prev - 1));
  const nextFoto = () => setFotoActual((prev) => (prev === fotos.length - 1 ? 0 : prev + 1));

  const habitacion = propiedad.habitaciones.find((h: any) => h.id === habitacionSeleccionada);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Encabezado */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-blue-600 hover:underline mb-4 text-sm">
        <ChevronLeft size={18} /> Volver a resultados
      </button>

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">{propiedad.nombre}</h1>
          <div className="flex items-center gap-3 mt-1">
            <span className="flex items-center gap-1 text-yellow-500 font-semibold">
              <Star size={16} className="fill-yellow-400" /> {propiedad.calificacion}
            </span>
            <span className="text-gray-400 text-sm">({propiedad.resenas} reseñas)</span>
            <span className="flex items-center gap-1 text-gray-500 text-sm">
              <MapPin size={14} /> {propiedad.ciudad}, {propiedad.pais}
            </span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">Desde</p>
          <p className="text-3xl font-extrabold text-blue-700">${propiedad.habitaciones[0].precio}<span className="text-base font-normal text-gray-400">/noche</span></p>
        </div>
      </div>

      {/* Galería de fotos */}
      <div className="relative h-80 md:h-[420px] rounded-2xl overflow-hidden mb-8 shadow-lg">
        <img src={fotos[fotoActual]} alt="Foto" className="w-full h-full object-cover" />
        {fotos.length > 1 && (
          <>
            <button onClick={prevFoto} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow transition">
              <ChevronLeft size={22} />
            </button>
            <button onClick={nextFoto} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow transition">
              <ChevronRight size={22} />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {fotos.map((_: any, i: number) => (
                <button key={i} onClick={() => setFotoActual(i)} className={`w-2.5 h-2.5 rounded-full transition ${i === fotoActual ? 'bg-white' : 'bg-white/50'}`} />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Detalle izquierda */}
        <div className="md:col-span-2 space-y-8">
          {/* Descripción */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Sobre este alojamiento</h2>
            <p className="text-gray-600 leading-relaxed">{propiedad.descripcion}</p>
          </div>

          {/* Servicios */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-3">Servicios incluidos</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {propiedad.servicios.map((s: string) => (
                <div key={s} className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-700">
                  {iconServicio(s)} {s}
                </div>
              ))}
            </div>
          </div>

          {/* Políticas */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-3">Políticas</h2>
            <div className="bg-gray-50 rounded-2xl p-4 grid grid-cols-2 gap-3 text-sm">
              <div><p className="text-gray-400 text-xs uppercase">Check-in</p><p className="font-semibold">{propiedad.politicas.checkIn}</p></div>
              <div><p className="text-gray-400 text-xs uppercase">Check-out</p><p className="font-semibold">{propiedad.politicas.checkOut}</p></div>
              <div className="col-span-2"><p className="text-gray-400 text-xs uppercase">Cancelación</p><p className="font-semibold text-green-600">{propiedad.politicas.cancelacion}</p></div>
            </div>
          </div>

          {/* Habitaciones */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-3">Elige tu habitación</h2>
            <div className="space-y-3">
              {propiedad.habitaciones.map((h: any) => (
                <div
                  key={h.id}
                  onClick={() => setHabitacionSeleccionada(h.id)}
                  className={`border-2 rounded-2xl p-4 cursor-pointer transition-all ${habitacionSeleccionada === h.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300 bg-white'}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-gray-900">{h.nombre}</h3>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                        <span className="flex items-center gap-1"><Users size={14} /> {h.capacidad} huéspedes</span>
                        <span className="flex items-center gap-1"><BedDouble size={14} /> {h.camas} cama(s)</span>
                        <span className="flex items-center gap-1"><Bath size={14} /> {h.banos} baño(s)</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-extrabold text-blue-700">${h.precio}</p>
                      <p className="text-xs text-gray-400">por noche</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel de reserva */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-4 border border-gray-100">
            <h3 className="font-bold text-lg text-gray-800 mb-4">Reserva tu estadía</h3>
            {habitacion ? (
              <div className="bg-blue-50 rounded-xl p-3 mb-4 text-sm text-blue-800 font-medium">
                ✅ Seleccionaste: <strong>{habitacion.nombre}</strong> — ${habitacion.precio}/noche
              </div>
            ) : (
              <p className="text-gray-400 text-sm mb-4">← Selecciona una habitación para continuar</p>
            )}
            <div className="space-y-3 mb-4">
              <div>
                <label className="text-xs text-gray-500 uppercase font-semibold">Check-in</label>
                <input type="date" className="w-full border border-gray-200 rounded-xl px-3 py-2 mt-1 text-sm focus:outline-none focus:border-blue-400" />
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase font-semibold">Check-out</label>
                <input type="date" className="w-full border border-gray-200 rounded-xl px-3 py-2 mt-1 text-sm focus:outline-none focus:border-blue-400" />
              </div>
            </div>
            <button
              disabled={!habitacionSeleccionada}
              onClick={() => navigate(`/reservar/${propiedad.id}?habitacion=${habitacionSeleccionada}`)}
              className={`w-full py-3 rounded-xl font-bold text-white transition-all ${habitacionSeleccionada ? 'bg-blue-600 hover:bg-blue-700 active:scale-95 shadow-md' : 'bg-gray-300 cursor-not-allowed'}`}
            >
              Reservar ahora
            </button>
            <p className="text-xs text-center text-gray-400 mt-3">Sin cobros adicionales. Cancela gratis.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
