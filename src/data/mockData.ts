// Mock data for Sanbo CRM - Capital Formation Platform

export interface Contact {
  id: string; name: string; title: string; firm: string; email: string; phone: string;
  tags: string[]; notes: string; commitmentAmount?: number; commitmentStatus?: string;
  lastContacted: string; engagementScore: number; intentScore: number;
  activities: Activity[]; kycStatus: string; accreditationStatus: string;
  connectionIds: string[]; signals: Signal[];
}

export interface Activity {
  id: string; type: string; date: string; description: string; contactId: string;
}

export interface Signal {
  id: string; type: string; date: string; description: string; source: string;
}

export interface PipelineDeal {
  id: string; contactId: string; stage: string; amount: number; probability: number;
  nextStep: string; lastActivity: string; createdAt: string;
}

export interface DataroomDoc {
  id: string; name: string; folder: string; type: string; size: string;
  uploadedAt: string; views: number; avgTimeSpent: number; lastViewed?: string;
  sharedWith: string[]; password?: string; watermark: boolean; expiresAt?: string;
  pageAnalytics: { page: number; views: number; avgTime: number }[];
}

export interface Task {
  id: string; title: string; dueDate: string; priority: string; status: string;
  contactId?: string; description: string; assignee: string; autoSuggested: boolean;
}

export interface Communication {
  id: string; type: string; date: string; contactId: string; subject: string;
  summary: string; transcript?: string; aiSummary?: string; followUpCreated: boolean;
  commitments: string[]; objections: string[]; nextSteps: string[];
}

export interface TeamMember {
  id: string; name: string; role: string; email: string; avatar: string;
  activityCount: number; lastActive: string;
}

export interface SideLetter {
  id: string; contactId: string; status: string; terms: string[];
  conflicts: string[]; requestDate: string; approvedDate?: string;
}

export interface CloseProcess {
  id: string; closeNumber: number; closeDate: string; status: string;
  minimumCommitment: number; investors: CloseInvestor[];
}

export interface CloseInvestor {
  contactId: string; kycComplete: boolean; accreditationComplete: boolean;
  sideLetterComplete: boolean; subDocStatus: string; signatureStatus: string;
  wireStatus: string; amount: number;
}

export interface Fund {
  name: string; target: number; hardCap: number; softCircle: number;
  hardCircle: number; committed: number; closed: number; funded: number;
  managementFee: string; carry: string; vintage: number;
}

export const PIPELINE_STAGES = [
  'Prospect', 'Intro', 'Meeting', 'DD', 'Soft Circle', 'Hard Circle', 'Committed', 'Closed'
];

export const fund: Fund = {
  name: 'Sanbo Fund I', target: 500000000, hardCap: 600000000,
  softCircle: 285000000, hardCircle: 195000000, committed: 142000000, closed: 98000000, funded: 78000000,
  managementFee: '2.0%', carry: '20%', vintage: 2026
};

export const teamMembers: TeamMember[] = [
  { id: 'tm1', name: 'Ken Watanabe', role: 'Admin', email: 'ken@sanbo.vc', avatar: 'KW', activityCount: 847, lastActive: '2026-03-09T09:30:00' },
  { id: 'tm2', name: 'Taido Nakamura', role: 'Partner', email: 'taido@sanbo.vc', avatar: 'TN', activityCount: 623, lastActive: '2026-03-09T08:45:00' },
  { id: 'tm3', name: 'Sarah Chen', role: 'Associate', email: 'sarah@sanbo.vc', avatar: 'SC', activityCount: 412, lastActive: '2026-03-08T17:20:00' },
  { id: 'tm4', name: 'Hiroki Tanaka', role: 'Associate', email: 'hiroki@sanbo.vc', avatar: 'HT', activityCount: 298, lastActive: '2026-03-09T10:00:00' },
  { id: 'tm5', name: 'Yuki Sato', role: 'Viewer', email: 'yuki@sanbo.vc', avatar: 'YS', activityCount: 56, lastActive: '2026-03-07T14:00:00' },
];

