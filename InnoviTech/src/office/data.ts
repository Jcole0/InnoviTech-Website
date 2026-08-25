// ─── Types ───────────────────────────────────────────────────

export type Role =
  | 'admin'
  | 'management'
  | 'developer'
  | 'designer'
  | 'client'
  | 'finance'

export type UserStatus = 'online' | 'away' | 'offline'

export type User = {
  id: string
  name: string
  role: Role
  email: string
  initials: string
  department: string
  salary: number
  joinDate: string
  status: UserStatus
  phone: string
  bankName?: string
  bankAccount?: string
}

export type TaskStatus = 'backlog' | 'inprogress' | 'review' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'

export type Task = {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  assigneeId: string
  projectId: string
  dueDate: string
  tags: string[]
}

export type ProjectStatus = 'planning' | 'active' | 'review' | 'complete'

export type Project = {
  id: string
  name: string
  clientId: string
  description: string
  status: ProjectStatus
  progress: number
  startDate: string
  dueDate: string
  budget: number
  teamIds: string[]
  tasks: Task[]
}

export type Client = {
  id: string
  name: string
  company: string
  email: string
  phone: string
  initials: string
  projectIds: string[]
  totalPaid: number
  status: 'active' | 'inactive'
  joinDate: string
  country: string
  clientUserId?: string  // links to a User record when the client has portal access
}

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue'

export type InvoiceItem = {
  description: string
  qty: number
  rate: number
}

export type Invoice = {
  id: string
  number: string
  clientId: string
  projectId: string
  amount: number
  status: InvoiceStatus
  date: string
  dueDate: string
  items: InvoiceItem[]
}

export type LeaveType = 'annual' | 'sick' | 'emergency'
export type LeaveStatus = 'pending' | 'approved' | 'rejected'

export type LeaveRequest = {
  id: string
  employeeId: string
  type: LeaveType
  from: string
  to: string
  days: number
  status: LeaveStatus
  reason: string
}

export type MessageAttachment = {
  name: string
  url: string
  size: string
  mimeType: string
}

export type Message = {
  id: string
  senderId: string
  text: string
  time: string
  attachment?: MessageAttachment
}

export type Conversation = {
  id: string
  name: string
  memberIds: string[]
  messages: Message[]
  isGroup: boolean
}

// ─── Login roles & credentials ───────────────────────────────

export type DemoRole = {
  userId: string
  label: string
  description: string
}

export const demoRoles: DemoRole[] = [
  { userId: 'u1', label: 'Admin', description: 'Full system access' },
  { userId: 'u2', label: 'Project Manager', description: 'Manage operations & staff' },
  { userId: 'u3', label: 'Developer', description: 'Access assigned projects' },
  { userId: 'u4', label: 'Designer', description: 'Upload creative work' },
  { userId: 'u5', label: 'Client', description: 'Track projects & communicate' },
  { userId: 'u6', label: 'Finance Officer', description: 'Manage invoices & payments' },
]

export type UserCredential = { email: string; password: string; userId: string }

export const userCredentials: UserCredential[] = [
  { email: 'gideon@inovitech.com', password: 'admin@2026',   userId: 'u1' },
  { email: 'sarah@inovitech.com',  password: 'manager@2026', userId: 'u2' },
  { email: 'alex@inovitech.com',   password: 'dev@2026',     userId: 'u3' },
  { email: 'maria@inovitech.com',  password: 'design@2026',  userId: 'u4' },
  { email: 'john@techmart.com',    password: 'client@2026',  userId: 'u5' },
  { email: 'ben@inovitech.com',    password: 'finance@2026', userId: 'u6' },
]

// ─── Users ────────────────────────────────────────────────────

export const users: User[] = [
  {
    id: 'u1',
    name: 'Gideon Jones',
    role: 'admin',
    email: 'gideon@inovitech.com',
    initials: 'GJ',
    department: 'Leadership',
    salary: 8000,
    joinDate: '2020-01-15',
    status: 'online',
    phone: '+233 20 000 0001',
    bankName: 'GTBank Ghana',
    bankAccount: '0123456701',
  },
  {
    id: 'u2',
    name: 'Sarah Mensah',
    role: 'management',
    email: 'sarah@inovitech.com',
    initials: 'SM',
    department: 'Operations',
    salary: 5500,
    joinDate: '2021-03-01',
    status: 'online',
    phone: '+233 20 000 0002',
    bankName: 'Ecobank Ghana',
    bankAccount: '0234567802',
  },
  {
    id: 'u3',
    name: 'Alex Osei',
    role: 'developer',
    email: 'alex@inovitech.com',
    initials: 'AO',
    department: 'Engineering',
    salary: 4500,
    joinDate: '2021-06-10',
    status: 'away',
    phone: '+233 20 000 0003',
    bankName: 'Cal Bank',
    bankAccount: '0345678903',
  },
  {
    id: 'u4',
    name: 'Maria Ama',
    role: 'designer',
    email: 'maria@inovitech.com',
    initials: 'MA',
    department: 'Design',
    salary: 4000,
    joinDate: '2022-02-14',
    status: 'online',
    phone: '+233 20 000 0004',
    bankName: 'Stanbic Bank',
    bankAccount: '0456789004',
  },
  {
    id: 'u5',
    name: 'John Mensah',
    role: 'client',
    email: 'john@techmart.com',
    initials: 'JM',
    department: 'Client',
    salary: 0,
    joinDate: '2023-01-20',
    status: 'offline',
    phone: '+233 24 000 0005',
  },
  {
    id: 'u6',
    name: 'Ben Asare',
    role: 'finance',
    email: 'ben@inovitech.com',
    initials: 'BA',
    department: 'Finance',
    salary: 4200,
    joinDate: '2022-08-01',
    status: 'online',
    phone: '+233 20 000 0006',
    bankName: 'Absa Bank Ghana',
    bankAccount: '0567890105',
  },
]

