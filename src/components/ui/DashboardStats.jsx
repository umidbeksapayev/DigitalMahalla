import { useApp } from '../../store/useStore';
import { STATUSES } from '../../data/categories';

export function DashboardStats() {
  const { reports } = useApp();
  const total = reports.length;
  const resolved = reports.filter(r => r.status === 'resolved').length;
  const active = reports.filter(r => ['submitted','reviewing','in_progress'].includes(r.status)).length;
  const critical = reports.filter(r => r.urgency === 'critical' && r.status !== 'resolved').length;

  const stats = [
    { label: "Jami murojaatlar", value: total, bg: 'bg-primary-500', icon: '📋' },
    { label: "Faol", value: active, bg: 'bg-blue-500', icon: '⏳' },
    { label: "Hal qilindi", value: resolved, bg: 'bg-green-500', icon: '✅' },
    { label: "Shoshilinch", value: critical, bg: 'bg-red-500', icon: '🚨' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map(s => (
        <div key={s.label} className={"rounded-2xl p-4 text-white " + s.bg}>
          <div className="text-2xl mb-1">{s.icon}</div>
          <div className="text-3xl font-display font-bold">{s.value}</div>
          <div className="text-sm opacity-80 mt-0.5">{s.label}</div>
        </div>
      ))}
    </div>
  );
}