import { useState, useEffect, useCallback } from 'react';
import { sampleApplications } from '../data/mockData';

const STORAGE_KEY = 'joblens_applications';

function loadApplications() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : sampleApplications;
  } catch {
    return sampleApplications;
  }
}

function saveApplications(apps) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
  } catch (e) {
    console.error('Failed to save to localStorage', e);
  }
}

export function useApplications() {
  const [applications, setApplications] = useState(loadApplications);

  useEffect(() => {
    saveApplications(applications);
  }, [applications]);

  const addApplication = useCallback((appData) => {
    const newApp = {
      ...appData,
      id: Date.now().toString(),
      updatedDate: new Date().toISOString().split('T')[0],
      notes: [],
      reminders: [],
      timeline: appData.appliedDate
        ? [{ id: `t_${Date.now()}`, event: 'Applied online', date: appData.appliedDate, stage: 'applied' }]
        : [],
    };
    setApplications(prev => [newApp, ...prev]);
    return newApp;
  }, []);

  const updateApplication = useCallback((id, updates) => {
    setApplications(prev =>
      prev.map(app => {
        if (app.id !== id) return app;
        const updated = { ...app, ...updates, updatedDate: new Date().toISOString().split('T')[0] };
        // Add timeline entry on stage change
        if (updates.stage && updates.stage !== app.stage) {
          const stageLabels = {
            wishlist: 'Moved to Wishlist', applied: 'Applied', interview: 'Interview scheduled',
            offer: 'Offer received', rejected: 'Rejected',
          };
          updated.timeline = [
            ...(app.timeline || []),
            {
              id: `t_${Date.now()}`,
              event: stageLabels[updates.stage] || updates.stage,
              date: new Date().toISOString().split('T')[0],
              stage: updates.stage,
            },
          ];
        }
        return updated;
      })
    );
  }, []);

  const deleteApplication = useCallback((id) => {
    setApplications(prev => prev.filter(app => app.id !== id));
  }, []);

  const addNote = useCallback((appId, text) => {
    const note = { id: `n_${Date.now()}`, text, date: new Date().toISOString().split('T')[0] };
    setApplications(prev =>
      prev.map(app =>
        app.id === appId
          ? { ...app, notes: [...(app.notes || []), note], updatedDate: new Date().toISOString().split('T')[0] }
          : app
      )
    );
  }, []);

  const deleteNote = useCallback((appId, noteId) => {
    setApplications(prev =>
      prev.map(app =>
        app.id === appId
          ? { ...app, notes: app.notes.filter(n => n.id !== noteId) }
          : app
      )
    );
  }, []);

  const addReminder = useCallback((appId, reminderData) => {
    const reminder = { id: `r_${Date.now()}`, ...reminderData, done: false };
    setApplications(prev =>
      prev.map(app =>
        app.id === appId
          ? { ...app, reminders: [...(app.reminders || []), reminder] }
          : app
      )
    );
  }, []);

  const toggleReminder = useCallback((appId, reminderId) => {
    setApplications(prev =>
      prev.map(app =>
        app.id === appId
          ? {
              ...app,
              reminders: app.reminders.map(r =>
                r.id === reminderId ? { ...r, done: !r.done } : r
              ),
            }
          : app
      )
    );
  }, []);

  const deleteReminder = useCallback((appId, reminderId) => {
    setApplications(prev =>
      prev.map(app =>
        app.id === appId
          ? { ...app, reminders: app.reminders.filter(r => r.id !== reminderId) }
          : app
      )
    );
  }, []);

  return {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    addNote,
    deleteNote,
    addReminder,
    toggleReminder,
    deleteReminder,
  };
}