// ─── Tasks ─────────────────────────────────────────────────────

export const allTasks: Task[] = [
  // Project p1 tasks
  {
    id: 't1',
    title: 'Design homepage mockup',
    description: 'Create Figma mockup for the e-commerce homepage with hero, products, and footer.',
    status: 'done',
    priority: 'high',
    assigneeId: 'u4',
    projectId: 'p1',
    dueDate: '2025-04-10',
    tags: ['Design', 'UI'],
  },
  {
    id: 't2',
    title: 'Build product catalog API',
    description: 'REST endpoints for listing, filtering, and searching products.',
    status: 'done',
    priority: 'high',
    assigneeId: 'u3',
    projectId: 'p1',
    dueDate: '2025-04-20',
    tags: ['Backend', 'API'],
  },
  {
    id: 't3',
    title: 'Implement checkout flow',
    description: 'Cart, shipping, and payment integration with Stripe.',
    status: 'inprogress',
    priority: 'high',
    assigneeId: 'u3',
    projectId: 'p1',
    dueDate: '2025-05-15',
    tags: ['Frontend', 'Payments'],
  },
  {
    id: 't4',
    title: 'Admin dashboard UI',
    description: 'Orders, inventory, analytics panels for store admin.',
    status: 'inprogress',
    priority: 'medium',
    assigneeId: 'u4',
    projectId: 'p1',
    dueDate: '2025-05-20',
    tags: ['UI', 'Admin'],
  },
  {
    id: 't5',
    title: 'Mobile responsiveness',
    description: 'Ensure all pages are fully responsive down to 320px.',
    status: 'review',
    priority: 'medium',
    assigneeId: 'u3',
    projectId: 'p1',
    dueDate: '2025-05-25',
    tags: ['Frontend', 'QA'],
  },
  {
    id: 't6',
    title: 'Performance audit',
    description: 'Lighthouse audit — target 90+ score on all metrics.',
    status: 'backlog',
    priority: 'low',
    assigneeId: 'u3',
    projectId: 'p1',
    dueDate: '2025-06-01',
    tags: ['Performance'],
  },
  // Project p2 tasks
  {
    id: 't7',
    title: 'Stakeholder requirements gathering',
    description: 'Interview school admin, teachers, and parents to capture requirements.',
    status: 'done',
    priority: 'high',
    assigneeId: 'u2',
    projectId: 'p2',
    dueDate: '2025-04-05',
    tags: ['Research'],
  },
  {
    id: 't8',
    title: 'Database schema design',
    description: 'ER diagram for students, classes, grades, attendance.',
    status: 'inprogress',
    priority: 'high',
    assigneeId: 'u3',
    projectId: 'p2',
    dueDate: '2025-05-10',
    tags: ['Backend', 'DB'],
  },
  {
    id: 't9',
    title: 'UI wireframes',
    description: 'Low-fidelity wireframes for student portal and teacher dashboard.',
    status: 'review',
    priority: 'medium',
    assigneeId: 'u4',
    projectId: 'p2',
    dueDate: '2025-05-12',
    tags: ['Design'],
  },
  {
    id: 't10',
    title: 'Authentication module',
    description: 'Multi-role login: admin, teacher, student, parent.',
    status: 'backlog',
    priority: 'high',
    assigneeId: 'u3',
    projectId: 'p2',
    dueDate: '2025-05-30',
    tags: ['Auth', 'Backend'],
  },
  // Project p3 tasks
  {
    id: 't11',
    title: 'Brand strategy document',
    description: 'Define positioning, tone of voice, and target audience.',
    status: 'done',
    priority: 'high',
    assigneeId: 'u2',
    projectId: 'p3',
    dueDate: '2025-03-20',
    tags: ['Strategy'],
  },
  {
    id: 't12',
    title: 'Logo concepts (3 directions)',
    description: 'Present 3 logo concepts with rationale for client review.',
    status: 'done',
    priority: 'high',
    assigneeId: 'u4',
    projectId: 'p3',
    dueDate: '2025-04-01',
    tags: ['Logo', 'Design'],
  },
  {
    id: 't13',
    title: 'Final logo refinement',
    description: 'Refine selected direction, prepare all file formats.',
    status: 'review',
    priority: 'high',
    assigneeId: 'u4',
    projectId: 'p3',
    dueDate: '2025-05-05',
    tags: ['Logo'],
  },
  {
    id: 't14',
    title: 'Brand guidelines document',
    description: 'Color, typography, spacing, usage rules — 20-page PDF.',
    status: 'inprogress',
    priority: 'medium',
    assigneeId: 'u4',
    projectId: 'p3',
    dueDate: '2025-05-20',
    tags: ['Branding', 'Design'],
  },
  // Project p4 tasks
  {
    id: 't15',
    title: '3D product modelling',
    description: 'High-poly model of the product in Blender.',
    status: 'done',
    priority: 'high',
    assigneeId: 'u4',
    projectId: 'p4',
    dueDate: '2025-03-15',
    tags: ['3D', 'Blender'],
  },
  {
    id: 't16',
    title: 'Texturing and materials',
    description: 'PBR textures, lighting setup, and environment.',
    status: 'done',
    priority: 'high',
    assigneeId: 'u4',
    projectId: 'p4',
    dueDate: '2025-03-30',
    tags: ['3D', 'Rendering'],
  },
  {
    id: 't17',
    title: 'Animation sequence',
    description: '30-second explainer animation with camera moves.',
    status: 'done',
    priority: 'high',
    assigneeId: 'u4',
    projectId: 'p4',
    dueDate: '2025-04-15',
    tags: ['Animation'],
  },
  {
    id: 't18',
    title: 'Final render and export',
    description: 'Render at 4K, export in MP4 and GIF formats.',
    status: 'done',
    priority: 'medium',
    assigneeId: 'u4',
    projectId: 'p4',
    dueDate: '2025-04-25',
    tags: ['Render', 'Export'],
  },
]

