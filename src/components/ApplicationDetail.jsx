import React, { useState } from 'react';
import { X, ExternalLink, Edit2, Trash2, Plus, Check, Clock, ChevronDown } from 'lucide-react';
import { getStage, formatDate, formatDateShort } from '../utils/helpers';
import { STAGES } from '../data/mockData';

function StagePill({ stage }) {
  const s = getStage(stage);
  return (
    <span className={`stage-pill ${s.pill}`}>
      <span className={`stage-dot ${s.dot}`} />
      {s.label}
    </span>
  );
}

export default function ApplicationDetail({ app, onClose, onEdit, onDelete, onStageChange, onAddNote, onDeleteNote, onAddReminder, onToggleReminder, onDeleteReminder }) {
  const [noteText, setNoteText] = useState('');
  const [reminderText, setReminderText] = useState('');
  const [reminderDate, setReminderDate] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  const handleAddNote = () => {
    if (!noteText.trim()) return;
    onAddNote(app.id, noteText.trim());
    setNoteText('');
  };

  const handleAddReminder = () => {
    if (!reminderText.trim() || !reminderDate) return;
    onAddReminder(app.id, { text: reminderText.trim(), date: reminderDate });
    setReminderText('');
    setReminderDate('');
  };

  const stage = getStage(app.stage);

  const TABS = ['overview', 'notes', 'reminders', 'timeline'];

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-wide">
        <div className="modal-header">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <h2 style={{ fontSize: '1.2rem' }}>{app.company}</h2>
              <StagePill stage={app.stage} />
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{app.role}</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {app.url && (
              <a href={app.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-icon btn-sm">
                <ExternalLink size={15} />
              </a>
            )}
            <button className="btn btn-ghost btn-icon btn-sm" onClick={() => onEdit(app)}><Edit2 size={15} /></button>
            <button className="btn btn-danger btn-icon btn-sm" onClick={() => { onDelete(app.id); onClose(); }}><Trash2 size={15} /></button>
            <button className="btn btn-ghost btn-icon btn-sm" onClick={onClose}><X size={16} /></button>
          </div>
        </div>

        {/* Stage changer */}
        <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {STAGES.map(s => (
            <button
              key={s.id}
              className={`filter-chip ${app.stage === s.id ? 'active' : ''}`}
              onClick={() => onStageChange(app.id, s.id)}
              style={app.stage === s.id ? { borderColor: s.color, color: s.color, background: s.color + '22' } : {}}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', padding: '0 24px' }}>
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '10px 16px',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 600,
                fontFamily: 'var(--font-body)',
                color: activeTab === tab ? 'var(--sky)' : 'var(--text-secondary)',
                borderBottom: activeTab === tab ? '2px solid var(--sky)' : '2px solid transparent',
                marginBottom: '-1px',
                transition: 'color 150ms',
                textTransform: 'capitalize',
              }}
            >
              {tab}
              {tab === 'notes' && app.notes?.length > 0 && (
                <span style={{ marginLeft: 5, background: 'var(--sky-dim)', color: 'var(--sky)', fontSize: '0.7rem', padding: '1px 6px', borderRadius: 99 }}>
                  {app.notes.length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="modal-body" style={{ minHeight: 260 }}>
          {activeTab === 'overview' && (
            <div>
              <div className="detail-section">
                <div className="detail-section-title">Details</div>
                <div className="detail-grid">
                  <div>
                    <div className="detail-item-label">Location</div>
                    <div className="detail-item-value">{app.location || '—'}</div>
                  </div>
                  <div>
                    <div className="detail-item-label">Work Type</div>
                    <div className="detail-item-value">{app.workType || '—'}</div>
                  </div>
                  <div>
                    <div className="detail-item-label">Salary</div>
                    <div className="detail-item-value">{app.salary || '—'}</div>
                  </div>
                  <div>
                    <div className="detail-item-label">Source</div>
                    <div className="detail-item-value">{app.source || '—'}</div>
                  </div>
                  <div>
                    <div className="detail-item-label">Applied On</div>
                    <div className="detail-item-value">{formatDate(app.appliedDate)}</div>
                  </div>
                  <div>
                    <div className="detail-item-label">Last Updated</div>
                    <div className="detail-item-value">{formatDate(app.updatedDate)}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notes' && (
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <input
                  className="form-input"
                  placeholder="Add a note..."
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAddNote()}
                  style={{ flex: 1 }}
                />
                <button className="btn btn-primary btn-sm" onClick={handleAddNote}>
                  <Plus size={14} /> Add
                </button>
              </div>

              {app.notes?.length === 0 && (
                <div className="empty-state" style={{ padding: 32 }}>
                  <div className="empty-state-icon">📝</div>
                  <h3>No notes yet</h3>
                  <p>Add notes about your interviews, contacts, or anything relevant.</p>
                </div>
              )}

              <div className="notes-list">
                {[...(app.notes || [])].reverse().map(note => (
                  <div key={note.id} className="note-item">
                    <div className="note-item-header">
                      <span className="note-item-date">{formatDate(note.date)}</span>
                      <button
                        className="btn btn-ghost btn-icon btn-sm"
                        onClick={() => onDeleteNote(app.id, note.id)}
                        style={{ padding: 3 }}
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <div className="note-item-text">{note.text}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reminders' && (
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                <input
                  className="form-input"
                  placeholder="Reminder text..."
                  value={reminderText}
                  onChange={e => setReminderText(e.target.value)}
                  style={{ flex: 2, minWidth: 150 }}
                />
                <input
                  className="form-input"
                  type="date"
                  value={reminderDate}
                  onChange={e => setReminderDate(e.target.value)}
                  style={{ flex: 1, minWidth: 120 }}
                />
                <button className="btn btn-primary btn-sm" onClick={handleAddReminder}>
                  <Plus size={14} /> Add
                </button>
              </div>

              {app.reminders?.length === 0 && (
                <div className="empty-state" style={{ padding: 32 }}>
                  <div className="empty-state-icon">🔔</div>
                  <h3>No reminders</h3>
                  <p>Set reminders for interviews, follow-ups, and deadlines.</p>
                </div>
              )}

              {[...(app.reminders || [])].map(r => (
                <div key={r.id} className="reminder-item">
                  <button
                    onClick={() => onToggleReminder(app.id, r.id)}
                    style={{
                      width: 18, height: 18, borderRadius: 4, border: '2px solid',
                      borderColor: r.done ? 'var(--emerald)' : 'var(--border-light)',
                      background: r.done ? 'var(--emerald)' : 'transparent',
                      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, marginTop: 4,
                    }}
                  >
                    {r.done && <Check size={11} color="#fff" />}
                  </button>
                  <div style={{ flex: 1 }}>
                    <div className="reminder-text" style={r.done ? { textDecoration: 'line-through', color: 'var(--text-muted)' } : {}}>
                      {r.text}
                    </div>
                    <div className="reminder-time">
                      <Clock size={11} style={{ display: 'inline', marginRight: 3, verticalAlign: 'middle' }} />
                      {formatDate(r.date)}
                    </div>
                  </div>
                  <button className="btn btn-ghost btn-icon btn-sm" onClick={() => onDeleteReminder(app.id, r.id)} style={{ padding: 3 }}>
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'timeline' && (
            <div>
              {app.timeline?.length === 0 && (
                <div className="empty-state" style={{ padding: 32 }}>
                  <div className="empty-state-icon">📅</div>
                  <h3>No timeline events</h3>
                  <p>Timeline events are added automatically as you update the stage.</p>
                </div>
              )}
              <div className="timeline">
                {[...(app.timeline || [])].reverse().map(event => {
                  const s = getStage(event.stage);
                  return (
                    <div key={event.id} className="timeline-item">
                      <div className="timeline-dot" style={{ background: s.color }} />
                      <div className="timeline-content">
                        <div className="timeline-event">{event.event}</div>
                        <div className="timeline-date">{formatDate(event.date)}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
