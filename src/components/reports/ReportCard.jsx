import { MapPin, Clock, User, ChevronRight } from 'lucide-react';
import { StatusBadge, UrgencyBadge } from '../ui/StatusBadge';
import { CategoryBadge } from '../ui/CategoryBadge';
import { formatDistanceToNow } from 'date-fns';

export function ReportCard({ report, onClick, showActions, onStatusChange }) {
  const timeAgo = (date) => {
    try {
      return formatDistanceToNow(new Date(date), { addSuffix: true });
    } catch {
      return date;
    }
  };

  return (
    <div
      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer overflow-hidden"
      onClick={() => onClick && onClick(report)}
    >
      {report.media && report.media.length > 0 && (
        <div className="h-40 bg-gray-100 overflow-hidden">
          <img src={report.media[0]} alt="" className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate mb-1">{report.title}</h3>
            <CategoryBadge category={report.category} />
          </div>
          <ChevronRight size={16} className="text-gray-400 mt-1 flex-shrink-0" />
        </div>
        
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{report.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-3">
          <StatusBadge status={report.status} />
          <UrgencyBadge urgency={report.urgency} />
        </div>

        <div className="space-y-1.5 text-xs text-gray-400">
          {report.location && (
            <div className="flex items-center gap-1.5">
              <MapPin size={12} />
              <span className="truncate">{report.location.name || 'Joylashuv nomalum'}</span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <User size={12} />
              <span>{report.createdBy?.name || 'Noma\'lum'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={12} />
              <span>{timeAgo(report.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}