// ─── Projects ─────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: 'p1',
    name: 'TechMart E-Commerce Platform',
    clientId: 'c1',
    description: 'Full-featured online store with catalog, cart, Stripe payments, and admin dashboard.',
    status: 'active',
    progress: 65,
    startDate: '2025-03-01',
    dueDate: '2025-06-30',
    budget: 8500,
    teamIds: ['u1', 'u2', 'u3', 'u4'],
    tasks: allTasks.filter((t) => t.projectId === 'p1'),
  },
  {
    id: 'p2',
    name: 'ABC School Management System',
    clientId: 'c2',
    description: 'Student registration, attendance, grades, and parent communication portal.',
    status: 'planning',
    progress: 30,
    startDate: '2025-04-15',
    dueDate: '2025-08-31',
    budget: 6000,
    teamIds: ['u2', 'u3', 'u4'],
    tasks: allTasks.filter((t) => t.projectId === 'p2'),
  },
  {
    id: 'p3',
    name: 'StartupX Brand Identity',
    clientId: 'c3',
    description: 'Logo design, brand guidelines, social media kit, and print collateral.',
    status: 'review',
    progress: 80,
    startDate: '2025-03-10',
    dueDate: '2025-05-31',
    budget: 2800,
    teamIds: ['u2', 'u4'],
    tasks: allTasks.filter((t) => t.projectId === 'p3'),
  },
  {
    id: 'p4',
    name: 'GlobalBrand 3D Product Animation',
    clientId: 'c4',
    description: '30-second 3D animated product showcase for a global consumer brand launch.',
    status: 'complete',
    progress: 100,
    startDate: '2025-02-01',
    dueDate: '2025-04-30',
    budget: 4500,
    teamIds: ['u2', 'u4'],
    tasks: allTasks.filter((t) => t.projectId === 'p4'),
  },
]

// ─── Clients ──────────────────────────────────────────────────

export const clients: Client[] = [
  {
    id: 'c1',
    name: 'John Mensah',
    company: 'TechMart Ltd',
    email: 'john@techmart.com',
    phone: '+233 24 000 0005',
    initials: 'JM',
    projectIds: ['p1'],
    totalPaid: 5000,
    status: 'active',
    joinDate: '2025-02-28',
    country: 'Ghana',
    clientUserId: 'u5',
  },
  {
    id: 'c2',
    name: 'Dr. Abena Owusu',
    company: 'ABC School',
    email: 'abena@abcschool.edu',
    phone: '+233 24 000 0010',
    initials: 'AO',
    projectIds: ['p2'],
    totalPaid: 2000,
    status: 'active',
    joinDate: '2025-04-10',
    country: 'Ghana',
  },
  {
    id: 'c3',
    name: 'Kwame Boateng',
    company: 'StartupX Inc.',
    email: 'kwame@startupx.io',
    phone: '+233 50 000 0020',
    initials: 'KB',
    projectIds: ['p3'],
    totalPaid: 1400,
    status: 'active',
    joinDate: '2025-03-05',
    country: 'Ghana',
  },
  {
    id: 'c4',
    name: 'Claire Dubois',
    company: 'GlobalBrand Co.',
    email: 'claire@globalbrand.com',
    phone: '+33 6 00 00 00 40',
    initials: 'CD',
    projectIds: ['p4'],
    totalPaid: 4500,
    status: 'active',
    joinDate: '2025-01-20',
    country: 'France',
  },
]

// ─── Invoices ─────────────────────────────────────────────────

