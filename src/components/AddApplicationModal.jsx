import React, { useState } from 'react';
import { X } from 'lucide-react';
import { STAGES, PRIORITIES, WORK_TYPES } from '../data/mockData';

const EMPTY_FORM = {
  company: '', role: '', stage: 'applied', priority: 'medium',
  workType: 'Remote', location: '', salary: '', url: '',
  source: '', appliedDate: new Date().toISOString().split('T')[0],
};

export default function AddApplicationModal({ onClose, onSave, editData }) {
  const [form, setForm] = useState(editData || EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const validate = () => {
    const errs = {};
    if (!form.company.trim()) errs.company = 'Company is required';
    if (!form.role.trim())    errs.role    = 'Role is required';
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave(form);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>{editData ? 'Edit Application' : 'New Application'}</h2>
          <button className="btn btn-ghost btn-icon btn-sm" onClick={onClose}><X size={16} /></button>
        </div>

        <div className="modal-body">
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Company *</label>
              <input
                className="form-input"
                placeholder="e.g. Stripe"
                value={form.company}
                onChange={e => set('company', e.target.value)}
                style={errors.company ? { borderColor: 'var(--rose)' } : {}}
              />
              {errors.company && <span style={{ color: 'var(--rose)', fontSize: '0.75rem' }}>{errors.company}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Role / Position *</label>
              <input
                className="form-input"
                placeholder="e.g. Senior Frontend Engineer"
                value={form.role}
                onChange={e => set('role', e.target.value)}
                style={errors.role ? { borderColor: 'var(--rose)' } : {}}
              />
              {errors.role && <span style={{ color: 'var(--rose)', fontSize: '0.75rem' }}>{errors.role}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Stage</label>
              <select className="form-select" value={form.stage} onChange={e => set('stage', e.target.value)}>
                {STAGES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Priority</label>
              <select className="form-select" value={form.priority} onChange={e => set('priority', e.target.value)}>
                {PRIORITIES.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Work Type</label>
              <select className="form-select" value={form.workType} onChange={e => set('workType', e.target.value)}>
                {WORK_TYPES.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Date Applied</label>
              <input
                className="form-input"
                type="date"
                value={form.appliedDate || ''}
                onChange={e => set('appliedDate', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                className="form-input"
                placeholder="e.g. Remote, NYC"
                value={form.location}
                onChange={e => set('location', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Salary Range</label>
              <input
                className="form-input"
                placeholder="e.g. $120,000 – $150,000"
                value={form.salary}
                onChange={e => set('salary', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Job URL</label>
              <input
                className="form-input"
                placeholder="https://..."
                value={form.url}
                onChange={e => set('url', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Source</label>
              <input
                className="form-input"
                placeholder="e.g. LinkedIn, Referral"
                value={form.source}
                onChange={e => set('source', e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            {editData ? 'Save Changes' : 'Add Application'}
          </button>
        </div>
      </div>
    </div>
  );
}
