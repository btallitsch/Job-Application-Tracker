import React from 'react';
import { Search, Plus } from 'lucide-react';

const PAGE_TITLES = {
  dashboard:    { title: 'Dashboard', sub: "Track your job search progress" },
  applications: { title: 'Applications', sub: 'Manage all your job applications' },
  calendar:     { title: 'Calendar', sub: 'View upcoming interviews & deadlines' },
  stats:        { title: 'Analytics', sub: 'Insights into your job search' },
};

export default function Header({ currentPage, searchQuery, onSearchChange, onAddNew }) {
  const { title, sub } = PAGE_TITLES[currentPage] || PAGE_TITLES.dashboard;

  return (
    <header className="topbar">
      <div className="topbar-title">
        {title}
      </div>

      <div className="topbar-search">
        <Search size={14} className="search-icon" />
        <input
          type="text"
          placeholder="Search applications..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
        />
      </div>

      {(currentPage === 'applications' || currentPage === 'dashboard') && (
        <button className="btn btn-primary" onClick={onAddNew}>
          <Plus size={15} />
          Add Application
        </button>
      )}
    </header>
  );
}