export const invoices: Invoice[] = [
  {
    id: 'inv1',
    number: 'INV-2025-001',
    clientId: 'c1',
    projectId: 'p1',
    amount: 3000,
    status: 'paid',
    date: '2025-03-15',
    dueDate: '2025-03-30',
    items: [
      { description: 'Website Discovery & Planning', qty: 1, rate: 800 },
      { description: 'UI/UX Design (Homepage + 5 pages)', qty: 1, rate: 1200 },
      { description: 'Frontend Development (Phase 1)', qty: 1, rate: 1000 },
    ],
  },
  {
    id: 'inv2',
    number: 'INV-2025-002',
    clientId: 'c1',
    projectId: 'p1',
    amount: 2000,
    status: 'sent',
    date: '2025-05-01',
    dueDate: '2025-05-15',
    items: [
      { description: 'Backend Development (Phase 2)', qty: 1, rate: 1500 },
      { description: 'Payment Integration', qty: 1, rate: 500 },
    ],
  },
  {
    id: 'inv3',
    number: 'INV-2025-003',
    clientId: 'c2',
    projectId: 'p2',
    amount: 2000,
    status: 'paid',
    date: '2025-04-20',
    dueDate: '2025-04-30',
    items: [
      { description: 'Project Kickoff & Requirements', qty: 1, rate: 500 },
      { description: 'Database Design & Architecture', qty: 1, rate: 800 },
      { description: 'UI Wireframes (10 screens)', qty: 1, rate: 700 },
    ],
  },
  {
    id: 'inv4',
    number: 'INV-2025-004',
    clientId: 'c3',
    projectId: 'p3',
    amount: 1400,
    status: 'overdue',
    date: '2025-04-01',
    dueDate: '2025-04-15',
    items: [
      { description: 'Brand Strategy & Research', qty: 1, rate: 400 },
      { description: 'Logo Design (3 concepts)', qty: 1, rate: 600 },
      { description: 'Initial Revisions', qty: 2, rate: 200 },
    ],
  },
  {
    id: 'inv5',
    number: 'INV-2025-005',
    clientId: 'c4',
    projectId: 'p4',
    amount: 4500,
    status: 'paid',
    date: '2025-04-30',
    dueDate: '2025-05-07',
    items: [
      { description: '3D Modelling & Texturing', qty: 1, rate: 1500 },
      { description: 'Animation Sequence (30s)', qty: 1, rate: 2000 },
      { description: 'Final Render (4K) + Delivery', qty: 1, rate: 1000 },
    ],
  },
  {
    id: 'inv6',
    number: 'INV-2025-006',
    clientId: 'c3',
    projectId: 'p3',
    amount: 1400,
    status: 'draft',
    date: '2025-05-20',
    dueDate: '2025-06-05',
    items: [
      { description: 'Final Logo Files & Formats', qty: 1, rate: 300 },
      { description: 'Brand Guidelines Document', qty: 1, rate: 800 },
      { description: 'Social Media Kit (10 templates)', qty: 1, rate: 300 },
    ],
  },
]

// ─── Leave requests ───────────────────────────────────────────

export const leaveRequests: LeaveRequest[] = [
  {
    id: 'lr1',
    employeeId: 'u3',
    type: 'annual',
    from: '2025-06-02',
    to: '2025-06-06',
    days: 5,
    status: 'approved',
    reason: 'Family vacation',
  },
  {
    id: 'lr2',
    employeeId: 'u4',
    type: 'sick',
    from: '2025-05-19',
    to: '2025-05-20',
    days: 2,
    status: 'approved',
    reason: 'Medical appointment',
  },
  {
    id: 'lr3',
    employeeId: 'u6',
    type: 'emergency',
    from: '2025-05-26',
    to: '2025-05-27',
    days: 2,
    status: 'pending',
    reason: 'Family emergency',
  },
  {
    id: 'lr4',
    employeeId: 'u3',
    type: 'annual',
    from: '2025-07-14',
    to: '2025-07-18',
    days: 5,
    status: 'pending',
    reason: 'Annual leave',
  },
]

// ─── Conversations ────────────────────────────────────────────

export const conversations: Conversation[] = [
  {
    id: 'cv1',
    name: 'Team General',
    isGroup: true,
    memberIds: ['u1', 'u2', 'u3', 'u4', 'u6'],
    messages: [
      { id: 'm1', senderId: 'u1', text: 'Good morning team! Big day today — TechMart demo at 3pm.', time: '08:02' },
      { id: 'm2', senderId: 'u2', text: 'On it! Slides are ready. Alex, is the checkout flow working?', time: '08:15' },
      { id: 'm3', senderId: 'u3', text: 'Yes, just fixed the last Stripe callback. All green.', time: '08:22' },
      { id: 'm4', senderId: 'u4', text: 'UI is polished. I will share the final screens in Figma now.', time: '08:30' },
      { id: 'm5', senderId: 'u1', text: 'Perfect. See everyone at 3pm. Let us make it count!', time: '08:35' },
    ],
  },
  {
    id: 'cv2',
    name: 'TechMart Project',
    isGroup: true,
    memberIds: ['u1', 'u2', 'u3', 'u4', 'u5'],
    messages: [
      { id: 'm6', senderId: 'u5', text: 'Hi team, can I see a preview of the homepage?', time: '10:00' },
      { id: 'm7', senderId: 'u2', text: 'Of course John, sending the staging link now.', time: '10:05' },
      { id: 'm8', senderId: 'u5', text: 'This looks incredible! I love the product filter. One small change — can the hero button say "Shop Now" instead of "Browse"?', time: '10:20' },
      { id: 'm9', senderId: 'u3', text: 'Done. Deployed in 2 minutes.', time: '10:22' },
      { id: 'm10', senderId: 'u5', text: 'Perfect. You guys are fast!', time: '10:25' },
    ],
  },
  {
    id: 'cv3',
    name: 'Design Team',
    isGroup: true,
    memberIds: ['u2', 'u4'],
    messages: [
      { id: 'm11', senderId: 'u4', text: 'Sarah, I have uploaded the StartupX logo final files to Drive.', time: '14:00' },
      { id: 'm12', senderId: 'u2', text: 'Thank you Maria. I will review and send to Kwame for approval.', time: '14:10' },
      { id: 'm13', senderId: 'u4', text: 'Also started on the brand guidelines. Will have a draft by Friday.', time: '14:12' },
      { id: 'm14', senderId: 'u2', text: 'Great work. The client is very happy so far.', time: '14:20' },
    ],
  },
]

// ─── Activity feed ─────────────────────────────────────────────

export type ActivityItem = {
  id: string
  userId: string
  action: string
  target: string
  time: string
}

