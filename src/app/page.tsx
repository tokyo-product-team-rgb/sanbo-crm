"use client";
import { useState, useEffect, useCallback, useMemo } from "react";
import {
  contacts as initialContacts, fund, pipelineDeals, dataroomDocs, tasks as initialTasks,
  communications, teamMembers, sideLetters, closeProcesses, dataroomFolders,
  PIPELINE_STAGES, Contact, PipelineDeal, Task, DataroomDoc, Communication
} from "@/data/mockData";

// Icons as inline SVGs
const Icons = {
  Home: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Pipeline: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  Dataroom: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>,
  Contacts: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4-4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
  More: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>,
  Search: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Check: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Clock: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Alert: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  ChevronRight: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
  Star: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  X: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  ArrowLeft: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
};

const fmt = (n: number) => {
  if (n >= 1e9) return `$${(n/1e9).toFixed(1)}B`;
  if (n >= 1e6) return `$${(n/1e6).toFixed(0)}M`;
  if (n >= 1e3) return `$${(n/1e3).toFixed(0)}K`;
  return `$${n}`;
};

const pct = (n: number, d: number) => d === 0 ? 0 : Math.round((n / d) * 100);

const stageColor: Record<string, string> = {
  'Prospect': 'bg-gray-500/20 text-gray-400',
  'Intro': 'bg-blue-500/20 text-blue-400',
  'Meeting': 'bg-cyan-500/20 text-cyan-400',
  'DD': 'bg-amber-500/20 text-amber-400',
  'Soft Circle': 'bg-violet-500/20 text-violet-400',
  'Hard Circle': 'bg-teal-500/20 text-teal-400',
  'Committed': 'bg-emerald-500/20 text-emerald-400',
  'Closed': 'bg-green-500/20 text-green-300',
};

const priorityColor: Record<string, string> = {
  'High': 'bg-rose-500/20 text-rose-400',
  'Medium': 'bg-amber-500/20 text-amber-400',
  'Low': 'bg-blue-500/20 text-blue-400',
};

