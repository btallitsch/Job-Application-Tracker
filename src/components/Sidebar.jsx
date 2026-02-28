import React from 'react';
import { LayoutDashboard, Briefcase, Calendar, BarChart2, Bell, Settings } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'applications', label: 'Applications', icon: Briefcase },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'stats', label: 'Analytics', icon: BarChart2 },
];

export default function Sidebar({ currentPage, onNavigate, totalApps, upcomingCount }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🔍</div>
        <div className="sidebar-logo-text">Job<span>Lens</span></div>
      </div>

      <div className="nav-section-label">Main</div>

      {NAV_ITEMS.map(item => {
        const Icon = item.icon;
        const badge =
          item.id === 'applications' ? totalApps :
          item.id === 'calendar' ? upcomingCount : null;

        return (
          <button
            key={item.id}
            className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <Icon size={17} />
            <span>{item.label}</span>
            {badge > 0 && <span className="nav-badge">{badge}</span>}
          </button>
        );
      })}

      <div className="sidebar-footer">
        <div className="nav-section-label">System</div>
        <button className="nav-item">
          <Bell size={17} />
          <span>Reminders</span>
        </button>
        <button className="nav-item">
          <Settings size={17} />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}