export const activityFeed: ActivityItem[] = [
  { id: 'a1', userId: 'u3', action: 'completed task', target: 'Build product catalog API', time: '2h ago' },
  { id: 'a2', userId: 'u4', action: 'moved task to Review', target: 'Mobile responsiveness', time: '3h ago' },
  { id: 'a3', userId: 'u6', action: 'marked invoice paid', target: 'INV-2025-005', time: '5h ago' },
  { id: 'a4', userId: 'u2', action: 'approved leave for', target: 'Maria Ama', time: '1d ago' },
  { id: 'a5', userId: 'u4', action: 'uploaded designs for', target: 'StartupX Brand Identity', time: '1d ago' },
  { id: 'a6', userId: 'u1', action: 'created project', target: 'ABC School Management System', time: '2d ago' },
]

// ═══════════════════════════════════════════════════
// PHASE 4 — CLIENT PORTAL DATA
// ═══════════════════════════════════════════════════

// ─── Design Approvals ─────────────────────────────

export type ApprovalStatus = 'pending' | 'approved' | 'revision'

export type DesignFile = {
  id: string
  projectId: string
  title: string
  description: string
  uploadedBy: string
  uploadedAt: string
  fileType: 'mockup' | 'prototype' | 'asset' | 'document'
  status: ApprovalStatus
  version: number
  clientComment: string
  icon: string
  accent: string
  objectUrl?: string
  fileName?: string
}

export const designFiles: DesignFile[] = [
  {
    id: 'df1',
    projectId: 'p1',
    title: 'Homepage Mockup v2',
    description: 'Full homepage design including hero, services grid, and footer.',
    uploadedBy: 'u4',
    uploadedAt: '2025-05-10',
    fileType: 'mockup',
    status: 'approved',
    version: 2,
    clientComment: 'Love it! The hero section is exactly what we envisioned.',
    icon: '◈',
    accent: 'rgba(6,182,212,0.25)',
  },
  {
    id: 'df2',
    projectId: 'p1',
    title: 'Product Listing Page',
    description: 'Product catalog with filter sidebar, grid/list toggle, and pagination.',
    uploadedBy: 'u4',
    uploadedAt: '2025-05-14',
    fileType: 'mockup',
    status: 'revision',
    version: 1,
    clientComment: 'Can we move the filters to the top instead of the side? And make the product cards slightly larger.',
    icon: '◎',
    accent: 'rgba(139,92,246,0.25)',
  },
  {
    id: 'df3',
    projectId: 'p1',
    title: 'Checkout Flow Prototype',
    description: 'Interactive Figma prototype for the 3-step checkout: Cart, Shipping, Payment.',
    uploadedBy: 'u4',
    uploadedAt: '2025-05-18',
    fileType: 'prototype',
    status: 'pending',
    version: 1,
    clientComment: '',
    icon: '◆',
    accent: 'rgba(16,185,129,0.2)',
  },
  {
    id: 'df4',
    projectId: 'p1',
    title: 'Admin Dashboard Design',
    description: 'Orders, inventory, analytics, and user management panels.',
    uploadedBy: 'u4',
    uploadedAt: '2025-05-20',
    fileType: 'mockup',
    status: 'pending',
    version: 1,
    clientComment: '',
    icon: '▣',
    accent: 'rgba(245,158,11,0.2)',
  },
  {
    id: 'df5',
    projectId: 'p3',
    title: 'Logo Final Package',
    description: 'Final logo files in SVG, PNG (all sizes), and PDF formats.',
    uploadedBy: 'u4',
    uploadedAt: '2025-05-08',
    fileType: 'asset',
    status: 'approved',
    version: 3,
    clientComment: 'Perfect. This is exactly right.',
    icon: '◇',
    accent: 'rgba(245,158,11,0.25)',
  },
  {
    id: 'df6',
    projectId: 'p3',
    title: 'Brand Guidelines Document',
    description: '24-page brand guidelines covering color, typography, spacing, and usage.',
    uploadedBy: 'u4',
    uploadedAt: '2025-05-21',
    fileType: 'document',
    status: 'pending',
    version: 1,
    clientComment: '',
    icon: '⬡',
    accent: 'rgba(139,92,246,0.2)',
  },
]

// ─── Project Milestones ───────────────────────────

export type MilestoneStatus = 'complete' | 'active' | 'upcoming'

export type Milestone = {
  id: string
  projectId: string
  title: string
  description: string
  dueDate: string
  completedDate: string
  status: MilestoneStatus
  deliverables: string[]
}

