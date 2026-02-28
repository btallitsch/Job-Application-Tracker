import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getStage, formatDate } from '../utils/helpers';

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function buildCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();
  const days = [];

  for (let i = firstDay - 1; i >= 0; i--) {
    days.push({ date: new Date(year, month - 1, daysInPrevMonth - i), current: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push({ date: new Date(year, month, d), current: true });
  }
  const remaining = 42 - days.length;
  for (let d = 1; d <= remaining; d++) {
    days.push({ date: new Date(year, month + 1, d), current: false });
  }
  return days;
}

function dateKey(date) {
  return date.toISOString().split('T')[0];
}

export default function CalendarPage({ applications, onSelectApp }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const calDays = useMemo(() => buildCalendarDays(viewYear, viewMonth), [viewYear, viewMonth]);

  // Build event map: date string → list of events
  const eventMap = useMemo(() => {
    const map = {};
    applications.forEach(app => {
      // Applied date
      if (app.appliedDate) {
        const k = app.appliedDate;
        if (!map[k]) map[k] = [];
        map[k].push({ type: 'applied', label: `Applied: ${app.company}`, app, color: 'var(--sky)' });
      }
      // Reminders
      (app.reminders || []).forEach(r => {
        if (r.date && !r.done) {
          if (!map[r.date]) map[r.date] = [];
          const stage = getStage(app.stage);
          map[r.date].push({ type: 'reminder', label: `${r.text} · ${app.company}`, app, color: stage.color });
        }
      });
    });
    return map;
  }, [applications]);

  const todayKey = dateKey(today);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Calendar</h1>
          <p>Interviews, deadlines, and follow-ups</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn btn-ghost btn-icon" onClick={prevMonth}><ChevronLeft size={16} /></button>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', minWidth: 140, textAlign: 'center' }}>
            {MONTH_NAMES[viewMonth]} {viewYear}
          </span>
          <button className="btn btn-ghost btn-icon" onClick={nextMonth}><ChevronRight size={16} /></button>
          <button className="btn btn-ghost btn-sm" onClick={() => { setViewYear(today.getFullYear()); setViewMonth(today.getMonth()); }}>
            Today
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-body" style={{ padding: '16px' }}>
          <div className="calendar-grid">
            {DAY_NAMES.map(d => (
              <div key={d} className="calendar-day-name">{d}</div>
            ))}
            {calDays.map((day, idx) => {
              const k = dateKey(day.date);
              const events = eventMap[k] || [];
              const isToday = k === todayKey;
              return (
                <div
                  key={idx}
                  className={`calendar-cell ${!day.current ? 'other-month' : ''} ${isToday ? 'today' : ''}`}
                >
                  <div className="calendar-cell-num">{day.date.getDate()}</div>
                  {events.slice(0, 3).map((ev, i) => (
                    <div
                      key={i}
                      className="calendar-event"
                      style={{ background: ev.color + '22', color: ev.color, cursor: 'pointer' }}
                      onClick={() => onSelectApp(ev.app)}
                      title={ev.label}
                    >
                      {ev.label}
                    </div>
                  ))}
                  {events.length > 3 && (
                    <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)', paddingLeft: 4 }}>
                      +{events.length - 3} more
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Upcoming events list */}
      <div style={{ marginTop: 16 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">Upcoming Events</div>
          </div>
          <div className="card-body">
            {(() => {
              const upcoming = [];
              const monthStart = new Date(viewYear, viewMonth, 1);
              const monthEnd = new Date(viewYear, viewMonth + 1, 0);
              Object.entries(eventMap).forEach(([date, evs]) => {
                const d = new Date(date + 'T00:00:00');
                if (d >= monthStart && d <= monthEnd) {
                  evs.forEach(ev => upcoming.push({ ...ev, date }));
                }
              });
              upcoming.sort((a, b) => new Date(a.date) - new Date(b.date));

              if (upcoming.length === 0) {
                return (
                  <div className="empty-state" style={{ padding: 32 }}>
                    <div className="empty-state-icon">📅</div>
                    <h3>No events this month</h3>
                    <p>Applied dates and reminders will appear here.</p>
                  </div>
                );
              }

              return upcoming.map((ev, i) => (
                <div key={i} className="reminder-item" onClick={() => onSelectApp(ev.app)} style={{ cursor: 'pointer' }}>
                  <div className="reminder-dot" style={{ background: ev.color }} />
                  <div style={{ flex: 1 }}>
                    <div className="reminder-text">{ev.label}</div>
                    <div className="reminder-time">{formatDate(ev.date)}</div>
                  </div>
                  <span style={{ fontSize: '0.72rem', padding: '2px 8px', borderRadius: 99, background: ev.color + '22', color: ev.color }}>
                    {ev.type === 'reminder' ? 'Reminder' : 'Applied'}
                  </span>
                </div>
              ));
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}