export const contacts: Contact[] = [
  { id: 'c1', name: 'James Morrison', title: 'CIO', firm: 'Pacific Pension Fund', email: 'jmorrison@ppf.org', phone: '+1-415-555-0101', tags: ['Institutional', 'LP'], notes: 'Key relationship. Interested in Asia tech exposure.', commitmentAmount: 50000000, commitmentStatus: 'Hard Circle', lastContacted: '2026-03-07', engagementScore: 92, intentScore: 88, kycStatus: 'Complete', accreditationStatus: 'Verified', connectionIds: ['c2', 'c5', 'c8'], signals: [{ id: 's1', type: 'New Allocation', date: '2026-02-15', description: 'PPF announced $2B new alternatives allocation', source: 'Bloomberg' }], activities: [{ id: 'a1', type: 'Meeting', date: '2026-03-07', description: 'Q1 portfolio review call', contactId: 'c1' }, { id: 'a2', type: 'Email', date: '2026-03-05', description: 'Sent updated track record', contactId: 'c1' }] },
  { id: 'c2', name: 'Elena Vasquez', title: 'Head of Alternatives', firm: 'CalState Endowment', email: 'evasquez@calstate.edu', phone: '+1-310-555-0202', tags: ['Institutional', 'LP'], notes: 'Met at ILPA conference. Strong interest in emerging managers.', commitmentAmount: 35000000, commitmentStatus: 'Soft Circle', lastContacted: '2026-03-06', engagementScore: 78, intentScore: 72, kycStatus: 'In Progress', accreditationStatus: 'Verified', connectionIds: ['c1', 'c3'], signals: [], activities: [{ id: 'a3', type: 'Call', date: '2026-03-06', description: 'Follow-up on DD questions', contactId: 'c2' }] },
  { id: 'c3', name: 'Richard Tanaka', title: 'Managing Director', firm: 'Nomura Private Equity', email: 'rtanaka@nomura.co.jp', phone: '+81-3-5555-0303', tags: ['GP', 'Institutional'], notes: 'Co-investment opportunities. Strong Japan network.', commitmentAmount: 25000000, commitmentStatus: 'Committed', lastContacted: '2026-03-08', engagementScore: 85, intentScore: 95, kycStatus: 'Complete', accreditationStatus: 'Verified', connectionIds: ['c1', 'c4', 'c7'], signals: [{ id: 's2', type: 'Exit', date: '2026-01-20', description: 'Nomura PE exited portfolio co at 4.2x', source: 'PitchBook' }], activities: [{ id: 'a4', type: 'Meeting', date: '2026-03-08', description: 'Signed commitment letter', contactId: 'c3' }] },
  { id: 'c4', name: 'Margaret Liu', title: 'Family Office Principal', firm: 'Liu Family Holdings', email: 'mliu@liuholdings.com', phone: '+852-5555-0404', tags: ['Family Office', 'LP'], notes: 'HK-based family office. $800M AUM. Prefers co-invest rights.', commitmentAmount: 15000000, commitmentStatus: 'Hard Circle', lastContacted: '2026-03-04', engagementScore: 65, intentScore: 78, kycStatus: 'Complete', accreditationStatus: 'Verified', connectionIds: ['c3', 'c6'], signals: [], activities: [{ id: 'a5', type: 'Email', date: '2026-03-04', description: 'Requested side letter for co-invest', contactId: 'c4' }] },
  { id: 'c5', name: 'David Okonkwo', title: 'Director of Investments', firm: 'Sovereign Wealth Partners', email: 'dokonkwo@swp.ae', phone: '+971-5555-0505', tags: ['Institutional', 'LP'], notes: 'Abu Dhabi-based. Focus on tech growth. $50B+ under management.', commitmentAmount: 75000000, commitmentStatus: 'Soft Circle', lastContacted: '2026-03-03', engagementScore: 58, intentScore: 62, kycStatus: 'Pending', accreditationStatus: 'Pending', connectionIds: ['c1', 'c8'], signals: [{ id: 's3', type: 'New Allocation', date: '2026-02-28', description: 'SWP expanding Asia VC allocation by $5B', source: 'Reuters' }], activities: [{ id: 'a6', type: 'Meeting', date: '2026-03-03', description: 'Initial pitch meeting in Abu Dhabi', contactId: 'c5' }] },
  { id: 'c6', name: 'Sophie Martin', title: 'Portfolio Manager', firm: 'Zurich Re Capital', email: 'smartin@zurichre.com', phone: '+41-44-555-0606', tags: ['Institutional', 'LP'], notes: 'Insurance capital. Conservative but large tickets.', commitmentAmount: 40000000, commitmentStatus: 'DD', lastContacted: '2026-03-01', engagementScore: 45, intentScore: 48, kycStatus: 'In Progress', accreditationStatus: 'Verified', connectionIds: ['c4', 'c9'], signals: [], activities: [{ id: 'a7', type: 'Call', date: '2026-03-01', description: 'DD deep dive on risk management', contactId: 'c6' }] },
  { id: 'c7', name: 'Kenji Yamamoto', title: 'President', firm: 'Yamamoto Family Trust', email: 'kyamamoto@yft.co.jp', phone: '+81-3-5555-0707', tags: ['Family Office', 'LP'], notes: 'Multi-generational Japanese family office. Conservative.', commitmentAmount: 10000000, commitmentStatus: 'Committed', lastContacted: '2026-03-09', engagementScore: 71, intentScore: 82, kycStatus: 'Complete', accreditationStatus: 'Verified', connectionIds: ['c3'], signals: [], activities: [{ id: 'a8', type: 'Meeting', date: '2026-03-09', description: 'Final commitment confirmed', contactId: 'c7' }] },
  { id: 'c8', name: 'Aisha Rahman', title: 'VP Investments', firm: 'GIC Private Limited', email: 'arahman@gic.com.sg', phone: '+65-5555-0808', tags: ['Institutional', 'LP'], notes: 'Singapore sovereign wealth. Looking at Series B+ co-invests.', commitmentAmount: 60000000, commitmentStatus: 'Meeting', lastContacted: '2026-02-28', engagementScore: 52, intentScore: 55, kycStatus: 'Pending', accreditationStatus: 'Pending', connectionIds: ['c1', 'c5'], signals: [{ id: 's4', type: 'New Allocation', date: '2026-03-01', description: 'GIC increasing VC allocation to 15% of portfolio', source: 'FT' }], activities: [{ id: 'a9', type: 'Email', date: '2026-02-28', description: 'Sent DDQ responses', contactId: 'c8' }] },
  { id: 'c9', name: 'Thomas Müller', title: 'Head of PE', firm: 'Deutsche Bank Alternatives', email: 'tmuller@db.com', phone: '+49-69-555-0909', tags: ['Institutional', 'LP'], notes: 'European bank allocation. Structured approach to DD.', commitmentAmount: 30000000, commitmentStatus: 'Intro', lastContacted: '2026-02-25', engagementScore: 35, intentScore: 30, kycStatus: 'Pending', accreditationStatus: 'Pending', connectionIds: ['c6'], signals: [], activities: [{ id: 'a10', type: 'Email', date: '2026-02-25', description: 'Introduction via Elena Vasquez', contactId: 'c9' }] },
  { id: 'c10', name: 'Jennifer Park', title: 'Partner', firm: 'Anchor Capital Advisors', email: 'jpark@anchorcap.com', phone: '+1-212-555-1010', tags: ['GP', 'LP'], notes: 'Fund of funds. Good signal for other LPs.', commitmentAmount: 20000000, commitmentStatus: 'Hard Circle', lastContacted: '2026-03-07', engagementScore: 88, intentScore: 91, kycStatus: 'Complete', accreditationStatus: 'Verified', connectionIds: ['c11', 'c13'], signals: [], activities: [{ id: 'a11', type: 'Meeting', date: '2026-03-07', description: 'Investment committee presentation', contactId: 'c10' }] },
  { id: 'c11', name: 'Robert Kim', title: 'CIO', firm: 'Samsung Ventures', email: 'rkim@samsung.com', phone: '+82-2-555-1111', tags: ['Institutional', 'LP'], notes: 'Strategic LP. Co-investment focus on deep tech.', commitmentAmount: 25000000, commitmentStatus: 'Soft Circle', lastContacted: '2026-03-05', engagementScore: 67, intentScore: 68, kycStatus: 'In Progress', accreditationStatus: 'Verified', connectionIds: ['c10', 'c12'], signals: [{ id: 's5', type: 'New Allocation', date: '2026-02-10', description: 'Samsung Ventures expanding LP program', source: 'TechCrunch' }], activities: [{ id: 'a12', type: 'Call', date: '2026-03-05', description: 'Discussed co-invest terms', contactId: 'c11' }] },
  { id: 'c12', name: 'Li Wei', title: 'Managing Partner', firm: 'Beijing Capital Group', email: 'lwei@bcg-cap.cn', phone: '+86-10-555-1212', tags: ['Institutional', 'LP'], notes: 'China state-backed. Long approval process but large tickets.', commitmentAmount: 50000000, commitmentStatus: 'Prospect', lastContacted: '2026-02-20', engagementScore: 22, intentScore: 18, kycStatus: 'Pending', accreditationStatus: 'Pending', connectionIds: ['c11'], signals: [], activities: [{ id: 'a13', type: 'Email', date: '2026-02-20', description: 'Initial outreach via warm intro', contactId: 'c12' }] },
  { id: 'c13', name: 'Sarah O\'Brien', title: 'Head of Private Markets', firm: 'Irish Life Investment', email: 'sobrien@irishlife.ie', phone: '+353-1-555-1313', tags: ['Institutional', 'LP'], notes: 'European institutional. ESG focus.', commitmentAmount: 20000000, commitmentStatus: 'Meeting', lastContacted: '2026-03-02', engagementScore: 48, intentScore: 42, kycStatus: 'Pending', accreditationStatus: 'Verified', connectionIds: ['c10'], signals: [], activities: [{ id: 'a14', type: 'Meeting', date: '2026-03-02', description: 'ESG deep dive session', contactId: 'c13' }] },
  { id: 'c14', name: 'Ahmed Al-Rashid', title: 'Director', firm: 'Kuwait Investment Authority', email: 'alrashid@kia.gov.kw', phone: '+965-555-1414', tags: ['Institutional', 'LP'], notes: 'Sovereign wealth fund. Extremely long process but anchor-caliber.', commitmentAmount: 100000000, commitmentStatus: 'DD', lastContacted: '2026-03-06', engagementScore: 55, intentScore: 50, kycStatus: 'In Progress', accreditationStatus: 'Pending', connectionIds: ['c5'], signals: [], activities: [{ id: 'a15', type: 'Meeting', date: '2026-03-06', description: 'On-site visit to Tokyo office', contactId: 'c14' }] },
  { id: 'c15', name: 'Patricia Nguyen', title: 'VP', firm: 'Tiger Global Management', email: 'pnguyen@tigerglobal.com', phone: '+1-646-555-1515', tags: ['GP', 'LP'], notes: 'Crossover fund. Fast movers. Brand signal.', commitmentAmount: 30000000, commitmentStatus: 'Soft Circle', lastContacted: '2026-03-08', engagementScore: 76, intentScore: 74, kycStatus: 'Complete', accreditationStatus: 'Verified', connectionIds: ['c10', 'c1'], signals: [], activities: [{ id: 'a16', type: 'Call', date: '2026-03-08', description: 'Term negotiation call', contactId: 'c15' }] },
  { id: 'c16', name: 'Marcus Thompson', title: 'Endowment Director', firm: 'Stanford Management Co', email: 'mthompson@smc.stanford.edu', phone: '+1-650-555-1616', tags: ['Institutional', 'LP'], notes: 'University endowment. Brand-name LP. Long due diligence.', commitmentAmount: 45000000, commitmentStatus: 'DD', lastContacted: '2026-03-04', engagementScore: 42, intentScore: 38, kycStatus: 'In Progress', accreditationStatus: 'Verified', connectionIds: ['c2'], signals: [], activities: [{ id: 'a17', type: 'Email', date: '2026-03-04', description: 'Sent additional fund docs per request', contactId: 'c16' }] },
  { id: 'c17', name: 'Yoko Ishida', title: 'Senior Advisor', firm: 'JBIC Private Equity', email: 'yishida@jbic.go.jp', phone: '+81-3-5555-1717', tags: ['Institutional', 'LP'], notes: 'Japanese govt-backed. Strategic for Japan deals.', commitmentAmount: 20000000, commitmentStatus: 'Committed', lastContacted: '2026-03-09', engagementScore: 80, intentScore: 90, kycStatus: 'Complete', accreditationStatus: 'Verified', connectionIds: ['c3', 'c7'], signals: [], activities: [{ id: 'a18', type: 'Meeting', date: '2026-03-09', description: 'Commitment letter signing', contactId: 'c17' }] },
  { id: 'c18', name: 'Hans Eriksson', title: 'Portfolio Manager', firm: 'AP7 Swedish Pension', email: 'heriksson@ap7.se', phone: '+46-8-555-1818', tags: ['Institutional', 'LP'], notes: 'Nordic pension. $80B AUM. ESG requirements.', commitmentAmount: 35000000, commitmentStatus: 'Intro', lastContacted: '2026-02-22', engagementScore: 28, intentScore: 22, kycStatus: 'Pending', accreditationStatus: 'Pending', connectionIds: ['c6', 'c13'], signals: [], activities: [{ id: 'a19', type: 'Email', date: '2026-02-22', description: 'Sent teaser deck', contactId: 'c18' }] },
];