export const milestones: Milestone[] = [
  {
    id: 'ms1',
    projectId: 'p1',
    title: 'Discovery & Planning',
    description: 'Requirements gathering, scope definition, and project roadmap.',
    dueDate: '2025-03-15',
    completedDate: '2025-03-14',
    status: 'complete',
    deliverables: ['Project brief', 'Technical spec', 'Timeline'],
  },
  {
    id: 'ms2',
    projectId: 'p1',
    title: 'Design Phase',
    description: 'UI/UX design for all pages — mockups, prototypes, and client approval.',
    dueDate: '2025-04-20',
    completedDate: '2025-04-22',
    status: 'complete',
    deliverables: ['Homepage mockup', 'Product pages', 'Checkout flow', 'Admin panel'],
  },
  {
    id: 'ms3',
    projectId: 'p1',
    title: 'Frontend Development',
    description: 'Building all pages and components from approved designs.',
    dueDate: '2025-05-20',
    completedDate: '',
    status: 'active',
    deliverables: ['Homepage', 'Product catalog', 'Cart & checkout', 'User account'],
  },
  {
    id: 'ms4',
    projectId: 'p1',
    title: 'Backend & Integrations',
    description: 'API development, database setup, Stripe and shipping integrations.',
    dueDate: '2025-06-10',
    completedDate: '',
    status: 'upcoming',
    deliverables: ['Product API', 'Orders API', 'Stripe payments', 'Email notifications'],
  },
  {
    id: 'ms5',
    projectId: 'p1',
    title: 'Testing & QA',
    description: 'Cross-browser testing, performance audit, and bug fixing.',
    dueDate: '2025-06-20',
    completedDate: '',
    status: 'upcoming',
    deliverables: ['QA report', 'Performance audit', 'Bug fixes'],
  },
  {
    id: 'ms6',
    projectId: 'p1',
    title: 'Launch',
    description: 'Production deployment, domain setup, and go-live.',
    dueDate: '2025-06-30',
    completedDate: '',
    status: 'upcoming',
    deliverables: ['Live website', 'Admin training', 'Handover docs'],
  },
  // Project p3 milestones
  {
    id: 'ms7',
    projectId: 'p3',
    title: 'Brand Research',
    description: 'Competitor analysis, mood boards, and brand positioning.',
    dueDate: '2025-03-20',
    completedDate: '2025-03-19',
    status: 'complete',
    deliverables: ['Research report', 'Mood board', 'Positioning document'],
  },
  {
    id: 'ms8',
    projectId: 'p3',
    title: 'Logo Design',
    description: 'Three logo concepts presented, one selected and refined.',
    dueDate: '2025-04-15',
    completedDate: '2025-04-18',
    status: 'complete',
    deliverables: ['3 logo concepts', 'Final logo files', 'Usage variations'],
  },
  {
    id: 'ms9',
    projectId: 'p3',
    title: 'Brand Guidelines',
    description: 'Full brand guidelines document and social media kit.',
    dueDate: '2025-05-31',
    completedDate: '',
    status: 'active',
    deliverables: ['Brand guidelines PDF', 'Social media templates', 'Print templates'],
  },
]

// ─── Support Tickets ──────────────────────────────

export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed'
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent'

export type TicketReply = {
  id: string
  senderId: string
  message: string
  time: string
  isStaff: boolean
}

export type Ticket = {
  id: string
  number: string
  title: string
  description: string
  clientId: string
  projectId: string
  status: TicketStatus
  priority: TicketPriority
  createdAt: string
  updatedAt: string
  category: string
  replies: TicketReply[]
}

export const tickets: Ticket[] = [
  {
    id: 'tkt1',
    number: 'TKT-001',
    title: 'Product filter not working on mobile',
    description: 'When I tap the filter icon on my phone, the filter panel opens but the results do not update when I select a category.',
    clientId: 'c1',
    projectId: 'p1',
    status: 'resolved',
    priority: 'high',
    createdAt: '2025-05-12',
    updatedAt: '2025-05-13',
    category: 'Bug Report',
    replies: [
      {
        id: 'r1',
        senderId: 'u5',
        message: 'When I tap the filter icon on my phone, the filter panel opens but the results do not update when I select a category.',
        time: '2025-05-12 10:30',
        isStaff: false,
      },
      {
        id: 'r2',
        senderId: 'u3',
        message: 'Thank you for reporting this John. I have reproduced the issue on iOS Safari. It is a state management bug on mobile viewports. Fix will be deployed within the hour.',
        time: '2025-05-12 11:05',
        isStaff: true,
      },
      {
        id: 'r3',
        senderId: 'u3',
        message: 'Fix deployed to staging. Please test and confirm.',
        time: '2025-05-12 12:00',
        isStaff: true,
      },
      {
        id: 'r4',
        senderId: 'u5',
        message: 'Confirmed, working perfectly now. Thank you for the quick fix!',
        time: '2025-05-13 09:00',
        isStaff: false,
      },
    ],
  },
  {
    id: 'tkt2',
    number: 'TKT-002',
    title: 'Add WhatsApp icon to product pages',
    description: 'Please add a "Chat on WhatsApp" button to each product page so customers can ask questions before buying.',
    clientId: 'c1',
    projectId: 'p1',
    status: 'in_progress',
    priority: 'medium',
    createdAt: '2025-05-15',
    updatedAt: '2025-05-16',
    category: 'Change Request',
    replies: [
      {
        id: 'r5',
        senderId: 'u5',
        message: 'Please add a "Chat on WhatsApp" button to each product page so customers can ask questions before buying.',
        time: '2025-05-15 14:00',
        isStaff: false,
      },
      {
        id: 'r6',
        senderId: 'u2',
        message: 'Great idea! This will be included in the current sprint. We will have it ready by end of week.',
        time: '2025-05-16 09:30',
        isStaff: true,
      },
    ],
  },
  {
    id: 'tkt3',
    number: 'TKT-003',
    title: 'Request for progress update on backend',
    description: 'Can we get an update on where the backend development currently stands? We have a stakeholder meeting on Friday.',
    clientId: 'c1',
    projectId: 'p1',
    status: 'open',
    priority: 'low',
    createdAt: '2025-05-20',
    updatedAt: '2025-05-20',
    category: 'General Inquiry',
    replies: [
      {
        id: 'r7',
        senderId: 'u5',
        message: 'Can we get an update on where the backend development currently stands? We have a stakeholder meeting on Friday.',
        time: '2025-05-20 16:00',
        isStaff: false,
      },
    ],
  },
]

// ─── Notifications ────────────────────────────────

export type NotifType = 'approval' | 'invoice' | 'message' | 'ticket' | 'milestone' | 'general'

export type Notification = {
  id: string
  userId: string
  type: NotifType
  title: string
  body: string
  time: string
  read: boolean
  link: string
}

