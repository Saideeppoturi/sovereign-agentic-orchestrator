'use client';
import { motion } from 'framer-motion';
import {
  Bot, Zap, TicketCheck, Clock, Brain, FileCheck, ShieldCheck, TrendingUp,
  ArrowUpRight, ArrowDownRight, Activity,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from 'recharts';
import {
  dashboardKPIs, incidentResolutionTrend, ticketVolumeTrend,
  agentPerformanceData, agentFleet, liveLogEntries,
} from '@/data/mockData';

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const kpiCards = [
  {
    label: 'Active Agents',
    value: `${dashboardKPIs.activeAgents.value}/${dashboardKPIs.activeAgents.total}`,
    change: dashboardKPIs.activeAgents.change,
    period: dashboardKPIs.activeAgents.period,
    icon: Bot, variant: 'accent', positive: true,
  },
  {
    label: 'Incident Resolution',
    value: dashboardKPIs.incidentResolution.value,
    change: dashboardKPIs.incidentResolution.change,
    period: dashboardKPIs.incidentResolution.period,
    icon: Zap, variant: 'success', positive: true,
    sublabel: `Target: ${dashboardKPIs.incidentResolution.target}`,
  },
  {
    label: 'L1/L2 Ticket Reduction',
    value: dashboardKPIs.ticketReduction.value,
    change: dashboardKPIs.ticketReduction.change,
    period: dashboardKPIs.ticketReduction.period,
    icon: TicketCheck, variant: 'sovereign', positive: true,
    sublabel: `Target: ${dashboardKPIs.ticketReduction.target}`,
  },
  {
    label: 'Avg Processing Time',
    value: dashboardKPIs.avgProcessingTime.value,
    change: dashboardKPIs.avgProcessingTime.change,
    period: dashboardKPIs.avgProcessingTime.period,
    icon: Clock, variant: 'warning', positive: true,
    sublabel: `Was: ${dashboardKPIs.avgProcessingTime.baseline}`,
  },
  {
    label: 'Autonomous Decisions',
    value: dashboardKPIs.autonomousDecisions.value,
    change: dashboardKPIs.autonomousDecisions.change,
    period: dashboardKPIs.autonomousDecisions.period,
    icon: Brain, variant: 'accent', positive: true,
    sublabel: `Target: ${dashboardKPIs.autonomousDecisions.target}`,
  },
  {
    label: 'Proposal Draft Speed',
    value: dashboardKPIs.proposalDraftTime.value,
    change: dashboardKPIs.proposalDraftTime.change,
    period: dashboardKPIs.proposalDraftTime.period,
    icon: FileCheck, variant: 'success', positive: true,
    sublabel: 'Reduction vs manual',
  },
  {
    label: 'Data Accuracy',
    value: dashboardKPIs.dataAccuracy.value,
    change: dashboardKPIs.dataAccuracy.change,
    period: dashboardKPIs.dataAccuracy.period,
    icon: ShieldCheck, variant: 'sovereign', positive: true,
  },
  {
    label: 'Sovereign Compliance',
    value: dashboardKPIs.sovereignCompliance.value,
    change: dashboardKPIs.sovereignCompliance.change,
    period: dashboardKPIs.sovereignCompliance.period,
    icon: ShieldCheck, variant: 'success', positive: true,
  },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-elevated)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-md)',
      padding: '10px 14px',
      fontSize: '12px',
    }}>
      <div style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  );
};

const radarData = agentPerformanceData.map(a => ({
  agent: a.name.substring(0, 8),
  accuracy: a.accuracy,
  speed: Math.max(0, 100 - a.latency * 10),
  volume: Math.min(100, (a.tasks / 350)),
  costEff: Math.max(0, 100 - a.cost),
}));

