import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line, CartesianGrid,
} from 'recharts';
import { computeStats } from '../utils/helpers';
import { STAGES } from '../data/mockData';

const RADIAN = Math.PI / 180;

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-elevated)', border: '1px solid var(--border)',
      borderRadius: 8, padding: '10px 14px', fontSize: '0.82rem',
    }}>
      <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, fontWeight: 600 }}>
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  );
};

export default function StatsPage({ applications }) {
  const stats = computeStats(applications);

  const sourceData = (() => {
    const map = {};
    applications.forEach(a => {
      const src = a.source || 'Unknown';
      map[src] = (map[src] || 0) + 1;
    });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  })();

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Analytics</h1>
          <p>Deep dive into your job search performance</p>
        </div>
      </div>

      {/* KPI row */}
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Applications', value: stats.total, color: 'var(--sky)' },
          { label: 'Response Rate', value: `${stats.responseRate}%`, color: 'var(--emerald)' },
          { label: 'Offer Rate', value: `${stats.offerRate}%`, color: 'var(--amber)' },
          { label: 'Rejections', value: stats.rejected, color: 'var(--rose)' },
        ].map(kpi => (
          <div key={kpi.label} className="stat-card" style={{ textAlign: 'left' }}>
            <div className="stat-value" style={{ color: kpi.color }}>{kpi.value}</div>
            <div className="stat-label">{kpi.label}</div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        {/* Stage distribution */}
        <div className="card">
          <div className="card-header"><div className="card-title">Stage Distribution</div></div>
          <div className="card-body chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.byStage.filter(s => s.value > 0)}
                  cx="50%" cy="50%"
                  innerRadius={55} outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                  nameKey="name"
                >
                  {stats.byStage.filter(s => s.value > 0).map((entry, i) => (
                    <Cell key={i} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  formatter={(value) => <span style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly applications */}
        <div className="card">
          <div className="card-header"><div className="card-title">Applications Over Time</div></div>
          <div className="card-body chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.weeklyData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="week" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--bg-hover)' }} />
                <Bar dataKey="applications" name="Applications" fill="var(--sky)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Source breakdown */}
        <div className="card">
          <div className="card-header"><div className="card-title">Application Sources</div></div>
          <div className="card-body chart-container">
            {sourceData.length === 0 ? (
              <div className="empty-state"><p>No source data yet</p></div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sourceData} layout="vertical" margin={{ top: 5, right: 16, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                  <XAxis type="number" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <YAxis dataKey="name" type="category" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} width={80} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--bg-hover)' }} />
                  <Bar dataKey="value" name="Applications" fill="var(--violet)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Stage funnel */}
        <div className="card">
          <div className="card-header"><div className="card-title">Conversion Funnel</div></div>
          <div className="card-body">
            {STAGES.filter(s => s.id !== 'wishlist').map((stage, i, arr) => {
              const count = applications.filter(a => a.stage === stage.id).length;
              const total = applications.filter(a => a.stage !== 'wishlist').length;
              const width = total > 0 ? Math.max((count / total) * 100, 4) : 4;
              return (
                <div key={stage.id} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 600, color: stage.color }}>{stage.label}</span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{count} ({total > 0 ? Math.round((count / total) * 100) : 0}%)</span>
                  </div>
                  <div style={{ height: 8, background: 'var(--bg-elevated)', borderRadius: 99, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', width: `${width}%`, background: stage.color,
                      borderRadius: 99, transition: 'width 600ms ease',
                    }} />
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop: 16, padding: '12px 16px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Interview Rate</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--violet)' }}>{stats.responseRate}%</div>
              </div>
              <div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Offer Rate</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--emerald)' }}>{stats.offerRate}%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