export const notifications: Notification[] = [
  {
    id: 'n1',
    userId: 'u5',
    type: 'approval',
    title: 'Design awaiting your approval',
    body: 'Checkout Flow Prototype is ready for your review.',
    time: '10 min ago',
    read: false,
    link: '/office/approvals',
  },
  {
    id: 'n2',
    userId: 'u5',
    type: 'invoice',
    title: 'New invoice issued',
    body: 'INV-2025-002 for $2,000 is due on 15 May.',
    time: '2h ago',
    read: false,
    link: '/office/payments',
  },
  {
    id: 'n3',
    userId: 'u5',
    type: 'ticket',
    title: 'Ticket TKT-001 resolved',
    body: 'The mobile filter bug has been fixed and confirmed.',
    time: '1d ago',
    read: true,
    link: '/office/tickets',
  },
  {
    id: 'n4',
    userId: 'u5',
    type: 'milestone',
    title: 'Milestone complete',
    body: 'Design Phase has been completed successfully.',
    time: '3d ago',
    read: true,
    link: '/office/timeline',
  },
  // Staff notifications
  {
    id: 'n5',
    userId: 'u1',
    type: 'approval',
    title: 'Client requested revisions',
    body: 'John Mensah requested changes to Product Listing Page.',
    time: '1h ago',
    read: false,
    link: '/office/approvals',
  },
  {
    id: 'n6',
    userId: 'u1',
    type: 'ticket',
    title: 'New support ticket',
    body: 'TKT-003: Request for progress update on backend.',
    time: '5h ago',
    read: false,
    link: '/office/tickets',
  },
  {
    id: 'n7',
    userId: 'u2',
    type: 'general',
    title: 'Leave request pending',
    body: 'Ben Asare has submitted an emergency leave request.',
    time: '6h ago',
    read: false,
    link: '/office/hr',
  },
]

// ─── Payment records ──────────────────────────────

export type PaymentMethod = 'card' | 'bank' | 'mobile_money'

export type Payment = {
  id: string
  invoiceId: string
  amount: number
  method: PaymentMethod
  date: string
  reference: string
}

export const payments: Payment[] = [
  { id: 'pay1', invoiceId: 'inv1', amount: 3000, method: 'card', date: '2025-03-28', reference: 'ch_3N2aXqCyn1' },
  { id: 'pay2', invoiceId: 'inv3', amount: 2000, method: 'bank', date: '2025-04-28', reference: 'WIRE-20250428' },
  { id: 'pay3', invoiceId: 'inv5', amount: 4500, method: 'card', date: '2025-05-03', reference: 'ch_4M1bYrDzo2' },
]

// ─── Analytics ────────────────────────────────────

export type MonthStat = {
  month: string
  revenue: number
  invoiced: number
  tickets: number
}

export const monthlyStats: MonthStat[] = [
  { month: 'Nov', revenue: 4200,  invoiced: 5000,  tickets: 3 },
  { month: 'Dec', revenue: 3800,  invoiced: 4500,  tickets: 5 },
  { month: 'Jan', revenue: 6500,  invoiced: 7000,  tickets: 4 },
  { month: 'Feb', revenue: 5800,  invoiced: 6200,  tickets: 6 },
  { month: 'Mar', revenue: 8200,  invoiced: 9000,  tickets: 2 },
  { month: 'Apr', revenue: 7400,  invoiced: 8500,  tickets: 7 },
  { month: 'May', revenue: 9500,  invoiced: 10200, tickets: 4 },
]

// ─── Documents ────────────────────────────────────

export type DocCategory = 'contract' | 'brief' | 'design' | 'report' | 'invoice' | 'other'
export type DocFileType = 'pdf' | 'docx' | 'xlsx' | 'png' | 'zip' | 'figma'

export type Document = {
  id: string
  name: string
  description: string
  fileType: DocFileType
  category: DocCategory
  projectId: string | null
  uploadedBy: string
  uploadedAt: string
  size: string
  access: Role[]
  objectUrl?: string
}

