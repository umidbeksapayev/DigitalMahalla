import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store/useStore';

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [role, setRole] = useState('citizen');

  const handleLogin = () => {
    if (!name.trim()) return;
    login(name.trim(), role);
    navigate(role === 'admin' ? '/admin' : '/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center text-white text-2xl font-display font-bold mx-auto mb-4 shadow-lg shadow-primary-200">M</div>
          <h1 className="text-2xl font-display font-bold text-gray-900">Mahalla</h1>
          <p className="text-gray-500 text-sm mt-1">Muammolar boshqaruv platformasi</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-gray-100/80 border border-gray-50 p-7 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Ismingiz</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              placeholder="To'liq ismingiz"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Foydalanuvchi turi</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setRole('citizen')}
                className={"p-4 rounded-xl border-2 text-center transition-all " +
                  (role === 'citizen'
                    ? "border-primary-500 bg-primary-50"
                    : "border-gray-100 hover:border-gray-200")}
              >
                <div className="text-2xl mb-1">👤</div>
                <div className={"text-sm font-semibold " + (role === 'citizen' ? 'text-primary-700' : 'text-gray-600')}>Fuqaro</div>
              </button>
              <button
                onClick={() => setRole('admin')}
                className={"p-4 rounded-xl border-2 text-center transition-all " +
                  (role === 'admin'
                    ? "border-purple-500 bg-purple-50"
                    : "border-gray-100 hover:border-gray-200")}
              >
                <div className="text-2xl mb-1">🏛️</div>
                <div className={"text-sm font-semibold " + (role === 'admin' ? 'text-purple-700' : 'text-gray-600')}>Mahalla</div>
              </button>
            </div>
          </div>

          <button
            onClick={handleLogin}
            disabled={!name.trim()}
            className="w-full bg-primary-500 hover:bg-primary-600 disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold py-3.5 rounded-xl transition-colors text-sm"
          >
            Kirish
          </button>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Toshkent shahar Mahalla tizimi · 2024
        </p>
      </div>
    </div>
  );
}