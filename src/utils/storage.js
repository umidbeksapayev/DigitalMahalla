import { v4 as uuidv4 } from 'uuid';

// ============ KEYS ============
const KEYS = {
  USERS: 'mahalla_users',
  REPORTS: 'mahalla_reports',
  CURRENT_USER: 'mahalla_current_user',
  STATUS_HISTORY: 'mahalla_status_history',
};

// ============ HELPERS ============
const get = (key) => {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : null;
  } catch { return null; }
};

const set = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) { console.error('Storage error', e); }
};

// ============ SEED DATA ============
export const seedData = () => {
  if (get(KEYS.USERS)) return; // already seeded

  const users = [
    { id: 'admin-1', name: "Mahalla Boshqarma", role: 'admin', phone: '998901234567', avatar: 'MB', district: "Mirzo Ulug'bek tumani" },
    { id: 'user-1', name: "Alisher Nazarov", role: 'citizen', phone: '998901111111', avatar: 'AN' },
    { id: 'user-2', name: "Malika Yusupova", role: 'citizen', phone: '998902222222', avatar: 'MY' },
  ];

  const reports = [
    {
      id: uuidv4(),
      title: "Ko'cha chirog'i ishlamayapti",
      description: "Navoiy ko'chasidagi 15-23 uylar oralig'ida 3 ta chiroq ishlamayapti. Kechasi yo'l qorong'i bo'lib qolmoqda.",
      category: 'street_lights',
      location: { name: "Navoiy ko'chasi, 15-uy", lat: 41.2995, lng: 69.2401 },
      media: [],
      status: 'reviewing',
      urgency: 'high',
      createdBy: 'user-1',
      createdByName: 'Alisher Nazarov',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      updatedAt: new Date(Date.now() - 86400000).toISOString(),
      adminNote: '',
      resolvedMedia: [],
    },
    {
      id: uuidv4(),
      title: "Yo'l teshigi katta xavf tug'dirmoqda",
      description: "Amir Temur shoh ko'chasida katta chuqur bor, mashina g'ildiraklari shikastlanmoqda.",
      category: 'road',
      location: { name: "Amir Temur shoh ko'chasi", lat: 41.3111, lng: 69.2797 },
      media: [],
      status: 'in_progress',
      urgency: 'critical',
      createdBy: 'user-2',
      createdByName: 'Malika Yusupova',
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
      adminNote: 'Ustalar jalb qilindi',
      resolvedMedia: [],
    },
    {
      id: uuidv4(),
      title: "Suv quvuri yorilgan",
      description: "Bog'ishamol MFYdagi binoning oldida suv oqib yotibdi, asfalt ko'tarilmoqda.",
      category: 'water_leak',
      location: { name: "Bog'ishamol MFY", lat: 41.2850, lng: 69.2700 },
      media: [],
      status: 'resolved',
      urgency: 'critical',
      createdBy: 'user-1',
      createdByName: 'Alisher Nazarov',
      createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
      updatedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
      adminNote: 'Muammo hal qilindi. Quvur almashtirilib, asfalt tuzatildi.',
      resolvedMedia: [],
    },
    {
      id: uuidv4(),
      title: "Chiqindi to'planib qolgan",
      description: "Parkdagi chiqindi qutilar to'lib ketgan, hid chiqmoqda. Atrof-muhitga zarar.",
      category: 'garbage',
      location: { name: "Botanika bog'i yaqini", lat: 41.3050, lng: 69.2650 },
      media: [],
      status: 'submitted',
      urgency: 'medium',
      createdBy: 'user-2',
      createdByName: 'Malika Yusupova',
      createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
      updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
      adminNote: '',
      resolvedMedia: [],
    },
  ];

  set(KEYS.USERS, users);
  set(KEYS.REPORTS, reports);
  set(KEYS.STATUS_HISTORY, []);
};

// ============ AUTH ============
export const getUsers = () => get(KEYS.USERS) || [];
export const getCurrentUser = () => get(KEYS.CURRENT_USER);

export const loginUser = (role) => {
  const users = getUsers();
  const user = users.find(u => u.role === role) ||
    (role === 'admin'
      ? { id: 'admin-1', name: "Mahalla Boshqarma", role: 'admin', avatar: 'MB', district: "Mahallam" }
      : { id: `user-${Date.now()}`, name: "Fuqaro", role: 'citizen', avatar: 'FU' });
  set(KEYS.CURRENT_USER, user);
  return user;
};

export const loginWithName = (name, role) => {
  const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const user = { id: `user-${Date.now()}`, name, role, avatar: initials };
  set(KEYS.CURRENT_USER, user);
  const users = getUsers();
  users.push(user);
  set(KEYS.USERS, users);
  return user;
};

export const logoutUser = () => localStorage.removeItem(KEYS.CURRENT_USER);

// ============ REPORTS ============
export const getReports = () => get(KEYS.REPORTS) || [];
export const getReportsByUser = (userId) => getReports().filter(r => r.createdBy === userId);

export const getReportById = (id) => getReports().find(r => r.id === id);

export const createReport = (data, user) => {
  const reports = getReports();
  const report = {
    id: uuidv4(),
    ...data,
    status: 'submitted',
    createdBy: user.id,
    createdByName: user.name,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    adminNote: '',
    resolvedMedia: [],
  };
  reports.unshift(report);
  set(KEYS.REPORTS, reports);
  return report;
};

export const updateReportStatus = (reportId, status, adminNote = '', resolvedMedia = []) => {
  const reports = getReports();
  const idx = reports.findIndex(r => r.id === reportId);
  if (idx === -1) return null;

  const prev = reports[idx];
  reports[idx] = {
    ...prev,
    status,
    adminNote: adminNote || prev.adminNote,
    resolvedMedia: resolvedMedia.length ? resolvedMedia : prev.resolvedMedia,
    updatedAt: new Date().toISOString(),
  };
  set(KEYS.REPORTS, reports);

  // log history
  const history = get(KEYS.STATUS_HISTORY) || [];
  history.push({
    id: uuidv4(),
    reportId,
    fromStatus: prev.status,
    toStatus: status,
    changedAt: new Date().toISOString(),
    note: adminNote,
  });
  set(KEYS.STATUS_HISTORY, history);

  return reports[idx];
};

export const getStatusHistory = (reportId) => {
  const history = get(KEYS.STATUS_HISTORY) || [];
  return history.filter(h => h.reportId === reportId);
};

export const getStats = () => {
  const reports = getReports();
  return {
    total: reports.length,
    submitted: reports.filter(r => r.status === 'submitted').length,
    reviewing: reports.filter(r => r.status === 'reviewing').length,
    in_progress: reports.filter(r => r.status === 'in_progress').length,
    resolved: reports.filter(r => r.status === 'resolved').length,
    rejected: reports.filter(r => r.status === 'rejected').length,
  };
};