export const documents: Document[] = [
  {
    id: 'doc1',
    name: 'InoviTech-Mensah-Contract-2025.pdf',
    description: 'Service agreement and terms for the ShopEase e-commerce project.',
    fileType: 'pdf',
    category: 'contract',
    projectId: 'p1',
    uploadedBy: 'u1',
    uploadedAt: '2025-01-05',
    size: '340 KB',
    access: ['admin', 'management', 'finance', 'client'],
  },
  {
    id: 'doc2',
    name: 'ShopEase-Project-Brief.docx',
    description: 'Detailed project scope, objectives, and technical requirements.',
    fileType: 'docx',
    category: 'brief',
    projectId: 'p1',
    uploadedBy: 'u2',
    uploadedAt: '2025-01-08',
    size: '128 KB',
    access: ['admin', 'management', 'developer', 'designer', 'client'],
  },
  {
    id: 'doc3',
    name: 'ShopEase-UI-Design-v3.figma',
    description: 'Final Figma design file for the ShopEase web and mobile interfaces.',
    fileType: 'figma',
    category: 'design',
    projectId: 'p1',
    uploadedBy: 'u4',
    uploadedAt: '2025-02-14',
    size: '8.2 MB',
    access: ['admin', 'management', 'developer', 'designer', 'client'],
  },
  {
    id: 'doc4',
    name: 'Q1-2025-Financial-Report.xlsx',
    description: 'Revenue breakdown, expenses, and profit margins for Q1 2025.',
    fileType: 'xlsx',
    category: 'report',
    projectId: null,
    uploadedBy: 'u3',
    uploadedAt: '2025-04-02',
    size: '214 KB',
    access: ['admin', 'management', 'finance'],
  },
  {
    id: 'doc5',
    name: 'Brand-Asset-Pack-v2.zip',
    description: 'Logos, icons, and brand guidelines for InoviTech client deliverables.',
    fileType: 'zip',
    category: 'design',
    projectId: null,
    uploadedBy: 'u4',
    uploadedAt: '2025-03-10',
    size: '45.6 MB',
    access: ['admin', 'management', 'developer', 'designer'],
  },
  {
    id: 'doc6',
    name: 'RealEstate-NDA-Signed.pdf',
    description: 'Non-disclosure agreement for the Kofi Properties project.',
    fileType: 'pdf',
    category: 'contract',
    projectId: 'p2',
    uploadedBy: 'u1',
    uploadedAt: '2025-02-01',
    size: '180 KB',
    access: ['admin', 'management', 'finance'],
  },
  {
    id: 'doc7',
    name: 'Team-Performance-Review-H1.docx',
    description: 'First-half performance reviews and appraisal notes for all staff.',
    fileType: 'docx',
    category: 'report',
    projectId: null,
    uploadedBy: 'u2',
    uploadedAt: '2025-07-01',
    size: '95 KB',
    access: ['admin', 'management'],
  },
  {
    id: 'doc8',
    name: 'INV-2025-001.pdf',
    description: 'Invoice for ShopEase Phase 1 completion milestone.',
    fileType: 'pdf',
    category: 'invoice',
    projectId: 'p1',
    uploadedBy: 'u3',
    uploadedAt: '2025-03-20',
    size: '64 KB',
    access: ['admin', 'management', 'finance', 'client'],
  },
  {
    id: 'doc9',
    name: 'Mobile-App-Wireframes.png',
    description: 'Low-fidelity wireframes for the FoodApp mobile application screens.',
    fileType: 'png',
    category: 'design',
    projectId: 'p3',
    uploadedBy: 'u4',
    uploadedAt: '2025-04-18',
    size: '3.1 MB',
    access: ['admin', 'management', 'developer', 'designer', 'client'],
  },
]

// ─── Calendar Events ──────────────────────────────────────────

export type CalendarEventType = 'meeting' | 'deadline' | 'review' | 'holiday' | 'other'

export type CalendarEvent = {
  id: string
  title: string
  date: string
  endDate?: string
  startTime?: string
  endTime?: string
  type: CalendarEventType
  attendeeIds: string[]
  description: string
  location?: string
  createdBy: string
}

export const calendarEvents: CalendarEvent[] = [
  {
    id: 'ev1',
    title: 'Weekly Team Standup',
    date: '2026-05-28',
    startTime: '09:00',
    endTime: '09:30',
    type: 'meeting',
    attendeeIds: ['u1', 'u2', 'u3', 'u4'],
    description: 'Weekly progress sync for all team members.',
    location: 'Virtual (Google Meet)',
    createdBy: 'u1',
  },
  {
    id: 'ev2',
    title: 'TechMart Project Review',
    date: '2026-05-30',
    startTime: '14:00',
    endTime: '15:00',
    type: 'review',
    attendeeIds: ['u1', 'u2', 'u5'],
    description: 'Mid-project review with TechMart client. Covering frontend progress and upcoming backend sprint.',
    location: 'Zoom',
    createdBy: 'u2',
  },
  {
    id: 'ev3',
    title: 'INV-2026-003 Payment Due',
    date: '2026-06-01',
    type: 'deadline',
    attendeeIds: ['u6', 'u1'],
    description: 'Payment deadline for INV-2026-003. Follow up with client if not received.',
    createdBy: 'u6',
  },
  {
    id: 'ev4',
    title: 'Q2 Performance Review',
    date: '2026-06-05',
    startTime: '10:00',
    endTime: '11:30',
    type: 'meeting',
    attendeeIds: ['u1', 'u2', 'u6'],
    description: 'Quarterly analytics and performance review. Reviewing revenue, project completion rate, and team KPIs.',
    location: 'Virtual',
    createdBy: 'u1',
  },
  {
    id: 'ev5',
    title: 'GreenLife Rebrand Handoff',
    date: '2026-06-10',
    startTime: '13:00',
    endTime: '14:00',
    type: 'deadline',
    attendeeIds: ['u4', 'u2', 'u3'],
    description: 'Final design assets to be handed off to the development team for implementation.',
    createdBy: 'u2',
  },
  {
    id: 'ev6',
    title: 'New Employee Onboarding',
    date: '2026-06-15',
    startTime: '09:00',
    endTime: '12:00',
    type: 'other',
    attendeeIds: ['u1', 'u2'],
    description: 'Full onboarding session for new team member. Covers systems access, workflows, and team introductions.',
    location: 'Main Office',
    createdBy: 'u1',
  },
  {
    id: 'ev7',
    title: 'Client Design Presentation',
    date: '2026-06-18',
    startTime: '11:00',
    endTime: '12:00',
    type: 'review',
    attendeeIds: ['u2', 'u4', 'u5'],
    description: 'Presenting the final brand identity concepts to TechMart for selection.',
    location: 'Zoom',
    createdBy: 'u2',
  },
  {
    id: 'ev8',
    title: 'Mid-Year Company Townhall',
    date: '2026-06-30',
    startTime: '16:00',
    endTime: '17:00',
    type: 'meeting',
    attendeeIds: ['u1', 'u2', 'u3', 'u4', 'u6'],
    description: 'All-hands meeting reviewing H1 performance, announcing H2 goals, and open Q&A.',
    location: 'Virtual (Google Meet)',
    createdBy: 'u1',
  },
]
