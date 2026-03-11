import { useEffect, useRef, useState } from 'react';

const TASHKENT_CENTER = [41.2995, 69.2401];

const STATUS_COLORS = {
  submitted: '#64748b',
  reviewing: '#3b82f6',
  in_progress: '#f59e0b',
  resolved: '#22c55e',
  rejected: '#ef4444',
};

const CATEGORY_ICONS = {
  road: '🛣️', garbage: '🗑️', lighting: '💡', water: '💧',
  sewage: '🚰', illegal_construction: '🏗️', ecology: '🌿',
  safety: '🛡️', improvement: '🌳'
};

export function MapPicker({ value, onChange }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (mapInstanceRef.current) return;

    const L = window.L;
    if (!L) return;

    const map = L.map(mapRef.current).setView(TASHKENT_CENTER, 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    if (value && value.lat) {
      const m = L.marker([value.lat, value.lng]).addTo(map);
      markerRef.current = m;
    }

    map.on('click', (e) => {
      const { lat, lng } = e.latlng;
      if (markerRef.current) {
        markerRef.current.setLatLng([lat, lng]);
      } else {
        markerRef.current = L.marker([lat, lng]).addTo(map);
      }
      onChange({ lat, lng });
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  return (
    <div>
      <div ref={mapRef} style={{ height: '280px', width: '100%' }} className="rounded-xl overflow-hidden border border-gray-200" />
      <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
        <span>📍</span>
        {value && value.lat
          ? `Tanlangan: ${value.lat.toFixed(5)}, ${value.lng.toFixed(5)}`
          : 'Xaritada joy tanlash uchun bosing'}
      </p>
    </div>
  );
}

export function ReportsMap({ reports }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (mapInstanceRef.current) {
      // Clear existing markers
      markersRef.current.forEach(m => m.remove());
      markersRef.current = [];

      const L = window.L;
      reports.forEach(report => {
        if (report.location && report.location.lat) {
          const color = STATUS_COLORS[report.status] || '#64748b';
          const icon = CATEGORY_ICONS[report.category] || '📍';
          const customIcon = L.divIcon({
            html: `<div style="background:${color};border:2px solid white;border-radius:50%;width:32px;height:32px;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,0.3)">${icon}</div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16],
            className: ''
          });

          const marker = L.marker([report.location.lat, report.location.lng], { icon: customIcon })
            .bindPopup(`
              <div style="min-width:200px">
                <div style="font-weight:600;margin-bottom:4px">${report.title}</div>
                <div style="font-size:12px;color:#666;margin-bottom:4px">${report.location.name || ''}</div>
                <div style="font-size:12px">${report.description ? report.description.substring(0, 80) + '...' : ''}</div>
              </div>
            `)
            .addTo(mapInstanceRef.current);
          markersRef.current.push(marker);
        }
      });
      return;
    }

    const L = window.L;
    if (!L) return;

    const map = L.map(mapRef.current).setView(TASHKENT_CENTER, 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    mapInstanceRef.current = map;

    reports.forEach(report => {
      if (report.location && report.location.lat) {
        const color = STATUS_COLORS[report.status] || '#64748b';
        const icon = CATEGORY_ICONS[report.category] || '📍';
        const customIcon = L.divIcon({
          html: `<div style="background:${color};border:2px solid white;border-radius:50%;width:32px;height:32px;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,0.3)">${icon}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          className: ''
        });

        const marker = L.marker([report.location.lat, report.location.lng], { icon: customIcon })
          .bindPopup(`
            <div style="min-width:200px">
              <div style="font-weight:600;margin-bottom:4px">${report.title}</div>
              <div style="font-size:12px;color:#666;margin-bottom:4px">${report.location.name || ''}</div>
              <div style="font-size:12px">${report.description ? report.description.substring(0, 80) + '...' : ''}</div>
            </div>
          `)
          .addTo(map);
        markersRef.current.push(marker);
      }
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [reports]);

  return (
    <div ref={mapRef} style={{ height: '100%', width: '100%', minHeight: '400px' }} className="rounded-2xl overflow-hidden border border-gray-100" />
  );
}