export const pipelineDeals: PipelineDeal[] = contacts.map(c => ({
  id: `d-${c.id}`, contactId: c.id, stage: c.commitmentStatus || 'Prospect',
  amount: c.commitmentAmount || 0, probability: c.intentScore,
  nextStep: c.activities[0]?.description || 'Schedule intro call',
  lastActivity: c.lastContacted, createdAt: '2025-11-01'
}));

export const dataroomDocs: DataroomDoc[] = [
  { id: 'dr1', name: 'Sanbo Fund I - PPM', folder: 'Legal', type: 'PDF', size: '4.2 MB', uploadedAt: '2025-10-15', views: 47, avgTimeSpent: 1240, lastViewed: '2026-03-09', sharedWith: ['c1','c2','c3','c4','c5'], watermark: true, pageAnalytics: [{page:1,views:47,avgTime:30},{page:2,views:45,avgTime:120},{page:3,views:42,avgTime:90},{page:4,views:38,avgTime:180},{page:5,views:35,avgTime:60}] },
  { id: 'dr2', name: 'Limited Partnership Agreement', folder: 'Legal', type: 'PDF', size: '8.7 MB', uploadedAt: '2025-10-15', views: 38, avgTimeSpent: 2100, lastViewed: '2026-03-08', sharedWith: ['c1','c2','c3','c10'], watermark: true, pageAnalytics: [{page:1,views:38,avgTime:45},{page:2,views:36,avgTime:200},{page:3,views:34,avgTime:300},{page:4,views:30,avgTime:250}] },
  { id: 'dr3', name: 'Track Record Summary', folder: 'Performance', type: 'PDF', size: '2.1 MB', uploadedAt: '2025-11-01', views: 62, avgTimeSpent: 890, lastViewed: '2026-03-09', sharedWith: ['c1','c2','c3','c4','c5','c6','c8','c10','c11'], watermark: true, pageAnalytics: [{page:1,views:62,avgTime:60},{page:2,views:58,avgTime:150},{page:3,views:55,avgTime:120}] },
  { id: 'dr4', name: 'Investment Thesis Deck', folder: 'Marketing', type: 'PPTX', size: '15.3 MB', uploadedAt: '2025-09-20', views: 89, avgTimeSpent: 1560, lastViewed: '2026-03-09', sharedWith: ['c1','c2','c3','c4','c5','c6','c8','c9','c10','c11','c12','c13','c14','c15','c16','c17','c18'], watermark: false, pageAnalytics: [{page:1,views:89,avgTime:20},{page:2,views:85,avgTime:90},{page:3,views:80,avgTime:120},{page:4,views:75,avgTime:150},{page:5,views:70,avgTime:100},{page:6,views:65,avgTime:80}] },
  { id: 'dr5', name: 'Due Diligence Questionnaire', folder: 'DD Materials', type: 'PDF', size: '1.8 MB', uploadedAt: '2025-11-10', views: 31, avgTimeSpent: 960, lastViewed: '2026-03-07', sharedWith: ['c1','c2','c6','c8','c14','c16'], watermark: true, pageAnalytics: [{page:1,views:31,avgTime:80},{page:2,views:28,avgTime:200},{page:3,views:25,avgTime:180}] },
  { id: 'dr6', name: 'Team Bios & Org Chart', folder: 'Marketing', type: 'PDF', size: '3.5 MB', uploadedAt: '2025-09-20', views: 71, avgTimeSpent: 420, lastViewed: '2026-03-08', sharedWith: ['c1','c2','c3','c4','c5','c6','c8','c10','c11','c13','c14','c15'], watermark: false, pageAnalytics: [{page:1,views:71,avgTime:60},{page:2,views:65,avgTime:90}] },
  { id: 'dr7', name: 'ESG Policy & Framework', folder: 'Compliance', type: 'PDF', size: '1.2 MB', uploadedAt: '2025-12-01', views: 18, avgTimeSpent: 540, lastViewed: '2026-03-02', sharedWith: ['c2','c6','c13','c18'], watermark: false, pageAnalytics: [{page:1,views:18,avgTime:90},{page:2,views:15,avgTime:150}] },
  { id: 'dr8', name: 'Subscription Agreement Template', folder: 'Legal', type: 'PDF', size: '6.1 MB', uploadedAt: '2025-10-15', views: 22, avgTimeSpent: 1800, lastViewed: '2026-03-09', sharedWith: ['c1','c3','c7','c10','c17'], watermark: true, pageAnalytics: [{page:1,views:22,avgTime:120},{page:2,views:20,avgTime:300},{page:3,views:18,avgTime:250},{page:4,views:16,avgTime:200}] },
  { id: 'dr9', name: 'Side Letter Template', folder: 'Legal', type: 'PDF', size: '2.8 MB', uploadedAt: '2025-10-15', views: 15, avgTimeSpent: 900, lastViewed: '2026-03-05', sharedWith: ['c4','c10','c15'], watermark: true, pageAnalytics: [{page:1,views:15,avgTime:100},{page:2,views:12,avgTime:200}] },
  { id: 'dr10', name: 'Q4 2025 Portfolio Update', folder: 'Performance', type: 'PDF', size: '5.4 MB', uploadedAt: '2026-01-15', views: 55, avgTimeSpent: 780, lastViewed: '2026-03-08', sharedWith: ['c1','c2','c3','c4','c5','c10','c11','c15'], watermark: true, pageAnalytics: [{page:1,views:55,avgTime:40},{page:2,views:50,avgTime:120},{page:3,views:45,avgTime:100}] },
  { id: 'dr11', name: 'Reference Letters', folder: 'DD Materials', type: 'PDF', size: '0.8 MB', uploadedAt: '2025-11-20', views: 24, avgTimeSpent: 360, lastViewed: '2026-03-04', sharedWith: ['c2','c6','c8','c14','c16'], watermark: false, pageAnalytics: [{page:1,views:24,avgTime:90},{page:2,views:20,avgTime:80}] },
  { id: 'dr12', name: 'KYC/AML Compliance Guide', folder: 'Compliance', type: 'PDF', size: '1.5 MB', uploadedAt: '2025-12-01', views: 12, avgTimeSpent: 480, lastViewed: '2026-02-28', sharedWith: ['c1','c3','c7','c10','c17'], watermark: false, pageAnalytics: [{page:1,views:12,avgTime:120}] },
];

