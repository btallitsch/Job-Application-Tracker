import { STAGES } from '../data/mockData';

export function getStage(id) {
  return STAGES.find(s => s.id === id) || STAGES[0];
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  try {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return dateStr;
  }
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '—';
  try {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  } catch {
    return dateStr;
  }
}

export function daysAgo(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr + 'T00:00:00');
  const now = new Date();
  const diff = Math.floor((now - d) / (1000 * 60 * 60 * 24));
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return `${diff}d ago`;
  if (diff < 30) return `${Math.floor(diff / 7)}w ago`;
  return `${Math.floor(diff / 30)}mo ago`;
}

export function computeStats(applications) {
  const total = applications.length;
  const applied = applications.filter(a => a.stage !== 'wishlist').length;
  const interviews = applications.filter(a => a.stage === 'interview').length;
  const offers = applications.filter(a => a.stage === 'offer').length;
  const rejected = applications.filter(a => a.stage === 'rejected').length;

  const responseRate = applied > 0 ? Math.round((interviews / applied) * 100) : 0;
  const offerRate = applied > 0 ? Math.round((offers / applied) * 100) : 0;

  const byStage = STAGES.map(s => ({
    name: s.label,
    value: applications.filter(a => a.stage === s.id).length,
    color: s.color,
  }));

  // Applications per week (last 8 weeks)
  const now = new Date();
  const weeklyData = Array.from({ length: 8 }, (_, i) => {
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - (7 * (7 - i)));
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 7);
    const label = weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const count = applications.filter(a => {
      if (!a.appliedDate) return false;
      const d = new Date(a.appliedDate + 'T00:00:00');
      return d >= weekStart && d < weekEnd;
    }).length;
    return { week: label, applications: count };
  });

  return { total, applied, interviews, offers, rejected, responseRate, offerRate, byStage, weeklyData };
}

export function getUpcomingReminders(applications, days = 14) {
  const now = new Date();
  const future = new Date(now);
  future.setDate(now.getDate() + days);
  const reminders = [];
  applications.forEach(app => {
    (app.reminders || []).forEach(r => {
      if (!r.done && r.date) {
        const d = new Date(r.date + 'T00:00:00');
        if (d >= now && d <= future) {
          reminders.push({ ...r, appId: app.id, company: app.company, role: app.role });
        }
      }
    });
  });
  return reminders.sort((a, b) => new Date(a.date) - new Date(b.date));
}

export function generateId() {
  return `id_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}
