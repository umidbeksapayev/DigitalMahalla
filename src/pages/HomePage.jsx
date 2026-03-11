import { Link } from 'react-router-dom';
import { PlusCircle, Map, FileText, TrendingUp } from 'lucide-react';
import { useApp } from '../store/useStore';
import { DashboardStats } from '../components/ui/DashboardStats';
import { ReportCard } from '../components/reports/ReportCard';
import { ReportDetail } from '../components/reports/ReportDetail';
import { useState } from 'react';

export default function HomePage() {
  const { user, reports } = useApp();
  const [selected, setSelected] = useState(null);
  const recent = reports.slice(0, 4);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl p-6 text-white">
        <h1 className="font-display font-bold text-xl mb-1">Salom, {user?.name}! 👋</h1>
        <p className="text-primary-100 text-sm mb-4">Hududingizdagi muammolarni biz bilan hal qiling</p>
        <Link
          to="/submit"
          className="inline-flex items-center gap-2 bg-white text-primary-600 font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-primary-50 transition-colors"
        >
          <PlusCircle size={16} />
          Muammo yuborish
        </Link>
      </div>

      {/* Stats */}
      <div>
        <h2 className="font-display font-semibold text-gray-800 mb-3">Statistika</h2>
        <DashboardStats />
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-3">
        <Link to="/submit" className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
          <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
            <PlusCircle size={18} className="text-primary-600" />
          </div>
          <span className="text-xs font-medium text-gray-700 text-center">Yuborish</span>
        </Link>
        <Link to="/my-reports" className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <FileText size={18} className="text-blue-600" />
          </div>
          <span className="text-xs font-medium text-gray-700 text-center">Murojaatlar</span>
        </Link>
        <Link to="/map" className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
            <Map size={18} className="text-green-600" />
          </div>
          <span className="text-xs font-medium text-gray-700 text-center">Xarita</span>
        </Link>
      </div>

      {/* Recent reports */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-gray-800">So'nggi murojaatlar</h2>
          <Link to="/map" className="text-xs text-primary-500 font-medium">Barchasini ko'rish →</Link>
        </div>
        <div className="space-y-3">
          {recent.map(r => (
            <ReportCard key={r.id} report={r} onClick={setSelected} />
          ))}
        </div>
      </div>

      {selected && (
        <ReportDetail report={selected} onClose={() => setSelected(null)} isAdmin={false} />
      )}
    </div>
  );
}