export const tasks: Task[] = [
  { id: 't1', title: 'Send updated DDQ to Ahmed Al-Rashid', dueDate: '2026-03-10', priority: 'High', status: 'Pending', contactId: 'c14', description: 'KIA requested additional operational DD materials', assignee: 'Sarah Chen', autoSuggested: false },
  { id: 't2', title: 'Follow up on David Okonkwo commitment timeline', dueDate: '2026-03-11', priority: 'High', status: 'Pending', contactId: 'c5', description: 'SWP board meeting next week - need to prep materials', assignee: 'Ken Watanabe', autoSuggested: true },
  { id: 't3', title: 'Schedule IC presentation for Elena Vasquez', dueDate: '2026-03-12', priority: 'Medium', status: 'Pending', contactId: 'c2', description: 'CalState IC meets monthly, need to get on agenda', assignee: 'Taido Nakamura', autoSuggested: false },
  { id: 't4', title: 'Prepare side letter for Margaret Liu co-invest', dueDate: '2026-03-10', priority: 'High', status: 'In Progress', contactId: 'c4', description: 'Legal review of co-invest MFN terms', assignee: 'Sarah Chen', autoSuggested: false },
  { id: 't5', title: 'Send teaser to Hans Eriksson', dueDate: '2026-03-13', priority: 'Low', status: 'Pending', contactId: 'c18', description: 'Initial outreach follow-up', assignee: 'Hiroki Tanaka', autoSuggested: true },
  { id: 't6', title: 'KYC collection for Robert Kim', dueDate: '2026-03-14', priority: 'Medium', status: 'In Progress', contactId: 'c11', description: 'Missing beneficial ownership docs', assignee: 'Sarah Chen', autoSuggested: false },
  { id: 't7', title: 'Prepare Q1 LP update draft', dueDate: '2026-03-15', priority: 'Medium', status: 'Pending', contactId: undefined, description: 'Quarterly update for existing investors', assignee: 'Hiroki Tanaka', autoSuggested: true },
  { id: 't8', title: 'Re-engage Li Wei after Beijing meeting', dueDate: '2026-03-16', priority: 'Low', status: 'Pending', contactId: 'c12', description: 'Cold for 3 weeks. Try new angle via Samsung connection.', assignee: 'Ken Watanabe', autoSuggested: true },
];

