import React, { useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { CreditCard, ChevronLeft, Check, Shield, Calendar, BedDouble } from 'lucide-react';

const MOCK_HABITACIONES: Record<string, any> = {
  '1': { nombre: 'Habitación Estándar Vista Mar', precio: 180 },
  '2': { nombre: 'Suite Junior con Balcón', precio: 280 },
  '3': { nombre: 'Suite Familiar', precio: 420 },
};

const Checkout = () => {
  const { propiedadId } = useParams<{ propiedadId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const habitacionId = searchParams.get('habitacion') || '1';
  const habitacion = MOCK_HABITACIONES[habitacionId] || MOCK_HABITACIONES['1'];

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    nombre: '', email: '', telefono: '',
    checkIn: '', checkOut: '',
    tipoPago: 'Tarjeta', numeroTarjeta: '', titular: '', expiracion: '', cvv: '',
  });

  const noches = form.checkIn && form.checkOut
    ? Math.max(1, Math.ceil((new Date(form.checkOut).getTime() - new Date(form.checkIn).getTime()) / 86400000))
    : 1;
  const subtotal = habitacion.precio * noches;
  const impuesto = subtotal * 0.12;
  const total = subtotal + impuesto;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleConfirmar = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3);
    }, 1500);
  };

  if (step === 3) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-green-500" />
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 mb-2">¡Reserva confirmada!</h1>
          <p className="text-gray-500 mb-6">Te hemos enviado un correo con todos los detalles de tu estadía.</p>
          <div className="bg-gray-50 rounded-2xl p-4 text-left space-y-2 mb-6 text-sm">
            <p><span className="text-gray-400">Código:</span> <strong className="text-blue-700">#RES-{Math.random().toString(36).substring(2,8).toUpperCase()}</strong></p>
            <p><span className="text-gray-400">Habitación:</span> <strong>{habitacion.nombre}</strong></p>
            <p><span className="text-gray-400">Total pagado:</span> <strong>${total.toFixed(2)} USD</strong></p>
          </div>
          <button onClick={() => navigate('/')} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition">
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-blue-600 hover:underline mb-6 text-sm">
        <ChevronLeft size={18} /> Volver
      </button>

      <h1 className="text-2xl font-extrabold text-gray-900 mb-6">Completa tu reserva</h1>

      {/* Steps */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2].map((s) => (
          <React.Fragment key={s}>
            <div className={`flex items-center gap-2 text-sm font-semibold ${step >= s ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>{s}</div>
              {s === 1 ? 'Tus datos' : 'Pago'}
            </div>
            {s < 2 && <div className="flex-1 h-0.5 bg-gray-200" />}
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {step === 1 && (
            <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
              <h2 className="font-bold text-gray-800 text-lg mb-2">Información del huésped</h2>
              {[
                { name: 'nombre', label: 'Nombre completo', type: 'text', placeholder: 'Andres García' },
                { name: 'email', label: 'Correo electrónico', type: 'email', placeholder: 'andres@correo.com' },
                { name: 'telefono', label: 'Teléfono', type: 'tel', placeholder: '+52 55 1234 5678' },
              ].map((f) => (
                <div key={f.name}>
                  <label className="text-xs text-gray-500 uppercase font-semibold mb-1 block">{f.label}</label>
                  <input
                    type={f.type}
                    name={f.name}
                    placeholder={f.placeholder}
                    value={(form as any)[f.name]}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500 uppercase font-semibold mb-1 block">Check-in</label>
                  <input type="date" name="checkIn" value={form.checkIn} onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition" />
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase font-semibold mb-1 block">Check-out</label>
                  <input type="date" name="checkOut" value={form.checkOut} onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition" />
                </div>
              </div>
              <button onClick={() => setStep(2)} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition mt-2">
                Continuar al pago →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
              <h2 className="font-bold text-gray-800 text-lg mb-2">Método de pago</h2>
              <div className="flex gap-3 mb-2">
                {['Tarjeta', 'PayPal', 'Transferencia'].map((t) => (
                  <label key={t} className={`flex-1 border-2 rounded-xl px-4 py-3 text-center text-sm font-semibold cursor-pointer transition ${form.tipoPago === t ? 'border-blue-600 text-blue-700 bg-blue-50' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                    <input type="radio" name="tipoPago" value={t} checked={form.tipoPago === t} onChange={handleChange} className="hidden" />
                    {t === 'Tarjeta' ? '💳 ' : t === 'PayPal' ? '🅿️ ' : '🏦 '}{t}
                  </label>
                ))}
              </div>
              {form.tipoPago === 'Tarjeta' && (
                <>
                  <div>
                    <label className="text-xs text-gray-500 uppercase font-semibold mb-1 block">Número de tarjeta</label>
                    <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-blue-500 transition">
                      <CreditCard size={18} className="text-gray-400" />
                      <input type="text" name="numeroTarjeta" placeholder="4242 4242 4242 4242" maxLength={19} value={form.numeroTarjeta} onChange={handleChange} className="flex-1 outline-none text-sm text-gray-800" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase font-semibold mb-1 block">Titular</label>
                    <input type="text" name="titular" placeholder="Como aparece en la tarjeta" value={form.titular} onChange={handleChange} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-500 uppercase font-semibold mb-1 block">Expiración</label>
                      <input type="text" name="expiracion" placeholder="MM/AA" maxLength={5} value={form.expiracion} onChange={handleChange} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 uppercase font-semibold mb-1 block">CVV</label>
                      <input type="password" name="cvv" placeholder="•••" maxLength={4} value={form.cvv} onChange={handleChange} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition" />
                    </div>
                  </div>
                </>
              )}
              <div className="flex items-center gap-2 text-xs text-gray-400 bg-gray-50 rounded-xl p-3">
                <Shield size={16} className="text-green-500 shrink-0" />
                Tu pago está protegido con cifrado SSL de 256 bits.
              </div>
              <div className="flex gap-3 mt-2">
                <button onClick={() => setStep(1)} className="flex-1 border border-gray-300 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-50 transition">
                  ← Volver
                </button>
                <button onClick={handleConfirmar} disabled={loading} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition disabled:opacity-70">
                  {loading ? 'Procesando...' : `Pagar $${total.toFixed(2)}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Resumen */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-2xl shadow-md p-6 sticky top-4 border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Resumen de reserva</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2 text-gray-600">
                <BedDouble size={16} className="text-blue-500 shrink-0 mt-0.5" />
                <span>{habitacion.nombre}</span>
              </div>
              <div className="flex items-start gap-2 text-gray-600">
                <Calendar size={16} className="text-blue-500 shrink-0 mt-0.5" />
                <span>{noches} noche{noches > 1 ? 's' : ''}</span>
              </div>
              <div className="border-t pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>${habitacion.precio} × {noches} noche{noches > 1 ? 's' : ''}</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Impuestos (12%)</span>
                  <span>${impuesto.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-extrabold text-gray-900 border-t pt-2 text-base">
                  <span>Total</span>
                  <span className="text-blue-700">${total.toFixed(2)} USD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
