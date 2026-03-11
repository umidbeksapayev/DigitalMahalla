import { useState, useEffect, createContext, useContext } from "react";

const STORAGE_KEYS = {
  USER: "mahalla_user",
  REPORTS: "mahalla_reports",
  STATUS_HISTORY: "mahalla_status_history",
};

const SEED_REPORTS = [
  {
    id: "1",
    title: "Asosiy koca yorilib ketgan",
    description: "Navoiy kochasida katta yoriq paydo bolgan, mashinalar otishi qiyin.",
    category: "road",
    location: { name: "Navoiy kochasi, 15-uy yaqini", lat: 41.2995, lng: 69.2401 },
    urgency: "high",
    status: "in_progress",
    media: [],
    createdBy: { name: "Alisher Karimov", role: "citizen" },
    createdAt: new Date(Date.now() - 3 * 24 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 3600000).toISOString(),
  },
  {
    id: "2",
    title: "Chiqindi yigilmayapti",
    description: "3-mavzeda bir haftadan beri chiqindi yigilmayapti, hid kelyapti.",
    category: "garbage",
    location: { name: "3-mavze, Yunusobod tumani", lat: 41.3567, lng: 69.2953 },
    urgency: "medium",
    status: "submitted",
    media: [],
    createdBy: { name: "Malika Toshmatova", role: "citizen" },
    createdAt: new Date(Date.now() - 2 * 24 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 3600000).toISOString(),
  },
  {
    id: "3",
    title: "Kocha chiroqlari ishlamayapti",
    description: "Mirzo Ulugbek kochasida 5ta chiroq singan, kechqurun xavfli.",
    category: "lighting",
    location: { name: "Mirzo Ulugbek kochasi", lat: 41.3123, lng: 69.2645 },
    urgency: "medium",
    status: "resolved",
    media: [],
    resolutionNote: "Barcha chiroqlar almashtirildi va elektr tizimi tamirlandi.",
    createdBy: { name: "Jasur Ergashev", role: "citizen" },
    createdAt: new Date(Date.now() - 7 * 24 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 3600000).toISOString(),
  },
  {
    id: "4",
    title: "Suv quvuri yorilib ketgan",
    description: "Chilonzor 9-blokda suv quvuri yorilib, kocha suv bilan tolgan.",
    category: "water",
    location: { name: "Chilonzor 9-blok", lat: 41.2856, lng: 69.2134 },
    urgency: "critical",
    status: "reviewing",
    media: [],
    createdBy: { name: "Nodira Hasanova", role: "citizen" },
    createdAt: new Date(Date.now() - 1 * 24 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 12 * 3600000).toISOString(),
  },
];

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER)) || null; } catch { return null; }
  });

  const [reports, setReports] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTS));
      return saved && saved.length > 0 ? saved : SEED_REPORTS;
    } catch { return SEED_REPORTS; }
  });

  const [statusHistory, setStatusHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.STATUS_HISTORY)) || []; } catch { return []; }
  });

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEYS.USER);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STATUS_HISTORY, JSON.stringify(statusHistory));
  }, [statusHistory]);

  const login = (name, role) => {
    setUser({ id: Date.now().toString(), name, role });
  };

  const logout = () => setUser(null);

  const addReport = (reportData) => {
    const newReport = {
      ...reportData,
      id: Date.now().toString(),
      status: "submitted",
      createdBy: { name: user.name, role: user.role },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setReports(prev => [newReport, ...prev]);
    return newReport;
  };

  const updateReportStatus = (reportId, newStatus, note, resolutionMedia) => {
    const prevReport = reports.find(r => r.id === reportId);
    const histEntry = {
      id: Date.now().toString(),
      reportId,
      from: prevReport ? prevReport.status : null,
      to: newStatus,
      note: note || "",
      changedBy: user ? user.name : "Unknown",
      changedAt: new Date().toISOString(),
    };
    setStatusHistory(prev => [...prev, histEntry]);
    setReports(prev => prev.map(r =>
      r.id === reportId
        ? { ...r, status: newStatus, updatedAt: new Date().toISOString(), resolutionNote: note || r.resolutionNote, resolutionMedia: resolutionMedia || r.resolutionMedia }
        : r
    ));
  };

  const getReportHistory = (reportId) => statusHistory.filter(h => h.reportId === reportId);
  const myReports = user ? reports.filter(r => r.createdBy && r.createdBy.name === user.name) : [];

  return (
    <AppContext.Provider value={{
      user, login, logout,
      reports, addReport, updateReportStatus,
      myReports, getReportHistory, statusHistory
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
