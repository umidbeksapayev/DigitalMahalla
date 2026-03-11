import { useState } from 'react';
import { useApp } from '../store/useStore';
import { ReportCard } from '../components/reports/ReportCard';
import { ReportDetail } from '../components/reports/ReportDetail';
import { STATUSES } from '../data/categories';
import { FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MyReportsPage() {
  const { myReports } = useApp();
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? myReports : myReports.filter(r => r.status === filter);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-gray-900">Mening murojaatlarim</h1>
        <p className="text-gray-500 text-sm mt-1">{myReports.length} ta murojaat topildi</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        <button
          onClick={() => setFilter('all')}
          className={"flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-colors " +
            (filter === 'all' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 border border-gray-200')}
        >
          Barchasi ({myReports.length})
        </button>
        {STATUSES.map(s => {
          const count = myReports.filter(r => r.status === s.id).length;
          if (count === 0) return null;
          return (
            <button
              key={s.id}
              onClick={() => setFilter(s.id)}
              className={"flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-colors " +
                (filter === s.id ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 border border-gray-200')}
            >
              <span className={"w-1.5 h-1.5 rounded-full " + (filter === s.id ? 'bg-white' : s.dot)}></span>
              {s.label} ({count})
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
            <FileText size={24} className="text-gray-400" />
          </div>
          <h3 className="font-semibold text-gray-700 mb-1">Murojaat topilmadi</h3>
          <p className="text-sm text-gray-400 mb-4">Siz hali muammo yubormadingiz</p>
          <Link to="/submit" className="bg-primary-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-primary-600 transition-colors">
            Muammo yuborish
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(r => (
            <ReportCard key={r.id} report={r} onClick={setSelected} />
          ))}
        </div>
      )}

      {selected && (
        <ReportDetail report={selected} onClose={() => setSelected(null)} isAdmin={false} />
      )}
    </div>
  );
}