export const communications: Communication[] = [
  { id: 'com1', type: 'Meeting', date: '2026-03-09T10:00:00', contactId: 'c7', subject: 'Commitment Confirmation', summary: 'Kenji confirmed ¥1.5B commitment. Will sign this week.', transcript: 'Full transcript available...', aiSummary: 'Kenji Yamamoto (Yamamoto Family Trust) confirmed final commitment of ¥1.5B (~$10M). Sub docs to be signed by end of week. Expressed interest in co-invest opportunities for future deals. Noted preference for quarterly reporting in Japanese.', followUpCreated: true, commitments: ['Sign sub docs by Friday', 'Wire within 10 business days'], objections: [], nextSteps: ['Send sub doc package', 'Prepare Japanese quarterly template'] },
  { id: 'com2', type: 'Call', date: '2026-03-08T15:30:00', contactId: 'c15', subject: 'Term Negotiation', summary: 'Patricia wants MFN on fees. Pushing for advisory board seat.', transcript: 'Full transcript available...', aiSummary: 'Tiger Global (Patricia Nguyen) negotiating terms: requesting MFN on management fees, advisory board seat, and enhanced co-invest rights. Verbal soft circle at $30M pending IC approval next Tuesday. Key concern: fund size relative to deployment pace.', followUpCreated: true, commitments: ['IC decision by Tuesday', 'Send fee comparison analysis'], objections: ['Concerned about fund size vs deployment pace', 'Wants clearer co-invest allocation methodology'], nextSteps: ['Prepare fee analysis', 'Draft advisory board terms', 'Follow up post-IC'] },
  { id: 'com3', type: 'Meeting', date: '2026-03-07T09:00:00', contactId: 'c1', subject: 'Q1 Portfolio Review', summary: 'Strong engagement. James very positive on portfolio performance.', transcript: 'Full transcript available...', aiSummary: 'James Morrison (PPF) highly positive on Q4 performance. Discussed increasing commitment from $50M to $60M if Fund I performance continues. Mentioned colleague at Ontario Teachers who may be interested. Key topic: AI/ML portfolio companies performing ahead of plan.', followUpCreated: true, commitments: ['Explore $10M increase', 'Intro to Ontario Teachers contact'], objections: [], nextSteps: ['Send updated commitment letter for $60M option', 'Request Ontario Teachers intro'] },
];

