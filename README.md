# Mahalla — Muammolar Boshqaruv Platformasi

## Texnologiyalar
- React 18 + Vite
- TailwindCSS
- React Router DOM
- Leaflet (xarita)
- localStorage (ma'lumotlar saqlash)

## O'rnatish

```bash
npm install
npm run dev
```

## Loyiha Strukturasi

```
src/
├── components/
│   ├── ui/
│   │   ├── StatusBadge.jsx     — Status va urgency badge komponentlari
│   │   ├── CategoryBadge.jsx   — Kategoriya badge
│   │   └── DashboardStats.jsx  — Statistika kartalar
│   ├── layout/
│   │   └── Navbar.jsx          — Navigatsiya bar (mobile responsive)
│   ├── map/
│   │   └── MapComponent.jsx    — Leaflet map (MapPicker + ReportsMap)
│   ├── reports/
│   │   ├── ReportCard.jsx      — Muammo kartasi
│   │   ├── ReportForm.jsx      — Muammo yuborish formasi
│   │   └── ReportDetail.jsx    — Muammo tafsilotlari modal
│   └── admin/
├── pages/
│   ├── LoginPage.jsx           — Login (role tanlash)
│   ├── HomePage.jsx            — Asosiy sahifa
│   ├── SubmitPage.jsx          — Muammo yuborish
│   ├── MyReportsPage.jsx       — Fuqaro murojaatlari
│   ├── MapPage.jsx             — Xarita ko'rinishi
│   └── AdminPage.jsx           — Mahalla admin paneli
├── store/
│   └── useStore.js             — React Context + localStorage
├── data/
│   └── categories.js           — Kategoriyalar, statuslar, urgency
└── App.jsx                     — Router va layout
```

## localStorage Strukturasi

```json
{
  "mhl_user": { "id": "...", "name": "...", "role": "citizen|admin" },
  "mhl_reports": [
    {
      "id": "...",
      "title": "...",
      "description": "...",
      "category": "road|garbage|lighting|water|sewage|illegal_construction|ecology|safety|improvement",
      "location": { "name": "...", "lat": 41.29, "lng": 69.24 },
      "urgency": "low|medium|high|critical",
      "status": "submitted|reviewing|in_progress|resolved|rejected",
      "media": ["base64..."],
      "createdBy": { "name": "...", "role": "..." },
      "createdAt": "ISO",
      "updatedAt": "ISO",
      "resolutionNote": "..."
    }
  ],
  "mhl_history": [
    { "id": "...", "reportId": "...", "from": "...", "to": "...", "note": "...", "changedBy": "...", "changedAt": "ISO" }
  ]
}
```

## Sahifalar

| Sahifa | URL | Foydalanuvchi |
|--------|-----|---------------|
| Login | /login | Hammaga |
| Asosiy | / | Fuqaro |
| Yuborish | /submit | Fuqaro |
| Mening murojaatlarim | /my-reports | Fuqaro |
| Xarita | /map | Hammaga |
| Admin panel | /admin | Mahalla admin |
