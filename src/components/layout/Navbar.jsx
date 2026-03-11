import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Map, Home, PlusCircle, FileText, Settings, Menu, X } from 'lucide-react';
import { useApp } from '../../store/useStore';
import { useState } from 'react';

export function Navbar() {
  const { user, logout } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const citizenLinks = [
    { to: '/', icon: Home, label: 'Asosiy' },
    { to: '/submit', icon: PlusCircle, label: 'Muammo yuborish' },
    { to: '/my-reports', icon: FileText, label: 'Mening murojaatlarim' },
    { to: '/map', icon: Map, label: 'Xarita' },
  ];

  const adminLinks = [
    { to: '/admin', icon: Settings, label: 'Admin panel' },
    { to: '/map', icon: Map, label: 'Xarita' },
  ];

  const links = user?.role === 'admin' ? adminLinks : citizenLinks;

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-500 rounded-xl flex items-center justify-center text-white text-sm font-display font-bold">M</div>
            <span className="font-display font-semibold text-gray-900">Mahalla</span>
          </Link>

          {/* Desktop nav */}
          {user && (
            <div className="hidden md:flex items-center gap-1">
              {links.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={"flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors " +
                    (location.pathname === link.to
                      ? "bg-primary-50 text-primary-700"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900")}
                >
                  <link.icon size={16} />
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            {user && (
              <>
                <div className="hidden md:flex items-center gap-2 mr-2">
                  <div className="w-7 h-7 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 text-xs font-semibold">
                    {user.name[0].toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-gray-700">{user.name}</span>
                  <span className={"text-xs px-2 py-0.5 rounded-full font-medium " + (user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700')}>
                    {user.role === 'admin' ? 'Admin' : 'Fuqaro'}
                  </span>
                </div>
                <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                  <LogOut size={18} />
                </button>
                <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-gray-500 hover:bg-gray-50 rounded-xl">
                  {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && user && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1">
          <div className="flex items-center gap-2 px-3 py-2 mb-2">
            <div className="w-7 h-7 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 text-xs font-semibold">
              {user.name[0].toUpperCase()}
            </div>
            <span className="text-sm font-medium text-gray-700">{user.name}</span>
            <span className={"text-xs px-2 py-0.5 rounded-full font-medium " + (user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700')}>
              {user.role === 'admin' ? 'Admin' : 'Fuqaro'}
            </span>
          </div>
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={"flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors " +
                (location.pathname === link.to
                  ? "bg-primary-50 text-primary-700"
                  : "text-gray-600 hover:bg-gray-50")}
            >
              <link.icon size={18} />
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}