export const sideLetters: SideLetter[] = [
  { id: 'sl1', contactId: 'c4', status: 'Under Review', terms: ['Co-invest rights on all deals >$10M', 'MFN on management fees', 'Quarterly reporting in Mandarin'], conflicts: ['MFN conflicts with standard 2% fee structure'], requestDate: '2026-03-04', approvedDate: undefined },
  { id: 'sl2', contactId: 'c10', status: 'Approved', terms: ['Advisory board seat', 'Annual meeting attendance rights', 'Enhanced reporting'], conflicts: [], requestDate: '2026-02-15', approvedDate: '2026-02-28' },
  { id: 'sl3', contactId: 'c15', status: 'Requested', terms: ['MFN on fees', 'Advisory board seat', 'Enhanced co-invest allocation', 'Fee offset for referrals'], conflicts: ['Advisory board seat - already at capacity (5/5)', 'Fee offset not in LPA'], requestDate: '2026-03-08', approvedDate: undefined },
];

export const closeProcesses: CloseProcess[] = [
  {
    id: 'cp1', closeNumber: 1, closeDate: '2026-04-01', status: 'Active', minimumCommitment: 5000000,
    investors: [
      { contactId: 'c1', kycComplete: true, accreditationComplete: true, sideLetterComplete: true, subDocStatus: 'Signed', signatureStatus: 'Fully Executed', wireStatus: 'Received', amount: 50000000 },
      { contactId: 'c3', kycComplete: true, accreditationComplete: true, sideLetterComplete: true, subDocStatus: 'Signed', signatureStatus: 'Fully Executed', wireStatus: 'Expected', amount: 25000000 },
      { contactId: 'c7', kycComplete: true, accreditationComplete: true, sideLetterComplete: true, subDocStatus: 'Sent', signatureStatus: 'Opened', wireStatus: 'Pending', amount: 10000000 },
      { contactId: 'c17', kycComplete: true, accreditationComplete: true, sideLetterComplete: true, subDocStatus: 'Sent', signatureStatus: 'Partially Signed', wireStatus: 'Pending', amount: 20000000 },
      { contactId: 'c10', kycComplete: true, accreditationComplete: true, sideLetterComplete: true, subDocStatus: 'Signed', signatureStatus: 'Fully Executed', wireStatus: 'Reconciled', amount: 20000000 },
    ]
  },
  {
    id: 'cp2', closeNumber: 2, closeDate: '2026-06-01', status: 'Planned', minimumCommitment: 5000000,
    investors: [
      { contactId: 'c2', kycComplete: false, accreditationComplete: true, sideLetterComplete: false, subDocStatus: 'Not Sent', signatureStatus: 'Not Sent', wireStatus: 'Pending', amount: 35000000 },
      { contactId: 'c4', kycComplete: true, accreditationComplete: true, sideLetterComplete: false, subDocStatus: 'Not Sent', signatureStatus: 'Not Sent', wireStatus: 'Pending', amount: 15000000 },
      { contactId: 'c5', kycComplete: false, accreditationComplete: false, sideLetterComplete: false, subDocStatus: 'Not Sent', signatureStatus: 'Not Sent', wireStatus: 'Pending', amount: 75000000 },
      { contactId: 'c11', kycComplete: false, accreditationComplete: true, sideLetterComplete: false, subDocStatus: 'Not Sent', signatureStatus: 'Not Sent', wireStatus: 'Pending', amount: 25000000 },
      { contactId: 'c15', kycComplete: true, accreditationComplete: true, sideLetterComplete: false, subDocStatus: 'Not Sent', signatureStatus: 'Not Sent', wireStatus: 'Pending', amount: 30000000 },
    ]
  }
];

export const dataroomFolders = ['Legal', 'Performance', 'Marketing', 'DD Materials', 'Compliance'];
