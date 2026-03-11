import { useState } from 'react';
import { useApp } from '../store/useStore';
import { ReportsMap } from '../components/map/MapComponent';
import { STATUSES, CATEGORIES } from '../data/categories';
import { ReportDetail } from '../components/reports/ReportDetail';

export default function MapPage() {
  const { reports } = useApp();
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = statusFilter === 'all' ? reports : reports.filter(r => r.status === statusFilter);
  const withCoords = filtered.filter(r => r.location && r.location.lat);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-5">
      <div>
        <h1 className="font-display font-bold text-2xl text-gray-900">Muammolar xaritasi</h1>
        <p className="text-gray-500 text-sm mt-1">{withCoords.length} ta muammo xaritada ko'rsatilmoqda</p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 text-xs">
        {STATUSES.map(s => (
          <div key={s.id} className="flex items-center gap-1.5">
            <div className={"w-3 h-3 rounded-full " + s.dot}></div>
            <span className="text-gray-600">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setStatusFilter('all')}
          className={"flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-colors " +
            (statusFilter === 'all' ? 'bg-primary-500 text-white' : 'bg-white border border-gray-200 text-gray-600')}
        >
          Barchasi ({reports.filter(r => r.location?.lat).length})
        </button>
        {STATUSES.map(s => {
          const count = reports.filter(r => r.status === s.id && r.location?.lat).length;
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

      {/* Map */}
      <div style={{ height: '60vh' }}>
        <ReportsMap reports={withCoords} />
      </div>

      {/* List below map */}
      <div>
        <h2 className="font-display font-semibold text-gray-800 mb-3">Ro'yxat</h2>
        <div className="space-y-2">
          {filtered.slice(0, 10).map(r => (
            <div
              key={r.id}
              onClick={() => setSelected(r)}
              className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 cursor-pointer hover:shadow-sm transition-all"
            >
              <span className="text-xl">{CATEGORIES.find(c => c.id === r.category)?.icon || '📍'}</span>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">{r.title}</p>
                <p className="text-xs text-gray-400 truncate">{r.location?.name}</p>
              </div>
              <div className={"w-2.5 h-2.5 rounded-full flex-shrink-0 " + (STATUSES.find(s => s.id === r.status)?.dot || 'bg-gray-300')}></div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <ReportDetail report={selected} onClose={() => setSelected(null)} isAdmin={false} />
      )}
    </div>
  );
}