// ============ MAIN APP ============
export default function App() {
  const [tab, setTab] = useState('home');
  const [subPage, setSubPage] = useState<string | null>(null);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<DataroomDoc | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [dragDeal, setDragDeal] = useState<string | null>(null);
  const [deals, setDeals] = useState(pipelineDeals);
  const [taskList, setTaskList] = useState(initialTasks);
  const [moreSection, setMoreSection] = useState<string | null>(null);

  const totalPipeline = useMemo(() => deals.reduce((s, d) => s + d.amount, 0), [deals]);
  const contactMap = useMemo(() => {
    const m: Record<string, Contact> = {};
    initialContacts.forEach(c => m[c.id] = c);
    return m;
  }, []);

  // ============ TAB BAR ============
  const TabBar = () => (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center px-2 py-1 border-t border-[rgba(59,130,246,0.15)]" style={{ background: 'rgba(10,14,26,0.95)', backdropFilter: 'blur(20px)' }}>
      {[
        { id: 'home', label: 'Home', icon: <Icons.Home /> },
        { id: 'pipeline', label: 'Pipeline', icon: <Icons.Pipeline /> },
        { id: 'dataroom', label: 'Dataroom', icon: <Icons.Dataroom /> },
        { id: 'contacts', label: 'Contacts', icon: <Icons.Contacts /> },
        { id: 'more', label: 'More', icon: <Icons.More /> },
      ].map(t => (
        <button key={t.id} onClick={() => { setTab(t.id); setSubPage(null); setSelectedContact(null); setSelectedDoc(null); setMoreSection(null); }}
          className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-all ${tab === t.id ? 'tab-active' : 'text-gray-500'}`}>
          {t.icon}
          <span className="text-[10px] font-medium">{t.label}</span>
        </button>
      ))}
    </div>
  );

  // ============ HEADER ============
  const Header = ({ title, back }: { title: string; back?: () => void }) => (
    <div className="sticky top-0 z-40 flex items-center gap-3 px-4 py-3 border-b border-[rgba(59,130,246,0.1)]" style={{ background: 'rgba(10,14,26,0.9)', backdropFilter: 'blur(20px)' }}>
      {back && <button onClick={back} className="text-gray-400 hover:text-white"><Icons.ArrowLeft /></button>}
      <h1 className="text-lg font-semibold text-white flex-1">{title}</h1>
    </div>
  );

  // ============ HOME DASHBOARD ============
  const HomePage = () => {
    const totalRaised = fund.softCircle + fund.hardCircle + fund.committed + fund.closed;
    const pctRaised = pct(totalRaised, fund.target);
    const recentActivities = initialContacts.flatMap(c => c.activities.map(a => ({ ...a, contactName: c.name }))).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
    const highIntentContacts = initialContacts.filter(c => c.intentScore >= 70).sort((a, b) => b.intentScore - a.intentScore).slice(0, 5);
    const reengagementAlerts = initialContacts.filter(c => c.engagementScore < 40 && c.commitmentAmount && c.commitmentAmount > 20000000);
    const urgentTasks = taskList.filter(t => t.priority === 'High' && t.status !== 'Done').slice(0, 4);

    return (
      <div className="pb-20 animate-fade-in">
        <Header title="Sanbo Fund I" />
        <div className="px-4 py-4 space-y-4">
          {/* Fund Thermometer */}
          <div className="glass-card p-4">
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-sm text-gray-400">Capital Formation</span>
              <span className="text-2xl font-bold text-white">{fmt(totalRaised)} <span className="text-sm text-gray-400">/ {fmt(fund.target)}</span></span>
            </div>
            <div className="w-full h-3 bg-[var(--navy-700)] rounded-full overflow-hidden mb-3">
              <div className="thermometer-fill h-full rounded-full" style={{ width: `${Math.min(pctRaised, 100)}%` }} />
            </div>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div><div className="text-violet-400 font-semibold">{fmt(fund.softCircle)}</div><div className="text-gray-500">Soft</div></div>
              <div><div className="text-teal-400 font-semibold">{fmt(fund.hardCircle)}</div><div className="text-gray-500">Hard</div></div>
              <div><div className="text-emerald-400 font-semibold">{fmt(fund.committed)}</div><div className="text-gray-500">Committed</div></div>
              <div><div className="text-green-300 font-semibold">{fmt(fund.closed)}</div><div className="text-gray-500">Closed</div></div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Active LPs', value: initialContacts.length, color: 'text-blue-400' },
              { label: 'Pipeline', value: fmt(totalPipeline), color: 'text-teal-400' },
              { label: 'Tasks Due', value: urgentTasks.length, color: 'text-amber-400' },
            ].map((s, i) => (
              <div key={i} className="glass-card p-3 text-center">
                <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-[10px] text-gray-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Intent Signals */}
          {highIntentContacts.length > 0 && (
            <div className="glass-card p-4">
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" /> High Intent Prospects
              </h3>
              {highIntentContacts.map(c => (
                <button key={c.id} onClick={() => { setSelectedContact(c); setTab('contacts'); }}
                  className="w-full flex items-center justify-between py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0 hover:bg-white/[0.02] transition-colors text-left">
                  <div>
                    <div className="text-sm text-white font-medium">{c.name}</div>
                    <div className="text-xs text-gray-500">{c.firm} · {fmt(c.commitmentAmount || 0)}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs font-mono text-emerald-400">{c.intentScore}%</div>
                    <Icons.ChevronRight />
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Re-engagement Alerts */}
          {reengagementAlerts.length > 0 && (
            <div className="glass-card p-4 border-amber-500/20">
              <h3 className="text-sm font-semibold text-amber-400 mb-3 flex items-center gap-2"><Icons.Alert /> Re-engagement Needed</h3>
              {reengagementAlerts.map(c => (
                <div key={c.id} className="flex items-center justify-between py-2 text-sm">
                  <div><span className="text-white">{c.name}</span> <span className="text-gray-500">· {c.firm}</span></div>
                  <span className="badge bg-amber-500/20 text-amber-400">Score: {c.engagementScore}</span>
                </div>
              ))}
            </div>
          )}

          {/* Urgent Tasks */}
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Urgent Tasks</h3>
            {urgentTasks.map(t => (
              <div key={t.id} className="flex items-start gap-3 py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
                <button onClick={() => setTaskList(prev => prev.map(p => p.id === t.id ? { ...p, status: 'Done' } : p))}
                  className="mt-0.5 w-4 h-4 rounded border border-gray-600 flex-shrink-0 hover:border-blue-400 transition-colors" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white">{t.title}</div>
                  <div className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                    <Icons.Clock /> {t.dueDate} · {t.assignee}
                  </div>
                </div>
                <span className={`badge ${priorityColor[t.priority]}`}>{t.priority}</span>
              </div>
            ))}
          </div>

          {/* Engagement Feed */}
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Recent Activity</h3>
            {recentActivities.map((a, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
                <div className="w-8 h-8 rounded-full bg-[var(--navy-700)] flex items-center justify-center text-xs font-medium text-blue-400 flex-shrink-0">
                  {a.type === 'Meeting' ? '📅' : a.type === 'Call' ? '📞' : '📧'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white">{a.contactName}</div>
                  <div className="text-xs text-gray-400 truncate">{a.description}</div>
                  <div className="text-[10px] text-gray-600 mt-0.5">{a.date}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Dataroom Engagement */}
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Dataroom Hot Docs</h3>
            {dataroomDocs.sort((a, b) => b.views - a.views).slice(0, 5).map(d => (
              <div key={d.id} className="flex items-center justify-between py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white truncate">{d.name}</div>
                  <div className="text-xs text-gray-500">{d.views} views · avg {Math.round(d.avgTimeSpent / 60)}min</div>
                </div>
                <div className="w-16 h-2 bg-[var(--navy-700)] rounded-full overflow-hidden ml-3">
                  <div className="h-full rounded-full bg-gradient-to-r from-teal-500 to-blue-500" style={{ width: `${Math.min(d.views, 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ============ PIPELINE (KANBAN) ============
  const PipelinePage = () => {
    const dealsByStage = useMemo(() => {
      const m: Record<string, PipelineDeal[]> = {};
      PIPELINE_STAGES.forEach(s => m[s] = []);
      deals.forEach(d => { if (m[d.stage]) m[d.stage].push(d); });
      return m;
    }, [deals]);

    const handleDragStart = (dealId: string) => setDragDeal(dealId);
    const handleDrop = (stage: string) => {
      if (dragDeal) {
        setDeals(prev => prev.map(d => d.id === dragDeal ? { ...d, stage } : d));
        setDragDeal(null);
      }
    };

    return (
      <div className="pb-20 animate-fade-in">
        <Header title="Pipeline" />
        {/* Summary bar */}
        <div className="px-4 py-3 flex gap-3 overflow-x-auto">
          {PIPELINE_STAGES.map(stage => {
            const stageDeals = dealsByStage[stage] || [];
            const total = stageDeals.reduce((s, d) => s + d.amount, 0);
            return (
              <div key={stage} className="flex-shrink-0 text-center">
                <div className="text-[10px] text-gray-500">{stage}</div>
                <div className="text-xs font-bold text-white">{fmt(total)}</div>
                <div className="text-[10px] text-gray-600">{stageDeals.length}</div>
              </div>
            );
          })}
        </div>
        {/* Kanban */}
        <div className="px-4 flex gap-3 overflow-x-auto pb-4" style={{ scrollSnapType: 'x mandatory' }}>
          {PIPELINE_STAGES.map(stage => (
            <div key={stage} className="flex-shrink-0 w-[280px]" style={{ scrollSnapAlign: 'start' }}
              onDragOver={e => { e.preventDefault(); e.currentTarget.classList.add('drag-over'); }}
              onDragLeave={e => e.currentTarget.classList.remove('drag-over')}
              onDrop={e => { e.currentTarget.classList.remove('drag-over'); handleDrop(stage); }}>
              <div className="flex items-center gap-2 mb-2 px-1">
                <span className={`badge ${stageColor[stage]}`}>{stage}</span>
                <span className="text-xs text-gray-500">{(dealsByStage[stage] || []).length}</span>
              </div>
              <div className="kanban-col space-y-2 rounded-lg p-2 bg-[var(--navy-900)]/50">
                {(dealsByStage[stage] || []).map(deal => {
                  const contact = contactMap[deal.contactId];
                  return (
                    <div key={deal.id} draggable onDragStart={() => handleDragStart(deal.id)}
                      className="glass-card p-3 cursor-grab active:cursor-grabbing hover:border-blue-500/30 transition-all">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-medium text-white">{contact?.name || 'Unknown'}</span>
                        <span className="text-xs font-mono text-teal-400">{fmt(deal.amount)}</span>
                      </div>
                      <div className="text-xs text-gray-500">{contact?.firm}</div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="text-[10px] text-gray-600">{deal.lastActivity}</div>
                        <div className="flex items-center gap-1">
                          {contact && contact.intentScore >= 70 && <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />}
                          <span className="text-[10px] text-gray-500">{deal.probability}%</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ============ DATAROOM ============
  const DataroomPage = () => {
    const [folder, setFolder] = useState<string | null>(null);
    const filteredDocs = folder ? dataroomDocs.filter(d => d.folder === folder) : dataroomDocs;

    if (selectedDoc) {
      return (
        <div className="pb-20 animate-fade-in">
          <Header title={selectedDoc.name} back={() => setSelectedDoc(null)} />
          <div className="px-4 py-4 space-y-4">
            <div className="glass-card p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-gray-500">Type:</span> <span className="text-white">{selectedDoc.type}</span></div>
                <div><span className="text-gray-500">Size:</span> <span className="text-white">{selectedDoc.size}</span></div>
                <div><span className="text-gray-500">Views:</span> <span className="text-white">{selectedDoc.views}</span></div>
                <div><span className="text-gray-500">Avg Time:</span> <span className="text-white">{Math.round(selectedDoc.avgTimeSpent / 60)}min</span></div>
                <div><span className="text-gray-500">Uploaded:</span> <span className="text-white">{selectedDoc.uploadedAt}</span></div>
                <div><span className="text-gray-500">Last Viewed:</span> <span className="text-white">{selectedDoc.lastViewed || 'Never'}</span></div>
              </div>
            </div>
            {/* Sharing */}
            <div className="glass-card p-4">
              <h3 className="text-sm font-semibold text-white mb-3">Shared With ({selectedDoc.sharedWith.length})</h3>
              {selectedDoc.sharedWith.map(cId => {
                const c = contactMap[cId];
                return c ? (
                  <div key={cId} className="flex items-center justify-between py-1.5 text-sm">
                    <span className="text-gray-300">{c.name}</span>
                    <span className="text-xs text-gray-500">{c.firm}</span>
                  </div>
                ) : null;
              })}
              <div className="mt-3 flex gap-2 text-xs">
                <span className={`badge ${selectedDoc.watermark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-500/20 text-gray-400'}`}>
                  {selectedDoc.watermark ? '🔒 Watermark' : 'No Watermark'}
                </span>
                {selectedDoc.expiresAt && <span className="badge bg-amber-500/20 text-amber-400">Expires: {selectedDoc.expiresAt}</span>}
                {selectedDoc.password && <span className="badge bg-violet-500/20 text-violet-400">Password Protected</span>}
              </div>
            </div>
            {/* Page Analytics / Heat Map */}
            <div className="glass-card p-4">
              <h3 className="text-sm font-semibold text-white mb-3">Page Heat Map</h3>
              {selectedDoc.pageAnalytics.map(p => (
                <div key={p.page} className="flex items-center gap-3 py-1.5">
                  <span className="text-xs text-gray-500 w-12">Page {p.page}</span>
                  <div className="flex-1 h-3 bg-[var(--navy-700)] rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{
                      width: `${Math.min((p.avgTime / 300) * 100, 100)}%`,
                      background: `linear-gradient(90deg, ${p.avgTime > 200 ? '#ef4444' : p.avgTime > 100 ? '#f59e0b' : '#3b82f6'}, ${p.avgTime > 200 ? '#dc2626' : p.avgTime > 100 ? '#d97706' : '#2563eb'})`
                    }} />
                  </div>
                  <span className="text-xs text-gray-400 w-16 text-right">{p.views}v · {p.avgTime}s</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="pb-20 animate-fade-in">
        <Header title="Dataroom" />
        {/* Folders */}
        <div className="px-4 py-3 flex gap-2 overflow-x-auto">
          <button onClick={() => setFolder(null)} className={`badge flex-shrink-0 ${!folder ? 'bg-blue-500/30 text-blue-300' : 'bg-[var(--navy-700)] text-gray-400'}`}>All</button>
          {dataroomFolders.map(f => (
            <button key={f} onClick={() => setFolder(f)} className={`badge flex-shrink-0 ${folder === f ? 'bg-blue-500/30 text-blue-300' : 'bg-[var(--navy-700)] text-gray-400'}`}>{f}</button>
          ))}
        </div>
        {/* Docs */}
        <div className="px-4 space-y-2">
          {filteredDocs.map(d => (
            <button key={d.id} onClick={() => setSelectedDoc(d)} className="glass-card p-3 w-full text-left hover:border-blue-500/20 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white font-medium truncate">{d.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{d.folder} · {d.type} · {d.size}</div>
                </div>
                <div className="text-right ml-3 flex-shrink-0">
                  <div className="text-xs font-mono text-teal-400">{d.views} views</div>
                  <div className="text-[10px] text-gray-600">{d.lastViewed || 'Never'}</div>
                </div>
              </div>
              {d.watermark && <span className="inline-block mt-1.5 text-[9px] text-emerald-500/60">🔒 WATERMARKED</span>}
            </button>
          ))}
        </div>
      </div>
    );
  };

  // ============ CONTACTS ============
  const ContactsPage = () => {
    const [filterTag, setFilterTag] = useState<string | null>(null);
    const allTags = ['LP', 'GP', 'Family Office', 'Institutional'];
    const filtered = initialContacts.filter(c => {
      const matchSearch = !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.firm.toLowerCase().includes(searchQuery.toLowerCase());
      const matchTag = !filterTag || c.tags.includes(filterTag);
      return matchSearch && matchTag;
    }).sort((a, b) => b.engagementScore - a.engagementScore);

    if (selectedContact) {
      const c = selectedContact;
      const contactDeals = deals.filter(d => d.contactId === c.id);
      const contactComms = communications.filter(cm => cm.contactId === c.id);
      const contactSideLetters = sideLetters.filter(sl => sl.contactId === c.id);
      const contactTasks = taskList.filter(t => t.contactId === c.id);
      const connections = c.connectionIds.map(id => contactMap[id]).filter(Boolean);

      return (
        <div className="pb-20 animate-fade-in">
          <Header title={c.name} back={() => setSelectedContact(null)} />
          <div className="px-4 py-4 space-y-4">
            {/* Contact Card */}
            <div className="glass-card p-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {c.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-lg font-semibold text-white">{c.name}</div>
                  <div className="text-sm text-gray-400">{c.title} · {c.firm}</div>
                  <div className="flex gap-1.5 mt-2 flex-wrap">
                    {c.tags.map(t => <span key={t} className="badge bg-blue-500/15 text-blue-400">{t}</span>)}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4 text-center">
                <div><div className="text-lg font-bold text-teal-400">{c.engagementScore}</div><div className="text-[10px] text-gray-500">Engagement</div></div>
                <div><div className="text-lg font-bold text-emerald-400">{c.intentScore}</div><div className="text-[10px] text-gray-500">Intent</div></div>
                <div><div className="text-lg font-bold text-blue-400">{fmt(c.commitmentAmount || 0)}</div><div className="text-[10px] text-gray-500">Commitment</div></div>
              </div>
              <div className="mt-3 flex gap-2">
                <span className={`badge ${c.commitmentStatus === 'Committed' || c.commitmentStatus === 'Hard Circle' ? 'bg-emerald-500/20 text-emerald-400' : stageColor[c.commitmentStatus || 'Prospect']}`}>{c.commitmentStatus}</span>
                <span className={`badge ${c.kycStatus === 'Complete' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>KYC: {c.kycStatus}</span>
              </div>
            </div>

            {/* Contact info */}
            <div className="glass-card p-4 text-sm space-y-2">
              <div className="flex justify-between"><span className="text-gray-500">Email</span><span className="text-blue-400">{c.email}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Phone</span><span className="text-gray-300">{c.phone}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Last Contacted</span><span className="text-gray-300">{c.lastContacted}</span></div>
            </div>

            {/* Signals */}
            {c.signals.length > 0 && (
              <div className="glass-card p-4">
                <h3 className="text-sm font-semibold text-amber-400 mb-2">🔔 LP Signals</h3>
                {c.signals.map(s => (
                  <div key={s.id} className="py-1.5 text-sm">
                    <div className="text-white">{s.description}</div>
                    <div className="text-xs text-gray-500">{s.source} · {s.date}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Connections / Relationship Graph */}
            {connections.length > 0 && (
              <div className="glass-card p-4">
                <h3 className="text-sm font-semibold text-white mb-2">🔗 Connections</h3>
                {connections.map(conn => (
                  <button key={conn.id} onClick={() => setSelectedContact(conn)}
                    className="w-full flex items-center justify-between py-1.5 text-sm hover:bg-white/[0.02] transition-colors text-left">
                    <div><span className="text-gray-300">{conn.name}</span> <span className="text-gray-600">· {conn.firm}</span></div>
                    <Icons.ChevronRight />
                  </button>
                ))}
              </div>
            )}

            {/* Side Letters */}
            {contactSideLetters.length > 0 && (
              <div className="glass-card p-4">
                <h3 className="text-sm font-semibold text-white mb-2">📜 Side Letters</h3>
                {contactSideLetters.map(sl => (
                  <div key={sl.id} className="py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
                    <div className="flex justify-between items-center mb-1">
                      <span className={`badge ${sl.status === 'Approved' ? 'bg-emerald-500/20 text-emerald-400' : sl.status === 'Under Review' ? 'bg-amber-500/20 text-amber-400' : 'bg-gray-500/20 text-gray-400'}`}>{sl.status}</span>
                      <span className="text-xs text-gray-500">{sl.requestDate}</span>
                    </div>
                    {sl.terms.map((t, i) => <div key={i} className="text-xs text-gray-400 py-0.5">• {t}</div>)}
                    {sl.conflicts.length > 0 && sl.conflicts.map((cf, i) => <div key={i} className="text-xs text-rose-400 py-0.5">⚠ {cf}</div>)}
                  </div>
                ))}
              </div>
            )}

            {/* AI Meeting Prep */}
            <div className="glass-card p-4">
              <h3 className="text-sm font-semibold text-white mb-3">🤖 AI Meeting Prep</h3>
              <div className="space-y-2 text-sm">
                <div className="text-gray-400"><span className="text-blue-400 font-medium">Last Contact:</span> {c.lastContacted} — {c.activities[0]?.description}</div>
                <div className="text-gray-400"><span className="text-blue-400 font-medium">Dataroom:</span> Viewed {dataroomDocs.filter(d => d.sharedWith.includes(c.id)).length} docs</div>
                <div className="text-gray-400"><span className="text-blue-400 font-medium">Status:</span> {c.commitmentStatus} at {fmt(c.commitmentAmount || 0)}</div>
                <div className="mt-2 p-3 rounded-lg bg-[var(--navy-700)]/50 text-xs text-gray-300">
                  <div className="text-blue-400 font-semibold mb-1">Suggested Talking Points:</div>
                  <div>• Review recent dataroom engagement patterns</div>
                  <div>• {c.commitmentStatus === 'DD' ? 'Address outstanding DD questions' : c.commitmentStatus === 'Soft Circle' ? 'Push toward hard circle commitment' : 'Discuss timeline and next steps'}</div>
                  {c.signals.length > 0 && <div>• Reference: {c.signals[0].description}</div>}
                  {contactComms.length > 0 && contactComms[0].objections.length > 0 && <div>• Address previous objection: {contactComms[0].objections[0]}</div>}
                  <div>• {c.kycStatus !== 'Complete' ? 'Reminder: KYC documentation still pending' : 'KYC complete — ready for closing process'}</div>
                </div>
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="glass-card p-4">
              <h3 className="text-sm font-semibold text-white mb-3">Activity Timeline</h3>
              {[...c.activities, ...contactComms.map(cm => ({ id: cm.id, type: cm.type, date: cm.date, description: cm.subject, contactId: c.id }))].sort((a, b) => b.date.localeCompare(a.date)).map((a, i) => (
                <div key={i} className="flex items-start gap-3 py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
                  <div className="w-6 h-6 rounded-full bg-[var(--navy-700)] flex items-center justify-center text-[10px] flex-shrink-0">
                    {a.type === 'Meeting' ? '📅' : a.type === 'Call' ? '📞' : '📧'}
                  </div>
                  <div>
                    <div className="text-sm text-white">{a.description}</div>
                    <div className="text-[10px] text-gray-600">{a.date}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tasks for this contact */}
            {contactTasks.length > 0 && (
              <div className="glass-card p-4">
                <h3 className="text-sm font-semibold text-white mb-3">Related Tasks</h3>
                {contactTasks.map(t => (
                  <div key={t.id} className="flex items-center justify-between py-2 text-sm border-b border-[rgba(255,255,255,0.05)] last:border-0">
                    <div className="flex-1 min-w-0">
                      <div className="text-white truncate">{t.title}</div>
                      <div className="text-xs text-gray-500">{t.dueDate} · {t.assignee}</div>
                    </div>
                    <span className={`badge ${priorityColor[t.priority]}`}>{t.priority}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Notes */}
            <div className="glass-card p-4">
              <h3 className="text-sm font-semibold text-white mb-2">Notes</h3>
              <p className="text-sm text-gray-400">{c.notes}</p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="pb-20 animate-fade-in">
        <Header title="Contacts" />
        {/* Search */}
        <div className="px-4 py-3">
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"><Icons.Search /></div>
            <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search contacts..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--navy-800)] border border-[rgba(59,130,246,0.1)] text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/30 transition-colors" />
          </div>
        </div>
        {/* Tags */}
        <div className="px-4 pb-3 flex gap-2 overflow-x-auto">
          <button onClick={() => setFilterTag(null)} className={`badge flex-shrink-0 ${!filterTag ? 'bg-blue-500/30 text-blue-300' : 'bg-[var(--navy-700)] text-gray-400'}`}>All</button>
          {allTags.map(t => (
            <button key={t} onClick={() => setFilterTag(filterTag === t ? null : t)} className={`badge flex-shrink-0 ${filterTag === t ? 'bg-blue-500/30 text-blue-300' : 'bg-[var(--navy-700)] text-gray-400'}`}>{t}</button>
          ))}
        </div>
        {/* Contact List */}
        <div className="px-4 space-y-2">
          {filtered.map(c => (
            <button key={c.id} onClick={() => setSelectedContact(c)} className="glass-card p-3 w-full text-left hover:border-blue-500/20 transition-all">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/80 to-teal-500/80 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                  {c.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">{c.name}</span>
                    {c.intentScore >= 80 && <Icons.Star />}
                  </div>
                  <div className="text-xs text-gray-500">{c.title} · {c.firm}</div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`badge text-[10px] ${stageColor[c.commitmentStatus || 'Prospect']}`}>{c.commitmentStatus}</span>
                    <span className="text-[10px] text-gray-600">{fmt(c.commitmentAmount || 0)}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs font-mono text-teal-400">{c.engagementScore}</div>
                  <div className="text-[10px] text-gray-600">score</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  // ============ MORE PAGE ============
  const MorePage = () => {
    const sections = [
      { id: 'tasks', label: 'Tasks', emoji: '✅' },
      { id: 'communications', label: 'Communications', emoji: '💬' },
      { id: 'capital', label: 'Capital Formation', emoji: '💰' },
      { id: 'closing', label: 'Closing Process', emoji: '📋' },
      { id: 'engagement', label: 'Engagement Dashboard', emoji: '📊' },
      { id: 'reporting', label: 'Reporting', emoji: '📈' },
      { id: 'team', label: 'Team', emoji: '👥' },
      { id: 'allocation', label: 'Allocation Manager', emoji: '⚖️' },
      { id: 'compliance', label: 'Compliance Passport', emoji: '🛡️' },
      { id: 'sideletters', label: 'Side Letters', emoji: '📜' },
      { id: 'lpupdates', label: 'LP Updates', emoji: '📬' },
      { id: 'scenarios', label: 'Scenario Modeling', emoji: '🎯' },
      { id: 'experience', label: 'Investor Experience', emoji: '⭐' },
      { id: 'concierge', label: 'Dataroom Concierge', emoji: '🤖' },
      { id: 'liveroom', label: 'Live Deal Room', emoji: '🔴' },
      { id: 'benchmarking', label: 'Benchmarking', emoji: '📉' },
    ];

    if (moreSection === 'tasks') return <TasksSection />;
    if (moreSection === 'communications') return <CommunicationsSection />;
    if (moreSection === 'capital') return <CapitalFormationSection />;
    if (moreSection === 'closing') return <ClosingSection />;
    if (moreSection === 'engagement') return <EngagementSection />;
    if (moreSection === 'reporting') return <ReportingSection />;
    if (moreSection === 'team') return <TeamSection />;
    if (moreSection === 'allocation') return <AllocationSection />;
    if (moreSection === 'compliance') return <ComplianceSection />;
    if (moreSection === 'sideletters') return <SideLettersSection />;
    if (moreSection === 'lpupdates') return <LPUpdatesSection />;
    if (moreSection === 'scenarios') return <ScenarioSection />;
    if (moreSection === 'experience') return <ExperienceSection />;
    if (moreSection === 'concierge') return <ConciergeSection />;
    if (moreSection === 'liveroom') return <LiveRoomSection />;
    if (moreSection === 'benchmarking') return <BenchmarkingSection />;

    return (
      <div className="pb-20 animate-fade-in">
        <Header title="More" />
        <div className="px-4 py-4 grid grid-cols-2 gap-3">
          {sections.map(s => (
            <button key={s.id} onClick={() => setMoreSection(s.id)}
              className="glass-card p-4 text-left hover:border-blue-500/20 transition-all">
              <div className="text-2xl mb-2">{s.emoji}</div>
              <div className="text-sm font-medium text-white">{s.label}</div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  // ============ SUB-SECTIONS ============
  const TasksSection = () => (
    <div className="pb-20 animate-fade-in">
      <Header title="Tasks" back={() => setMoreSection(null)} />
      <div className="px-4 py-4 space-y-2">
        {taskList.sort((a, b) => { const p: Record<string,number> = { High: 0, Medium: 1, Low: 2 }; return (p[a.priority] ?? 2) - (p[b.priority] ?? 2); }).map(t => (
          <div key={t.id} className={`glass-card p-3 ${t.status === 'Done' ? 'opacity-50' : ''}`}>
            <div className="flex items-start gap-3">
              <button onClick={() => setTaskList(prev => prev.map(p => p.id === t.id ? { ...p, status: t.status === 'Done' ? 'Pending' : 'Done' } : p))}
                className={`mt-0.5 w-5 h-5 rounded border flex-shrink-0 flex items-center justify-center transition-colors ${t.status === 'Done' ? 'bg-emerald-500 border-emerald-500' : 'border-gray-600 hover:border-blue-400'}`}>
                {t.status === 'Done' && <Icons.Check />}
              </button>
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-medium ${t.status === 'Done' ? 'line-through text-gray-500' : 'text-white'}`}>{t.title}</div>
                <div className="text-xs text-gray-500 mt-0.5">{t.description}</div>
                <div className="flex items-center gap-3 mt-1.5 text-[10px] text-gray-600">
                  <span className="flex items-center gap-1"><Icons.Clock /> {t.dueDate}</span>
                  <span>{t.assignee}</span>
                  {t.autoSuggested && <span className="badge bg-violet-500/20 text-violet-400">AI Suggested</span>}
                </div>
              </div>
              <span className={`badge ${priorityColor[t.priority]}`}>{t.priority}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const CommunicationsSection = () => (
    <div className="pb-20 animate-fade-in">
      <Header title="Communications" back={() => setMoreSection(null)} />
      <div className="px-4 py-4 space-y-4">
        {communications.map(cm => {
          const contact = contactMap[cm.contactId];
          return (
            <div key={cm.id} className="glass-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{cm.type === 'Meeting' ? '📅' : cm.type === 'Call' ? '📞' : '📧'}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-white">{cm.subject}</div>
                  <div className="text-xs text-gray-500">{contact?.name} · {cm.date.split('T')[0]}</div>
                </div>
              </div>
              {cm.aiSummary && (
                <div className="p-3 rounded-lg bg-[var(--navy-700)]/50 text-xs text-gray-300 mb-3">
                  <div className="text-blue-400 font-semibold mb-1 flex items-center gap-1">🤖 AI Summary</div>
                  {cm.aiSummary}
                </div>
              )}
              {cm.commitments.length > 0 && (
                <div className="mb-2">
                  <div className="text-[10px] text-emerald-400 font-semibold mb-1">Commitments:</div>
                  {cm.commitments.map((c, i) => <div key={i} className="text-xs text-gray-400">✓ {c}</div>)}
                </div>
              )}
              {cm.objections.length > 0 && (
                <div className="mb-2">
                  <div className="text-[10px] text-rose-400 font-semibold mb-1">Objections:</div>
                  {cm.objections.map((o, i) => <div key={i} className="text-xs text-gray-400">⚠ {o}</div>)}
                </div>
              )}
              {cm.nextSteps.length > 0 && (
                <div>
                  <div className="text-[10px] text-blue-400 font-semibold mb-1">Next Steps:</div>
                  {cm.nextSteps.map((n, i) => <div key={i} className="text-xs text-gray-400">→ {n}</div>)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const CapitalFormationSection = () => {
    const totalRaised = fund.softCircle + fund.hardCircle + fund.committed + fund.closed;
    const pctTarget = pct(totalRaised, fund.target);
    return (
      <div className="pb-20 animate-fade-in">
        <Header title="Capital Formation" back={() => setMoreSection(null)} />
        <div className="px-4 py-4 space-y-4">
          <div className="glass-card p-4">
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-white">{fmt(totalRaised)}</div>
              <div className="text-sm text-gray-400">of {fmt(fund.target)} target · {pctTarget}%</div>
            </div>
            <div className="w-full h-4 bg-[var(--navy-700)] rounded-full overflow-hidden mb-4">
              <div className="thermometer-fill h-full rounded-full" style={{ width: `${Math.min(pctTarget, 100)}%` }} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Soft Circle', value: fund.softCircle, color: 'text-violet-400' },
                { label: 'Hard Circle', value: fund.hardCircle, color: 'text-teal-400' },
                { label: 'Committed', value: fund.committed, color: 'text-emerald-400' },
                { label: 'Closed/Funded', value: fund.closed, color: 'text-green-300' },
                { label: 'Mgmt Fee', value: fund.managementFee, color: 'text-gray-300', raw: true },
                { label: 'Carry', value: fund.carry, color: 'text-gray-300', raw: true },
              ].map((s, i) => (
                <div key={i} className="glass-card p-3 text-center">
                  <div className={`text-lg font-bold ${s.color}`}>{(s as any).raw ? s.value : fmt(s.value as number)}</div>
                  <div className="text-[10px] text-gray-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Commitment Tracker */}
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Commitment Tracker</h3>
            {initialContacts.filter(c => c.commitmentAmount && c.commitmentAmount > 0).sort((a, b) => (b.commitmentAmount || 0) - (a.commitmentAmount || 0)).map(c => (
              <div key={c.id} className="flex items-center justify-between py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white">{c.name}</div>
                  <div className="text-xs text-gray-500">{c.firm}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono text-teal-400">{fmt(c.commitmentAmount || 0)}</div>
                  <span className={`badge text-[9px] ${stageColor[c.commitmentStatus || 'Prospect']}`}>{c.commitmentStatus}</span>
                </div>
              </div>
            ))}
          </div>
          {/* KYC/AML Checklist */}
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-white mb-3">KYC/AML Status</h3>
            {initialContacts.filter(c => c.commitmentStatus && ['Committed','Hard Circle','Closed'].includes(c.commitmentStatus)).map(c => (
              <div key={c.id} className="flex items-center justify-between py-2 text-sm">
                <span className="text-gray-300">{c.name}</span>
                <div className="flex gap-2">
                  <span className={`badge ${c.kycStatus === 'Complete' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>KYC: {c.kycStatus}</span>
                  <span className={`badge ${c.accreditationStatus === 'Verified' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>Accred: {c.accreditationStatus}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ClosingSection = () => (
    <div className="pb-20 animate-fade-in">
      <Header title="Closing Process" back={() => setMoreSection(null)} />
      <div className="px-4 py-4 space-y-4">
        {closeProcesses.map(cp => (
          <div key={cp.id} className="glass-card p-4">
            <div className="flex justify-between items-center mb-3">
              <div>
                <div className="text-lg font-semibold text-white">Close #{cp.closeNumber}</div>
                <div className="text-xs text-gray-500">Target: {cp.closeDate} · Min: {fmt(cp.minimumCommitment)}</div>
              </div>
              <span className={`badge ${cp.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400 pulse-glow' : 'bg-blue-500/20 text-blue-400'}`}>{cp.status}</span>
            </div>
            {/* Readiness Score */}
            <div className="mb-3">
              <div className="text-xs text-gray-500 mb-1">Readiness Score</div>
              <div className="w-full h-2 bg-[var(--navy-700)] rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500" style={{
                  width: `${pct(cp.investors.filter(i => i.kycComplete && i.accreditationComplete).length, cp.investors.length)}%`
                }} />
              </div>
            </div>
            {/* Per-Investor Status */}
            <div className="space-y-2">
              {cp.investors.map(inv => {
                const c = contactMap[inv.contactId];
                return (
                  <div key={inv.contactId} className="p-3 rounded-lg bg-[var(--navy-700)]/30">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-white font-medium">{c?.name || 'Unknown'}</span>
                      <span className="text-xs font-mono text-teal-400">{fmt(inv.amount)}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1 text-[10px]">
                      <span className={inv.kycComplete ? 'text-emerald-400' : 'text-gray-600'}>✓ KYC</span>
                      <span className={inv.accreditationComplete ? 'text-emerald-400' : 'text-gray-600'}>✓ Accred</span>
                      <span className={inv.sideLetterComplete ? 'text-emerald-400' : 'text-gray-600'}>✓ Side Letter</span>
                    </div>
                    <div className="flex gap-2 mt-1.5 text-[10px]">
                      <span className={`badge ${inv.subDocStatus === 'Signed' ? 'bg-emerald-500/20 text-emerald-400' : inv.subDocStatus === 'Sent' ? 'bg-blue-500/20 text-blue-400' : 'bg-gray-500/20 text-gray-500'}`}>Sub: {inv.subDocStatus}</span>
                      <span className={`badge ${inv.signatureStatus === 'Fully Executed' ? 'bg-emerald-500/20 text-emerald-400' : inv.signatureStatus === 'Partially Signed' ? 'bg-amber-500/20 text-amber-400' : 'bg-gray-500/20 text-gray-500'}`}>Sig: {inv.signatureStatus}</span>
                      <span className={`badge ${inv.wireStatus === 'Reconciled' ? 'bg-emerald-500/20 text-emerald-400' : inv.wireStatus === 'Received' ? 'bg-teal-500/20 text-teal-400' : inv.wireStatus === 'Expected' ? 'bg-blue-500/20 text-blue-400' : 'bg-gray-500/20 text-gray-500'}`}>Wire: {inv.wireStatus}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 text-center text-xs text-gray-500">
              Total: {fmt(cp.investors.reduce((s, i) => s + i.amount, 0))} from {cp.investors.length} investors
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const EngagementSection = () => (
    <div className="pb-20 animate-fade-in">
      <Header title="Engagement Dashboard" back={() => setMoreSection(null)} />
      <div className="px-4 py-4 space-y-4">
        {/* Real-time feed */}
        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2"><span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" /> Live Dataroom Activity</h3>
          {[
            { name: 'James Morrison', doc: 'Track Record Summary', time: '2 min ago', action: 'Viewing page 3' },
            { name: 'Patricia Nguyen', doc: 'LPA', time: '15 min ago', action: 'Downloaded' },
            { name: 'Ahmed Al-Rashid', doc: 'DDQ', time: '1 hour ago', action: 'Spent 18 min on pages 2-4' },
            { name: 'Elena Vasquez', doc: 'Investment Thesis Deck', time: '3 hours ago', action: 'Shared with colleague' },
          ].map((e, i) => (
            <div key={i} className="flex items-start gap-3 py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
              <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
              <div>
                <div className="text-sm text-white">{e.name} — {e.doc}</div>
                <div className="text-xs text-gray-500">{e.action} · {e.time}</div>
              </div>
            </div>
          ))}
        </div>
        {/* Engagement Scoring */}
        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold text-white mb-3">Engagement Leaderboard</h3>
          {initialContacts.sort((a, b) => b.engagementScore - a.engagementScore).slice(0, 10).map((c, i) => (
            <div key={c.id} className="flex items-center gap-3 py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
              <span className="text-xs text-gray-600 w-4">{i + 1}</span>
              <div className="flex-1">
                <span className="text-sm text-white">{c.name}</span>
                <span className="text-xs text-gray-500 ml-2">{c.firm}</span>
              </div>
              <div className="w-20 h-2 bg-[var(--navy-700)] rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-teal-500" style={{ width: `${c.engagementScore}%` }} />
              </div>
              <span className="text-xs font-mono text-teal-400 w-8 text-right">{c.engagementScore}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const ReportingSection = () => {
    const totalRaised = fund.softCircle + fund.hardCircle + fund.committed + fund.closed;
    const byStage: Record<string, number> = {};
    deals.forEach(d => { byStage[d.stage] = (byStage[d.stage] || 0) + d.amount; });

    return (
      <div className="pb-20 animate-fade-in">
        <Header title="Reporting" back={() => setMoreSection(null)} />
        <div className="px-4 py-4 space-y-4">
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Capital Formation Progress</h3>
            <div className="space-y-2">
              {PIPELINE_STAGES.map(stage => (
                <div key={stage} className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 w-20 truncate">{stage}</span>
                  <div className="flex-1 h-3 bg-[var(--navy-700)] rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-teal-500" style={{ width: `${pct(byStage[stage] || 0, totalRaised)}%` }} />
                  </div>
                  <span className="text-xs font-mono text-gray-400 w-16 text-right">{fmt(byStage[stage] || 0)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Pipeline Conversion</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 rounded-lg bg-[var(--navy-700)]/30">
                <div className="text-2xl font-bold text-blue-400">{pct(deals.filter(d => d.stage !== 'Prospect').length, deals.length)}%</div>
                <div className="text-[10px] text-gray-500">Prospect → Active</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-[var(--navy-700)]/30">
                <div className="text-2xl font-bold text-emerald-400">{pct(deals.filter(d => ['Committed','Closed'].includes(d.stage)).length, deals.length)}%</div>
                <div className="text-[10px] text-gray-500">→ Committed/Closed</div>
              </div>
            </div>
          </div>
          <button className="glass-card p-3 w-full text-center text-sm text-blue-400 hover:text-blue-300 transition-colors">
            📊 Export Full Report (CSV)
          </button>
        </div>
      </div>
    );
  };

  const TeamSection = () => (
    <div className="pb-20 animate-fade-in">
      <Header title="Team" back={() => setMoreSection(null)} />
      <div className="px-4 py-4 space-y-3">
        {teamMembers.map(m => (
          <div key={m.id} className="glass-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">{m.avatar}</div>
            <div className="flex-1">
              <div className="text-sm font-medium text-white">{m.name}</div>
              <div className="text-xs text-gray-500">{m.email}</div>
            </div>
            <div className="text-right">
              <span className={`badge ${m.role === 'Admin' ? 'bg-rose-500/20 text-rose-400' : m.role === 'Partner' ? 'bg-violet-500/20 text-violet-400' : m.role === 'Associate' ? 'bg-blue-500/20 text-blue-400' : 'bg-gray-500/20 text-gray-400'}`}>{m.role}</span>
              <div className="text-[10px] text-gray-600 mt-1">{m.activityCount} actions</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const AllocationSection = () => {
    const [checkWeight, setCheckWeight] = useState(40);
    const [stratWeight, setStratWeight] = useState(30);
    const [relWeight, setRelWeight] = useState(30);

    const scored = initialContacts.filter(c => c.commitmentAmount && c.commitmentAmount > 0).map(c => {
      const checkScore = Math.min((c.commitmentAmount || 0) / 100000000, 1) * 100;
      const stratScore = c.tags.includes('Institutional') ? 80 : c.tags.includes('GP') ? 70 : 50;
      const relScore = c.engagementScore;
      const total = (checkScore * checkWeight + stratScore * stratWeight + relScore * relWeight) / 100;
      return { ...c, allocationScore: Math.round(total) };
    }).sort((a, b) => b.allocationScore - a.allocationScore);

    return (
      <div className="pb-20 animate-fade-in">
        <Header title="Dynamic Allocation" back={() => setMoreSection(null)} />
        <div className="px-4 py-4 space-y-4">
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Priority Weights</h3>
            {[
              { label: 'Check Size', value: checkWeight, set: setCheckWeight },
              { label: 'Strategic Value', value: stratWeight, set: setStratWeight },
              { label: 'Relationship', value: relWeight, set: setRelWeight },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-3 py-2">
                <span className="text-xs text-gray-400 w-24">{s.label}</span>
                <input type="range" min={0} max={100} value={s.value} onChange={e => s.set(Number(e.target.value))}
                  className="flex-1 accent-blue-500" />
                <span className="text-xs font-mono text-blue-400 w-8">{s.value}%</span>
              </div>
            ))}
          </div>
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Allocation Priority</h3>
            {scored.map((c, i) => (
              <div key={c.id} className="flex items-center gap-3 py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
                <span className="text-xs text-gray-600 w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white truncate">{c.name}</div>
                  <div className="text-xs text-gray-500">{fmt(c.commitmentAmount || 0)}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono text-teal-400">{c.allocationScore}</div>
                  <div className="text-[10px] text-gray-600">score</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ComplianceSection = () => (
    <div className="pb-20 animate-fade-in">
      <Header title="Compliance Passport" back={() => setMoreSection(null)} />
      <div className="px-4 py-4 space-y-4">
        <div className="glass-card p-4">
          <p className="text-sm text-gray-400 mb-3">KYC/AML data collected once and reusable across funds. All data encrypted at rest.</p>
          {initialContacts.filter(c => c.kycStatus !== 'Pending').map(c => (
            <div key={c.id} className="flex items-center justify-between py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
              <div>
                <div className="text-sm text-white">{c.name}</div>
                <div className="text-xs text-gray-500">{c.firm}</div>
              </div>
              <div className="flex gap-2">
                <span className={`badge ${c.kycStatus === 'Complete' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>{c.kycStatus}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const SideLettersSection = () => (
    <div className="pb-20 animate-fade-in">
      <Header title="Side Letters" back={() => setMoreSection(null)} />
      <div className="px-4 py-4 space-y-4">
        {sideLetters.map(sl => {
          const c = contactMap[sl.contactId];
          return (
            <div key={sl.id} className="glass-card p-4">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <div className="text-sm font-medium text-white">{c?.name}</div>
                  <div className="text-xs text-gray-500">{c?.firm}</div>
                </div>
                <span className={`badge ${sl.status === 'Approved' ? 'bg-emerald-500/20 text-emerald-400' : sl.status === 'Under Review' ? 'bg-amber-500/20 text-amber-400' : 'bg-gray-500/20 text-gray-400'}`}>{sl.status}</span>
              </div>
              <div className="text-xs text-gray-400 mb-2">Requested: {sl.requestDate}{sl.approvedDate ? ` · Approved: ${sl.approvedDate}` : ''}</div>
              {sl.terms.map((t, i) => <div key={i} className="text-xs text-gray-300 py-0.5">• {t}</div>)}
              {sl.conflicts.length > 0 && (
                <div className="mt-2 p-2 rounded-lg bg-rose-500/10 border border-rose-500/20">
                  <div className="text-[10px] text-rose-400 font-semibold mb-1">⚠ Conflicts Detected</div>
                  {sl.conflicts.map((cf, i) => <div key={i} className="text-xs text-rose-300">{cf}</div>)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const LPUpdatesSection = () => (
    <div className="pb-20 animate-fade-in">
      <Header title="LP Updates" back={() => setMoreSection(null)} />
      <div className="px-4 py-4 space-y-4">
        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold text-white mb-3">📬 Generate Quarterly Update</h3>
          <p className="text-sm text-gray-400 mb-3">One-click quarterly updates, personalized per LP interests and engagement.</p>
          <button className="w-full py-2.5 rounded-lg bg-blue-500/20 text-blue-400 text-sm font-medium hover:bg-blue-500/30 transition-colors">
            Generate Q1 2026 Update
          </button>
        </div>
        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold text-white mb-3">Previous Updates</h3>
          {['Q4 2025 Update', 'Q3 2025 Update', 'Fund Launch Announcement'].map((u, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
              <span className="text-sm text-gray-300">{u}</span>
              <span className="badge bg-emerald-500/20 text-emerald-400">Sent</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const ScenarioSection = () => {
    const [checkSize, setCheckSize] = useState(25);
    const projectedReturn = (checkSize * 2.8);
    return (
      <div className="pb-20 animate-fade-in">
        <Header title="Scenario Modeling" back={() => setMoreSection(null)} />
        <div className="px-4 py-4 space-y-4">
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Commitment Scenario</h3>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs text-gray-400 w-20">Check Size</span>
              <input type="range" min={5} max={100} value={checkSize} onChange={e => setCheckSize(Number(e.target.value))} className="flex-1 accent-blue-500" />
              <span className="text-sm font-mono text-teal-400">{fmt(checkSize * 1000000)}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-[var(--navy-700)]/30 text-center">
                <div className="text-xl font-bold text-emerald-400">{fmt(projectedReturn * 1000000)}</div>
                <div className="text-[10px] text-gray-500">Projected Return (2.8x)</div>
              </div>
              <div className="p-3 rounded-lg bg-[var(--navy-700)]/30 text-center">
                <div className="text-xl font-bold text-blue-400">{((checkSize / 500) * 100).toFixed(1)}%</div>
                <div className="text-[10px] text-gray-500">Fund Ownership</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ExperienceSection = () => (
    <div className="pb-20 animate-fade-in">
      <Header title="Investor Experience" back={() => setMoreSection(null)} />
      <div className="px-4 py-4 space-y-4">
        <div className="glass-card p-4">
          <div className="text-center mb-4">
            <div className="text-4xl font-bold text-emerald-400">8.7</div>
            <div className="text-sm text-gray-400">Overall Experience Score</div>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Response Time', score: 9.2, color: 'from-emerald-500 to-teal-500' },
              { label: 'Organization', score: 8.8, color: 'from-blue-500 to-cyan-500' },
              { label: 'Transparency', score: 8.5, color: 'from-violet-500 to-blue-500' },
              { label: 'Communication', score: 8.9, color: 'from-teal-500 to-emerald-500' },
              { label: 'Consistency', score: 8.1, color: 'from-amber-500 to-orange-500' },
            ].map((m, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs text-gray-400 w-24">{m.label}</span>
                <div className="flex-1 h-2 bg-[var(--navy-700)] rounded-full overflow-hidden">
                  <div className={`h-full rounded-full bg-gradient-to-r ${m.color}`} style={{ width: `${m.score * 10}%` }} />
                </div>
                <span className="text-xs font-mono text-gray-300 w-8">{m.score}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const ConciergeSection = () => {
    const [chatMessages, setChatMessages] = useState([
      { role: 'assistant', text: 'Welcome to the Sanbo Fund I dataroom. How can I help you? I can answer questions about our fund terms, investment strategy, team, and performance.' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
      if (!input.trim()) return;
      const userMsg = input.trim();
      setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
      setInput('');
      setTimeout(() => {
        let response = "I'd be happy to help with that. Based on our fund documents, ";
        if (userMsg.toLowerCase().includes('fee') || userMsg.toLowerCase().includes('management')) {
          response += `Sanbo Fund I has a ${fund.managementFee} management fee and ${fund.carry} carried interest, which is standard for emerging manager VC funds. The fee is calculated on committed capital during the investment period and deployed capital thereafter.`;
        } else if (userMsg.toLowerCase().includes('target') || userMsg.toLowerCase().includes('size')) {
          response += `our target fund size is ${fmt(fund.target)} with a hard cap of ${fmt(fund.hardCap)}. We're currently at ${pct(fund.softCircle + fund.hardCircle + fund.committed + fund.closed, fund.target)}% of target.`;
        } else if (userMsg.toLowerCase().includes('strategy') || userMsg.toLowerCase().includes('thesis')) {
          response += "Sanbo Fund I focuses on early-to-growth stage technology investments across Asia, with a particular emphasis on AI/ML, fintech, and deep tech sectors. Our typical check size ranges from $5-25M.";
        } else {
          response += "let me look into that for you. You can find more details in our PPM and Investment Thesis Deck in the dataroom. Would you like me to highlight any specific section?";
        }
        setChatMessages(prev => [...prev, { role: 'assistant', text: response }]);
      }, 1000);
    };

    return (
      <div className="pb-20 animate-fade-in flex flex-col h-[calc(100vh-60px)]">
        <Header title="Dataroom Concierge" back={() => setMoreSection(null)} />
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {chatMessages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-3 rounded-xl text-sm ${m.role === 'user' ? 'bg-blue-500/20 text-blue-100' : 'glass-card text-gray-300'}`}>
                {m.role === 'assistant' && <span className="text-[10px] text-blue-400 font-semibold block mb-1">🤖 Concierge</span>}
                {m.text}
              </div>
            </div>
          ))}
        </div>
        <div className="px-4 pb-4 flex gap-2">
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Ask about the fund..." className="flex-1 px-4 py-2.5 rounded-xl bg-[var(--navy-800)] border border-[rgba(59,130,246,0.1)] text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/30" />
          <button onClick={handleSend} className="px-4 py-2.5 rounded-xl bg-blue-500/20 text-blue-400 text-sm font-medium hover:bg-blue-500/30 transition-colors">Send</button>
        </div>
      </div>
    );
  };

  const LiveRoomSection = () => (
    <div className="pb-20 animate-fade-in">
      <Header title="Live Deal Room" back={() => setMoreSection(null)} />
      <div className="px-4 py-4 space-y-4">
        <div className="glass-card p-4 text-center">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-red-500/20 flex items-center justify-center">
            <span className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Start Live Session</h3>
          <p className="text-sm text-gray-400 mb-4">Collaborative dataroom walkthrough with real-time cursor sharing, annotations, and Q&A logging.</p>
          <button className="w-full py-3 rounded-lg bg-red-500/20 text-red-400 font-medium hover:bg-red-500/30 transition-colors">
            🔴 Go Live
          </button>
        </div>
        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold text-white mb-3">Recent Sessions</h3>
          {[
            { date: '2026-03-07', attendees: 3, doc: 'Investment Thesis Deck', duration: '45 min', questions: 12 },
            { date: '2026-03-01', attendees: 2, doc: 'Track Record Summary', duration: '30 min', questions: 8 },
          ].map((s, i) => (
            <div key={i} className="py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
              <div className="text-sm text-white">{s.doc}</div>
              <div className="text-xs text-gray-500">{s.date} · {s.attendees} attendees · {s.duration} · {s.questions} questions</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const BenchmarkingSection = () => (
    <div className="pb-20 animate-fade-in">
      <Header title="Benchmarking" back={() => setMoreSection(null)} />
      <div className="px-4 py-4 space-y-4">
        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold text-white mb-3">Engagement vs Peer Average</h3>
          {[
            { metric: 'Dataroom Views', ours: 89, peer: 45 },
            { metric: 'Avg Time in Dataroom', ours: 18, peer: 12 },
            { metric: 'Doc Downloads', ours: 34, peer: 22 },
            { metric: 'Return Visits', ours: 3.2, peer: 1.8 },
          ].map((b, i) => (
            <div key={i} className="py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
              <div className="text-xs text-gray-400 mb-1">{b.metric}</div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-[var(--navy-700)] rounded-full overflow-hidden relative">
                  <div className="h-full rounded-full bg-teal-500 absolute" style={{ width: `${(b.ours / (b.ours * 1.5)) * 100}%` }} />
                </div>
                <span className="text-xs font-mono text-teal-400 w-12">{b.ours}</span>
                <span className="text-[10px] text-gray-600">vs {b.peer}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ============ RENDER ============
  return (
    <main className="max-w-lg mx-auto min-h-screen relative">
      {tab === 'home' && <HomePage />}
      {tab === 'pipeline' && <PipelinePage />}
      {tab === 'dataroom' && <DataroomPage />}
      {tab === 'contacts' && <ContactsPage />}
      {tab === 'more' && <MorePage />}
      <TabBar />
    </main>
  );
}
