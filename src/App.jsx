import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ApplicationsPage from './components/ApplicationsPage';
import CalendarPage from './components/CalendarPage';
import StatsPage from './components/StatsPage';
import AddApplicationModal from './components/AddApplicationModal';
import ApplicationDetail from './components/ApplicationDetail';
import { useApplications } from './hooks/useApplications';
import { getUpcomingReminders } from './utils/helpers';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [editingApp, setEditingApp] = useState(null);

  const {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    addNote,
    deleteNote,
    addReminder,
    toggleReminder,
    deleteReminder,
  } = useApplications();

  const upcoming = useMemo(() => getUpcomingReminders(applications, 30), [applications]);

  const handleSaveApp = (formData) => {
    if (editingApp) {
      updateApplication(editingApp.id, formData);
      // Refresh selectedApp if it's the one being edited
      if (selectedApp?.id === editingApp.id) {
        const updated = { ...selectedApp, ...formData };
        setSelectedApp(updated);
      }
    } else {
      const newApp = addApplication(formData);
    }
    setEditingApp(null);
  };

  const handleEditApp = (app) => {
    setEditingApp(app);
    setSelectedApp(null);
    setShowAddModal(true);
  };

  const handleSelectApp = (app) => {
    // Always get fresh data
    const fresh = applications.find(a => a.id === app.id) || app;
    setSelectedApp(fresh);
  };

  // Keep selectedApp in sync with applications state
  const currentSelectedApp = selectedApp
    ? applications.find(a => a.id === selectedApp.id) || selectedApp
    : null;

  return (
    <div className="app-shell">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        totalApps={applications.length}
        upcomingCount={upcoming.length}
      />

      <div className="main-content">
        <Header
          currentPage={currentPage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddNew={() => { setEditingApp(null); setShowAddModal(true); }}
        />

        {currentPage === 'dashboard' && (
          <Dashboard
            applications={applications}
            onSelectApp={handleSelectApp}
            onAddNew={() => { setEditingApp(null); setShowAddModal(true); }}
          />
        )}
        {currentPage === 'applications' && (
          <ApplicationsPage
            applications={applications}
            searchQuery={searchQuery}
            onSelectApp={handleSelectApp}
          />
        )}
        {currentPage === 'calendar' && (
          <CalendarPage
            applications={applications}
            onSelectApp={handleSelectApp}
          />
        )}
        {currentPage === 'stats' && (
          <StatsPage applications={applications} />
        )}
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddApplicationModal
          editData={editingApp}
          onClose={() => { setShowAddModal(false); setEditingApp(null); }}
          onSave={handleSaveApp}
        />
      )}

      {currentSelectedApp && !showAddModal && (
        <ApplicationDetail
          app={currentSelectedApp}
          onClose={() => setSelectedApp(null)}
          onEdit={handleEditApp}
          onDelete={(id) => { deleteApplication(id); setSelectedApp(null); }}
          onStageChange={(id, stage) => updateApplication(id, { stage })}
          onAddNote={addNote}
          onDeleteNote={deleteNote}
          onAddReminder={addReminder}
          onToggleReminder={toggleReminder}
          onDeleteReminder={deleteReminder}
        />
      )}
    </div>
  );
}
