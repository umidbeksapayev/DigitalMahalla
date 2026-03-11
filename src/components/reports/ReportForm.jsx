import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, MapPin, Send, X } from 'lucide-react';
import { CATEGORIES, URGENCY_LEVELS } from '../../data/categories';
import { MapPicker } from '../map/MapComponent';
import { useApp } from '../../store/useStore';

export function ReportForm() {
  const { addReport } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    urgency: 'medium',
    locationName: '',
    location: null,
    media: [],
  });
  const [mediaPreview, setMediaPreview] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Sarlavha kiritilishi shart";
    if (!form.description.trim()) e.description = "Tavsif kiritilishi shart";
    if (!form.category) e.category = "Kategoriya tanlanishi shart";
    if (!form.locationName.trim() && !form.location) e.location = "Joylashuvni kiriting";
    return e;
  };

  const handleMedia = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setForm(prev => ({ ...prev, media: [...prev.media, ev.target.result] }));
        setMediaPreview(prev => [...prev, { url: ev.target.result, name: file.name }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeMedia = (idx) => {
    setForm(prev => ({ ...prev, media: prev.media.filter((_, i) => i !== idx) }));
    setMediaPreview(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    addReport({
      title: form.title,
      description: form.description,
      category: form.category,
      urgency: form.urgency,
      location: form.location
        ? { ...form.location, name: form.locationName || `${form.location.lat.toFixed(4)}, ${form.location.lng.toFixed(4)}` }
        : { name: form.locationName, lat: null, lng: null },
      media: form.media,
    });
    setSubmitted(true);
    setTimeout(() => navigate('/my-reports'), 2000);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h2 className="text-xl font-display font-bold text-gray-900 mb-2">Muammo muvaffaqiyatli yuborildi!</h2>
        <p className="text-gray-500">Mahalla tez orada ko'rib chiqadi. Murojaatlarim sahifasiga yo'naltirilmoqda...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Title */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Muammo sarlavhasi *</label>
        <input
          value={form.title}
          onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
          placeholder="Masalan: Ko'cha yorilib ketgan"
          className={"w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 " + (errors.title ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white')}
        />
        {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Tavsif *</label>
        <textarea
          value={form.description}
          onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
          rows={4}
          placeholder="Muammo haqida batafsil yozing..."
          className={"w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 resize-none " + (errors.description ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white')}
        />
        {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Kategoriya *</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setForm(p => ({ ...p, category: cat.id }))}
              className={"flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-medium transition-all " +
                (form.category === cat.id
                  ? "border-primary-500 bg-primary-50 text-primary-700"
                  : "border-gray-100 bg-white text-gray-600 hover:border-gray-200")}
            >
              <span className="text-base">{cat.icon}</span>
              <span className="truncate">{cat.label}</span>
            </button>
          ))}
        </div>
        {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
      </div>

      {/* Urgency */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Shoshilinchlik darajasi</label>
        <div className="flex gap-2 flex-wrap">
          {URGENCY_LEVELS.map(u => (
            <button
              key={u.id}
              type="button"
              onClick={() => setForm(p => ({ ...p, urgency: u.id }))}
              className={"px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all " +
                (form.urgency === u.id ? "border-current " + u.color : "border-gray-100 text-gray-500 bg-white")}
            >
              {u.label}
            </button>
          ))}
        </div>
      </div>

      {/* Location name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Manzil yoki joy nomi *</label>
        <div className="relative">
          <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={form.locationName}
            onChange={e => setForm(p => ({ ...p, locationName: e.target.value }))}
            placeholder="Masalan: Navoiy ko'chasi, 5-uy"
            className={"w-full pl-9 pr-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 " + (errors.location ? 'border-red-300' : 'border-gray-200')}
          />
        </div>
        {errors.location && <p className="text-xs text-red-500 mt-1">{errors.location}</p>}
      </div>

      {/* Map */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Xaritada joy tanlash (ixtiyoriy)</label>
        <MapPicker
          value={form.location}
          onChange={(loc) => setForm(p => ({ ...p, location: loc }))}
        />
      </div>

      {/* Media upload */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Rasm yoki video (ixtiyoriy)</label>
        <label className="flex flex-col items-center gap-2 p-6 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-primary-300 hover:bg-primary-50/30 transition-colors">
          <Upload size={24} className="text-gray-400" />
          <span className="text-sm text-gray-500">Rasm yoki video tanlang</span>
          <input type="file" multiple accept="image/*,video/*" onChange={handleMedia} className="hidden" />
        </label>
        {mediaPreview.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {mediaPreview.map((m, i) => (
              <div key={i} className="relative">
                <img src={m.url} alt="" className="w-20 h-20 object-cover rounded-xl border border-gray-100" />
                <button
                  type="button"
                  onClick={() => removeMedia(i)}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs"
                >
                  <X size={10} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold py-4 rounded-2xl transition-colors text-sm"
      >
        <Send size={18} />
        Murojaat yuborish
      </button>
    </form>
  );
}