export default function DashboardPage() {
  return (
    <div>
      {/* KPI Grid */}
      <div className="page-section">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-lg)' }}>
          {kpiCards.map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                className={`card kpi-card ${kpi.variant}`}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={fadeIn}
              >
                <div className={`kpi-icon ${kpi.variant}`}>
                  <Icon size={20} />
                </div>
                <div className="card-title" style={{ marginBottom: 6 }}>{kpi.label}</div>
                <div className="card-value">{kpi.value}</div>
                {kpi.sublabel && (
                  <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 4 }}>
                    {kpi.sublabel}
                  </div>
                )}
                <div className={`card-change ${kpi.positive ? 'positive' : 'negative'}`}>
                  {kpi.positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {kpi.change} {kpi.period}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Charts Row */}
      <div className="page-section">
        <div className="grid-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {/* Incident Resolution Trend */}
          <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <div className="card-header">
              <div className="card-title">End-to-End Resolution Rate</div>
              <span className="badge badge-success">Target: 75%</span>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={incidentResolutionTrend}>
                  <defs>
                    <linearGradient id="resGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,128,255,0.08)" />
                  <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="resolved" stroke="#6366f1" fill="url(#resGrad)" strokeWidth={2.5} name="Resolution %" dot={{ fill: '#6366f1', r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Ticket Volume */}
          <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <div className="card-header">
              <div className="card-title">Ticket Volume Breakdown</div>
              <span className="badge badge-sovereign">L1/L2 Reducing</span>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ticketVolumeTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,128,255,0.08)" />
                  <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="l1" fill="#ef4444" name="Level 1" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="l2" fill="#f59e0b" name="Level 2" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="l3" fill="#3b82f6" name="Level 3" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="automated" fill="#10b981" name="Automated" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Agent Performance + Live Feed */}
      <div className="page-section">
        <div className="grid-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {/* Radar */}
          <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <div className="card-header">
              <div className="card-title">Agent Performance Radar</div>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(99,128,255,0.12)" />
                  <PolarAngleAxis dataKey="agent" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                  <PolarRadiusAxis tick={false} axisLine={false} />
                  <Radar name="Accuracy" dataKey="accuracy" stroke="#6366f1" fill="#6366f1" fillOpacity={0.15} />
                  <Radar name="Speed" dataKey="speed" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.1} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Live Log Feed */}
          <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            <div className="card-header">
              <div className="card-title">Live Agent Feed</div>
              <div className="flex-gap-sm">
                <Activity size={14} style={{ color: 'var(--color-success)' }} />
                <span style={{ fontSize: 11, color: 'var(--color-success)', fontWeight: 600 }}>LIVE</span>
              </div>
            </div>
            <div className="console-log" style={{ maxHeight: 260 }}>
              {liveLogEntries.slice(0, 10).map((entry, i) => (
                <div key={i} className="log-entry">
                  <span className="log-time">{entry.time}</span>
                  <span className={`log-level ${entry.level}`}>{entry.level.toUpperCase()}</span>
                  <span className="log-message">
                    <span style={{ color: 'var(--accent-secondary)', fontWeight: 500 }}>[{entry.agent}]</span>{' '}
                    {entry.message}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Agent Fleet Status Table */}
      <motion.div className="page-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">Agent Fleet Status</div>
            <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
              {agentFleet.filter(a => a.status === 'active').length} active · {agentFleet.length} total
            </span>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Agent</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Region</th>
                  <th>Tasks</th>
                  <th>Latency</th>
                  <th>Uptime</th>
                  <th>Deviations</th>
                </tr>
              </thead>
              <tbody>
                {agentFleet.map(agent => (
                  <tr key={agent.id}>
                    <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{agent.name}</td>
                    <td>{agent.type}</td>
                    <td>
                      <span className="flex-gap-sm">
                        <span className={`status-dot ${agent.status === 'active' ? 'active' : agent.status === 'warning' ? 'warning' : 'idle'}`} />
                        <span style={{ textTransform: 'capitalize' }}>{agent.status}</span>
                      </span>
                    </td>
                    <td><span className="badge badge-sovereign">{agent.sovereignRegion}</span></td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{agent.tasksCompleted.toLocaleString()}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{agent.avgLatency}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{agent.uptime}</td>
                    <td>
                      {agent.deviations === 0 ? (
                        <span className="badge badge-success">0</span>
                      ) : (
                        <span className="badge badge-warning">{agent.deviations}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
