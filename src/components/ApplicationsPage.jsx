import React, { useState, useMemo } from 'react';
import { LayoutGrid, List, StickyNote } from 'lucide-react';
import { STAGES, PRIORITIES } from '../data/mockData';
import { getStage, formatDate, daysAgo } from '../utils/helpers';

function StagePill({ stage }) {
  const s = getStage(stage);
  return (
    <span className={`stage-pill ${s.pill}`}>
      <span className={`stage-dot ${s.dot}`} />
      {s.label}
    </span>
  );
}

function PriorityPill({ priority }) {
  const cls = priority === 'high' ? 'priority-high' : priority === 'medium' ? 'priority-medium' : 'priority-low';
  return <span className={`priority-pill ${cls}`}>{priority}</span>;
}

function AppCard({ app, onClick }) {
  const hasNotes = app.notes?.length > 0;
  const workTypeTag = app.workType?.toLowerCase().replace(' ', '');
  return (
    <div className="app-card" onClick={() => onClick(app)}>
      {hasNotes && (
        <div className="note-indicator">
          <StickyNote size={12} />
        </div>
      )}
      <div className="app-card-company">{app.company}</div>
      <div className="app-card-role">{app.role}</div>
      <div className="app-card-tags">
        {app.workType && <span className={`tag tag-${workTypeTag}`}>{app.workType}</span>}
        {app.priority === 'high' && <span className="tag tag-urgent">High Priority</span>}
      </div>
      <div className="app-card-footer">
        <span className="app-card-date">{daysAgo(app.appliedDate || app.updatedDate)}</span>
        <div className={`app-card-priority ${
          app.priority === 'high' ? 'priority-high' : app.priority === 'medium' ? 'priority-medium' : 'priority-low'
        }`} style={{
          width: 8, height: 8, borderRadius: '50%',
          background: app.priority === 'high' ? 'var(--rose)' : app.priority === 'medium' ? 'var(--amber)' : 'var(--emerald)',
        }} />
      </div>
    </div>
  );
}

export default function ApplicationsPage({ applications, searchQuery, onSelectApp }) {
  const [view, setView] = useState('board');
  const [stageFilter, setStageFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const filtered = useMemo(() => {
    return applications.filter(app => {
      if (stageFilter !== 'all' && app.stage !== stageFilter) return false;
      if (priorityFilter !== 'all' && app.priority !== priorityFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return app.company.toLowerCase().includes(q) ||
               app.role.toLowerCase().includes(q) ||
               (app.location || '').toLowerCase().includes(q);
      }
      return true;
    });
  }, [applications, stageFilter, priorityFilter, searchQuery]);

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Applications</h1>
          <p>{applications.length} total · {filtered.length} shown</p>
        </div>
      </div>

      <div className="filter-bar">
        <button className={`filter-chip ${stageFilter === 'all' ? 'active' : ''}`} onClick={() => setStageFilter('all')}>All</button>
        {STAGES.map(s => (
          <button
            key={s.id}
            className={`filter-chip ${stageFilter === s.id ? 'active' : ''}`}
            onClick={() => setStageFilter(s.id)}
            style={stageFilter === s.id ? { borderColor: s.color, color: s.color, background: s.color + '22' } : {}}
          >
            {s.label}
            <span style={{ marginLeft: 4, opacity: 0.7, fontSize: '0.7rem' }}>
              ({applications.filter(a => a.stage === s.id).length})
            </span>
          </button>
        ))}

        <div style={{ marginLeft: 8, display: 'flex', gap: 6, alignItems: 'center' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Priority:</span>
          {['all', 'high', 'medium', 'low'].map(p => (
            <button key={p} className={`filter-chip ${priorityFilter === p ? 'active' : ''}`} onClick={() => setPriorityFilter(p)} style={{ padding: '4px 10px' }}>
              {p === 'all' ? 'All' : p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>

        <div className="view-toggle">
          <button className={`view-btn ${view === 'board' ? 'active' : ''}`} onClick={() => setView('board')} title="Board view">
            <LayoutGrid size={15} />
          </button>
          <button className={`view-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')} title="List view">
            <List size={15} />
          </button>
        </div>
      </div>

      {view === 'board' ? (
        <div className="board">
          {STAGES.map(stage => {
            const stageApps = filtered.filter(a => a.stage === stage.id);
            return (
              <div key={stage.id} className="board-column">
                <div className="board-col-header">
                  <span className={`stage-dot ${stage.dot}`} />
                  {stage.label}
                  <span className="board-col-count">{stageApps.length}</span>
                </div>
                <div className="board-col-body">
                  {stageApps.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '24px 12px', color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                      No applications
                    </div>
                  ) : (
                    stageApps.map(app => (
                      <AppCard key={app.id} app={app} onClick={onSelectApp} />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card">
          <div className="list-header">
            <div>Company</div>
            <div>Role</div>
            <div>Stage</div>
            <div>Priority</div>
            <div>Applied</div>
            <div>Updated</div>
          </div>
          <div className="list-view">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <h3>No results</h3>
                <p>Try adjusting your filters or search query.</p>
              </div>
            ) : (
              filtered.map(app => (
                <div key={app.id} className="list-row" onClick={() => onSelectApp(app)}>
                  <div className="company-name">{app.company}</div>
                  <div className="role-name">{app.role}</div>
                  <div><StagePill stage={app.stage} /></div>
                  <div><PriorityPill priority={app.priority} /></div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{daysAgo(app.appliedDate)}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{daysAgo(app.updatedDate)}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
