import { X, MapPin, Clock, User, CheckCircle } from 'lucide-react';
import { StatusBadge, UrgencyBadge } from '../ui/StatusBadge';
import { CategoryBadge } from '../ui/CategoryBadge';
import { STATUSES } from '../../data/categories';
import { useApp } from '../../store/useStore';
import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';

export function ReportDetail({ report, onClose, isAdmin }) {
  const { updateReportStatus, getReportHistory, user } = useApp();
  const [selectedStatus, setSelectedStatus] = useState(report.status);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const history = getReportHistory(report.id);

  const timeAgo = (date) => {
    try { return formatDistanceToNow(new Date(date), { addSuffix: true }); } catch { return date; }
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      updateReportStatus(report.id, selectedStatus, note);
      setSaving(false);
      onClose();
    }, 300);
  };

  const adminStatuses = STATUSES.filter(s => s.id !== 'submitted');

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={onClose}>
      <div
        className="bg-white w-full sm:max-w-xl sm:rounded-3xl rounded-t-3xl max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-gray-100 px-5 py-4 flex items-center justify-between rounded-t-3xl">
          <h2 className="font-display font-bold text-gray-900 truncate mr-4">{report.title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl flex-shrink-0">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Media */}
          {report.media && report.media.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {report.media.map((m, i) => (
                <img key={i} src={m} alt="" className="rounded-xl object-cover h-36 w-full" />
              ))}
            </div>
          )}

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <StatusBadge status={report.status} />
            <UrgencyBadge urgency={report.urgency} />
            <CategoryBadge category={report.category} />
          </div>

          {/* Description */}
          <div>
            <p className="text-sm text-gray-600 leading-relaxed">{report.description}</p>
          </div>

          {/* Meta */}
          <div className="bg-gray-50 rounded-xl p-4 space-y-2.5 text-sm">
            <div className="flex items-center gap-2.5 text-gray-600">
              <MapPin size={15} className="text-gray-400 flex-shrink-0" />
              <span>{report.location?.name || 'Nomalum'}</span>
            </div>
            {report.location?.lat && (
              <div className="flex items-center gap-2.5 text-gray-500 text-xs">
                <MapPin size={13} className="text-gray-300 flex-shrink-0" />
                <span>{report.location.lat.toFixed(5)}, {report.location.lng.toFixed(5)}</span>
              </div>
            )}
            <div className="flex items-center gap-2.5 text-gray-600">
              <User size={15} className="text-gray-400 flex-shrink-0" />
              <span>{report.createdBy?.name}</span>
            </div>
            <div className="flex items-center gap-2.5 text-gray-600">
              <Clock size={15} className="text-gray-400 flex-shrink-0" />
              <span>{timeAgo(report.createdAt)}</span>
            </div>
          </div>

          {/* Resolution note */}
          {report.resolutionNote && (
            <div className="bg-green-50 border border-green-100 rounded-xl p-4">
              <div className="flex items-center gap-2 text-green-700 font-semibold text-sm mb-1">
                <CheckCircle size={15} />
                Hal qilindi izohi
              </div>
              <p className="text-sm text-green-800">{report.resolutionNote}</p>
            </div>
          )}

          {/* Admin controls */}
          {isAdmin && (
            <div className="border-t border-gray-100 pt-4 space-y-4">
              <h3 className="font-semibold text-gray-800 text-sm">Status o'zgartirish</h3>
              <div className="grid grid-cols-2 gap-2">
                {adminStatuses.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedStatus(s.id)}
                    className={"flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-medium transition-all " +
                      (selectedStatus === s.id
                        ? "border-primary-500 bg-primary-50 text-primary-700"
                        : "border-gray-100 bg-white text-gray-600")}
                  >
                    <span className={"w-2 h-2 rounded-full flex-shrink-0 " + s.dot}></span>
                    {s.label}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Izoh (ixtiyoriy)</label>
                <textarea
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="Hal qilish haqida izoh..."
                  rows={3}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-primary-400 resize-none"
                />
              </div>
              <button
                onClick={handleSave}
                disabled={saving}
                className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 rounded-xl transition-colors text-sm disabled:opacity-50"
              >
                {saving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
            </div>
          )}

          {/* History */}
          {history.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-800 text-sm mb-3">Status tarixi</h3>
              <div className="space-y-2">
                {history.map(h => (
                  <div key={h.id} className="flex gap-3 text-xs">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full bg-primary-400 mt-0.5"></div>
                      <div className="w-0.5 bg-gray-100 flex-1 mt-1"></div>
                    </div>
                    <div className="pb-2 flex-1">
                      <span className="font-medium text-gray-700">{STATUSES.find(s=>s.id===h.to)?.label || h.to}</span>
                      {h.note && <p className="text-gray-500 mt-0.5">{h.note}</p>}
                      <p className="text-gray-400 mt-0.5">{h.changedBy} · {timeAgo(h.changedAt)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}