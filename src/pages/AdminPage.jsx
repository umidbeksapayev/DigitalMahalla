import { useState } from 'react';
import { useApp } from '../store/useStore';
import { ReportCard } from '../components/reports/ReportCard';
import { ReportDetail } from '../components/reports/ReportDetail';
import { DashboardStats } from '../components/ui/DashboardStats';
import { STATUSES, CATEGORIES } from '../data/categories';
import { Search } from 'lucide-react';

export default function AdminPage() {
  const { reports } = useApp();
  const [selected, setSelected] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = reports.filter(r => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && r.category !== categoryFilter) return false;
    if (search && !r.title.toLowerCase().includes(search.toLowerCase()) && !r.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-gray-900">Admin Panel</h1>
          <p className="text-gray-500 text-sm mt-0.5">Barcha murojaatlarni boshqarish</p>
        </div>
        <div className="flex items-center gap-2 bg-purple-100 text-purple-700 px-3 py-1.5 rounded-xl text-sm font-medium">
          🏛️ Mahalla admin
        </div>
      </div>

      <DashboardStats />

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Muammo qidirish..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary-400"
        />
      </div>

      {/* Status filter */}
      <div>
        <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Status</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setStatusFilter('all')}
            className={"flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-colors " +
              (statusFilter === 'all' ? 'bg-primary-500 text-white' : 'bg-white border border-gray-200 text-gray-600')}
          >
            Barchasi ({reports.length})
          </button>
          {STATUSES.map(s => {
            const count = reports.filter(r => r.status === s.id).length;
            return (
              <button
                key={s.id}
                onClick={() => setStatusFilter(s.id)}
                className={"flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-colors " +
                  (statusFilter === s.id ? 'bg-primary-500 text-white' : 'bg-white border border-gray-200 text-gray-600')}
              >
                <span className={"w-1.5 h-1.5 rounded-full " + (statusFilter === s.id ? 'bg-white' : s.dot)}></span>
                {s.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Category filter */}
      <div>
        <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Kategoriya</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setCategoryFilter('all')}
            className={"flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors " +
              (categoryFilter === 'all' ? 'bg-gray-800 text-white' : 'bg-white border border-gray-200 text-gray-600')}
          >
            Barchasi
          </button>
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              onClick={() => setCategoryFilter(c.id)}
              className={"flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors " +
                (categoryFilter === c.id ? 'bg-gray-800 text-white' : 'bg-white border border-gray-200 text-gray-600')}
            >
              {c.icon} {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500">{filtered.length} ta murojaat</p>

      {/* Report grid */}
      <div className="grid sm:grid-cols-2 gap-3">
        {filtered.map(r => (
          <ReportCard key={r.id} report={r} onClick={setSelected} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <div className="text-4xl mb-3">🔍</div>
          <p className="font-medium">Murojaat topilmadi</p>
        </div>
      )}

      {selected && (
        <ReportDetail
          report={selected}
          onClose={() => setSelected(null)}
          isAdmin={true}
        />
      )}
    </div>
  );
}