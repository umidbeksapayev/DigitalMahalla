export const CATEGORIES = [
  { id: 'road', label: "Yo'l muammosi", icon: '🛣️', color: 'bg-orange-100 text-orange-700 border-orange-200' },
  { id: 'garbage', label: 'Chiqindi', icon: '🗑️', color: 'bg-red-100 text-red-700 border-red-200' },
  { id: 'lighting', label: "Ko'cha chiroqlari", icon: '💡', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  { id: 'water', label: 'Suv sizishi', icon: '💧', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { id: 'sewage', label: 'Kanalizatsiya', icon: '🚰', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  { id: 'illegal_construction', label: 'Noqonuniy qurilish', icon: '🏗️', color: 'bg-gray-100 text-gray-700 border-gray-200' },
  { id: 'ecology', label: 'Ekologiya', icon: '🌿', color: 'bg-green-100 text-green-700 border-green-200' },
  { id: 'safety', label: 'Xavfsizlik', icon: '🛡️', color: 'bg-red-100 text-red-800 border-red-200' },
  { id: 'improvement', label: 'Obodonlashtirish', icon: '🌳', color: 'bg-teal-100 text-teal-700 border-teal-200' },
];

export const URGENCY_LEVELS = [
  { id: 'low', label: 'Past', color: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
  { id: 'medium', label: "O'rta", color: 'bg-yellow-100 text-yellow-700', dot: 'bg-yellow-500' },
  { id: 'high', label: 'Yuqori', color: 'bg-orange-100 text-orange-700', dot: 'bg-orange-500' },
  { id: 'critical', label: 'Shoshilinch', color: 'bg-red-100 text-red-700', dot: 'bg-red-500' },
];

export const STATUSES = [
  { id: 'submitted', label: 'Yuborildi', color: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400' },
  { id: 'reviewing', label: "Ko'rib chiqilmoqda", color: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500' },
  { id: 'in_progress', label: 'Bajarilmoqda', color: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
  { id: 'resolved', label: 'Hal qilindi', color: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
  { id: 'rejected', label: 'Rad etildi', color: 'bg-red-100 text-red-700', dot: 'bg-red-500' },
];
