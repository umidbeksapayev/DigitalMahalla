import React from 'react';
import { CheckCircle, Clock, AlertCircle, XCircle, FileText, Loader } from 'lucide-react';

const StatCard = ({ label, value, icon: Icon, color, bg }) => (
  <div className={`card p-4 flex items-center gap-4 animate-slide-up`}>
    <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center flex-shrink-0`}>
      <Icon className={`w-6 h-6 ${color}`} />
    </div>
    <div>
      <p className="text-2xl font-display font-bold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500 font-medium">{label}</p>
    </div>
  </div>
);

const DashboardStats = ({ stats }) => {
  const items = [
    { label: "Jami murojaatlar", value: stats.total, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: "Yuborildi", value: stats.submitted, icon: AlertCircle, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: "Ko'rib chiqilmoqda", value: stats.reviewing, icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: "Bajarilmoqda", value: stats.in_progress, icon: Loader, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: "Hal qilindi", value: stats.resolved, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: "Rad etildi", value: stats.rejected, icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {items.map((item) => (
        <StatCard key={item.label} {...item} />
      ))}
    </div>
  );
};

export default DashboardStats;
