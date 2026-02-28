import React from 'react';
import { Briefcase, TrendingUp, MessageSquare, Award, Bell, ArrowRight } from 'lucide-react';
import { computeStats, getUpcomingReminders, formatDate, daysAgo, getStage } from '../utils/helpers';
import { STAGES } from '../data/mockData';

function StatCard({ value, label, icon: Icon, color, suffix = '' }) {
  return (
    <div className={`stat-card ${color}`}>
      <div className={`stat-icon ${color}`}><Icon size={18} /></div>
      <div className="stat-value">{value}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Dashboard({ applications, onSelectApp, onAddNew }) {
  const stats = computeStats(applications);
  const upcoming = getUpcomingReminders(applications, 30);

  const recentApps = [...applications]
    .filter(a => a.appliedDate)
    .sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate))
    .slice(0, 5);

  const activeApps = applications.filter(a => ['applied', 'interview'].includes(a.stage));

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Dashboard</h1>
          <p>Here's your job search at a glance</p>
        </div>
        <button className="btn btn-primary" onClick={onAddNew}>+ New Application</button>
      </div>

      <div className="stats-grid">
        <StatCard value={stats.total}        label="Total Applications"  icon={Briefcase}     color="sky"     />
        <StatCard value={stats.interviews}   label="Active Interviews"   icon={MessageSquare} color="violet"  />
        <StatCard value={stats.responseRate} label="Response Rate"       icon={TrendingUp}    color="emerald" suffix="%" />
        <StatCard value={stats.offers}       label="Offers"              icon={Award}         color="amber"   />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
        {/* Pipeline overview */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Pipeline Overview</div>
          </div>
          <div className="card-body">
            {STAGES.map(stage => {
              const count = applications.filter(a => a.stage === stage.id).length;
              const pct = stats.total > 0 ? (count / stats.total) * 100 : 0;
              return (
                <div key={stage.id} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 600, color: stage.color }}>{stage.label}</span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{count}</span>
                  </div>
                  <div style={{ height: 6, background: 'var(--bg-elevated)', borderRadius: 99, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${pct}%`,
                      background: stage.color,
                      borderRadius: 99,
                      transition: 'width 600ms cubic-bezier(0.4, 0, 0.2, 1)',
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming reminders */}
        <div className="card">
          <div className="card-header">
            <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Bell size={15} style={{ color: 'var(--amber)' }} /> Upcoming
            </div>
            {upcoming.length > 0 && (
              <span style={{ fontSize: '0.73rem', background: 'var(--amber-dim)', color: 'var(--amber)', padding: '2px 8px', borderRadius: 99 }}>
                {upcoming.length}
              </span>
            )}
          </div>
          <div className="card-body" style={{ padding: '12px 20px' }}>
            {upcoming.length === 0 ? (
              <div className="empty-state" style={{ padding: '24px 0' }}>
                <div className="empty-state-icon" style={{ width: 40, height: 40, fontSize: 18 }}>🔔</div>
                <p>No upcoming reminders</p>
              </div>
            ) : (
              upcoming.slice(0, 6).map(r => {
                const app = applications.find(a => a.id === r.appId);
                const s = app ? getStage(app.stage) : null;
                return (
                  <div key={r.id} className="reminder-item" onClick={() => app && onSelectApp(app)} style={{ cursor: 'pointer' }}>
                    <div className="reminder-dot" style={{ background: s?.color || 'var(--sky)' }} />
                    <div>
                      <div className="reminder-text">{r.text}</div>
                      <div className="reminder-sub">{r.company} · {r.role}</div>
                      <div className="reminder-time">{formatDate(r.date)}</div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">Recent Activity</div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Latest applications</span>
          </div>
          {recentApps.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <h3>No applications yet</h3>
              <p>Start tracking your job applications</p>
              <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={onAddNew}>Add First Application</button>
            </div>
          ) : (
            <div>
              {recentApps.map(app => {
                const stage = getStage(app.stage);
                return (
                  <div
                    key={app.id}
                    className="list-row"
                    onClick={() => onSelectApp(app)}
                    style={{ gridTemplateColumns: '2fr 2fr 1.5fr 1fr auto' }}
                  >
                    <div style={{ fontWeight: 600 }}>{app.company}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{app.role}</div>
                    <div>
                      <span className={`stage-pill ${stage.pill}`}>
                        <span className={`stage-dot ${stage.dot}`} />
                        {stage.label}
                      </span>
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{daysAgo(app.appliedDate)}</div>
                    <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
