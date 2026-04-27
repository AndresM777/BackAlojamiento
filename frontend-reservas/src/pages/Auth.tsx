import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, Plane } from 'lucide-react';

type Mode = 'login' | 'register';

const Auth = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ nombre: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    // Por ahora simulamos el login/registro
    setTimeout(() => {
      setLoading(false);
      // Cuando conectemos al backend real, aquí irá la llamada a axios
      navigate('/');
    }, 1000);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-white mb-2">
            <Plane className="h-8 w-8 text-blue-300" />
            <span className="text-2xl font-bold">AlojamientosGlobal</span>
          </div>
          <p className="text-blue-200 text-sm">Tu próxima aventura comienza aquí</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Tabs */}
          <div className="flex">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-4 text-sm font-bold transition-all ${mode === 'login' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              Iniciar sesión
            </button>
            <button
              onClick={() => setMode('register')}
              className={`flex-1 py-4 text-sm font-bold transition-all ${mode === 'register' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              Crear cuenta
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="text-xs text-gray-500 uppercase font-semibold mb-1 block">Nombre completo</label>
                <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-blue-500 transition">
                  <User size={18} className="text-gray-400" />
                  <input
                    type="text"
                    name="nombre"
                    placeholder="Tu nombre completo"
                    value={form.nombre}
                    onChange={handleChange}
                    required
                    className="flex-1 outline-none text-sm text-gray-800"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-xs text-gray-500 uppercase font-semibold mb-1 block">Correo electrónico</label>
              <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-blue-500 transition">
                <Mail size={18} className="text-gray-400" />
                <input
                  type="email"
                  name="email"
                  placeholder="tu@correo.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="flex-1 outline-none text-sm text-gray-800"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-500 uppercase font-semibold mb-1 block">Contraseña</label>
              <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-blue-500 transition">
                <Lock size={18} className="text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder={mode === 'register' ? 'Mínimo 8 caracteres' : '••••••••'}
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="flex-1 outline-none text-sm text-gray-800"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
                {error}
              </div>
            )}

            {mode === 'login' && (
              <div className="text-right">
                <button type="button" className="text-xs text-blue-600 hover:underline">¿Olvidaste tu contraseña?</button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold py-3 rounded-xl transition-all shadow-md disabled:opacity-70"
            >
              {loading ? 'Cargando...' : mode === 'login' ? 'Entrar' : 'Crear mi cuenta'}
            </button>

            {mode === 'register' && (
              <p className="text-xs text-center text-gray-400">
                Al registrarte aceptas nuestros <span className="text-blue-600 cursor-pointer hover:underline">Términos y condiciones</span>.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Auth;
