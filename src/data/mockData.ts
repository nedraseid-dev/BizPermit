import type { BusinessRecord, PermitRecord } from '../lib/permitLogic';

export const SUB_CITIES = [
  'Bole',
  'Kirkos',
  'Yeka',
  'Arada',
  'Lideta',
  'Nifas Silk-Lafto',
  'Addis Ketema',
  'Gullele',
  'Kolfe Keranio',
  'Akaky Kaliti',
  'Lemi Kura',
];

export const SECTORS = [
  'Food & Beverage',
  'Technology',
  'Construction',
  'Retail & Trade',
  'Healthcare',
  'Logistics',
  'Hospitality',
  'Manufacturing',
];

export const PERMIT_TYPES = [
  'Trade License',
  'Health Certificate',
  'Signage Permit',
  'Fire Safety',
  'Environmental Clearance',
];

export const MOCK_BUSINESSES: BusinessRecord[] = [
  {
    id: 'b1',
    name: 'Habesha Restaurant PLC',
    amharicName: 'ሐበሻ ሬስቶራንት ኃ.የተ.የግ.ማ',
    tin: '0012345678',
    owner: 'Dawit Bekele',
    sector: 'Food & Beverage',
    subCity: 'Bole',
    woreda: '03',
    permitsCount: 3,
    status: 'Active',
    registrationDate: '2021-03-14',
    phone: '+251 911 234 567',
    email: 'dawit.bekele@habesha.com',
    telegram: '@dawit_habesha',
    coordinates: '8.9956° N, 38.7892° E',
  },
  {
    id: 'b2',
    name: 'Abyssinia Tech Solutions',
    amharicName: 'አቢሲኒያ ቴክ ሶሉሽንስ',
    tin: '0023456789',
    owner: 'Sara Tadesse',
    sector: 'Technology',
    subCity: 'Kirkos',
    woreda: '08',
    permitsCount: 2,
    status: 'Active',
    registrationDate: '2022-06-19',
    phone: '+251 912 345 678',
    email: 'sara@abyssiniatech.et',
    telegram: '@sara_abyssinia',
    coordinates: '9.0084° N, 38.7612° E',
  },
  {
    id: 'b3',
    name: 'Nile Construction Group',
    amharicName: 'ናይል ኮንስትራክሽን ግሩፕ',
    tin: '0034567890',
    owner: 'Yohannes Haile',
    sector: 'Construction',
    subCity: 'Yeka',
    woreda: '05',
    permitsCount: 4,
    status: 'Active',
    registrationDate: '2019-11-02',
    phone: '+251 913 456 789',
    email: 'yohannes@nilebuild.et',
    telegram: '@yohannes_nile',
    coordinates: '9.0231° N, 38.8015° E',
  },
  {
    id: 'b4',
    name: 'Entoto Specialty Coffee Roasters',
    amharicName: 'እንጦጦ ልዩ ቡና መቁያ',
    tin: '0045678901',
    owner: 'Meron Alemu',
    sector: 'Food & Beverage',
    subCity: 'Arada',
    woreda: '02',
    permitsCount: 2,
    status: 'Active',
    registrationDate: '2023-01-25',
    phone: '+251 911 876 543',
    email: 'meron@entotocoffee.et',
    telegram: '@meron_coffee',
    coordinates: '9.0365° N, 38.7523° E',
  },
  {
    id: 'b5',
    name: 'Zemen Pharma & Medical Supply',
    amharicName: 'ዘመን ፋርማ እና ህክምና አቅርቦት',
    tin: '0056789012',
    owner: 'Dr. Elias Kebede',
    sector: 'Healthcare',
    subCity: 'Lideta',
    woreda: '04',
    permitsCount: 3,
    status: 'Active',
    registrationDate: '2020-08-12',
    phone: '+251 911 445 566',
    email: 'elias@zemenpharma.et',
    telegram: '@dr_elias_zemen',
    coordinates: '9.0112° N, 38.7389° E',
  },
  {
    id: 'b6',
    name: 'Merkato Grand Trading PLC',
    amharicName: 'መርካቶ ግራንድ ትሬዲንግ',
    tin: '0067890123',
    owner: 'Abebe Kassahun',
    sector: 'Retail & Trade',
    subCity: 'Addis Ketema',
    woreda: '01',
    permitsCount: 1,
    status: 'Pending Review',
    registrationDate: '2024-02-10',
    phone: '+251 911 998 877',
    email: 'abebe@merkatotrade.et',
    telegram: '@abebe_merkato',
    coordinates: '9.0319° N, 38.7371° E',
  },
  {
    id: 'b7',
    name: 'Ethio-Horizon Freight & Logistics',
    amharicName: 'ኢትዮ-ሆራይዘን ትራንስፖርት እና ሎጂስቲክስ',
    tin: '0078901234',
    owner: 'Mulugeta Tesfaye',
    sector: 'Logistics',
    subCity: 'Akaky Kaliti',
    woreda: '07',
    permitsCount: 2,
    status: 'Suspended',
    registrationDate: '2018-05-30',
    phone: '+251 911 332 211',
    email: 'mulugeta@ethiohorizon.et',
    telegram: '@mulugeta_freight',
    coordinates: '8.8952° N, 38.7891° E',
  },
];

export const MOCK_PERMITS: PermitRecord[] = [
  {
    id: 'p1',
    permitNumber: 'BP-2024-0012',
    businessId: 'b1',
    businessName: 'Habesha Restaurant PLC',
    owner: 'Dawit Bekele',
    type: 'Trade License',
    issueDate: '2025-05-12',
    expiryDate: '2026-05-12',
    status: 'Active',
    daysLeft: 22,
  },
  {
    id: 'p2',
    permitNumber: 'BP-2024-0045',
    businessId: 'b1',
    businessName: 'Habesha Restaurant PLC',
    owner: 'Dawit Bekele',
    type: 'Health Certificate',
    issueDate: '2025-10-01',
    expiryDate: '2026-10-01',
    status: 'Active',
    daysLeft: 164,
  },
  {
    id: 'p3',
    permitNumber: 'BP-2024-0089',
    businessId: 'b2',
    businessName: 'Abyssinia Tech Solutions',
    owner: 'Sara Tadesse',
    type: 'Trade License',
    issueDate: '2025-11-15',
    expiryDate: '2026-11-15',
    status: 'Active',
    daysLeft: 209,
  },
  {
    id: 'p4',
    permitNumber: 'BP-2024-0112',
    businessId: 'b3',
    businessName: 'Nile Construction Group',
    owner: 'Yohannes Haile',
    type: 'Environmental Clearance',
    issueDate: '2026-04-02',
    expiryDate: '2027-04-02',
    status: 'Pending',
    daysLeft: 347,
  },
  {
    id: 'p5',
    permitNumber: 'BP-2024-0156',
    businessId: 'b4',
    businessName: 'Entoto Specialty Coffee Roasters',
    owner: 'Meron Alemu',
    type: 'Fire Safety',
    issueDate: '2025-05-01',
    expiryDate: '2026-05-01',
    status: 'Active',
    daysLeft: 11,
  },
  {
    id: 'p6',
    permitNumber: 'BP-2023-0112',
    businessId: 'b5',
    businessName: 'Zemen Pharma & Medical Supply',
    owner: 'Dr. Elias Kebede',
    type: 'Health Certificate',
    issueDate: '2025-01-10',
    expiryDate: '2026-01-10',
    status: 'Expired',
    daysLeft: -100,
  },
  {
    id: 'p7',
    permitNumber: 'BP-2024-9988',
    businessId: 'b7',
    businessName: 'Ethio-Horizon Freight & Logistics',
    owner: 'Mulugeta Tesfaye',
    type: 'Signage Permit',
    issueDate: '2025-03-01',
    expiryDate: '2026-03-01',
    status: 'Revoked',
    daysLeft: -50,
  },
];

export const REVENUE_DATA = [
  { month: 'Sep', revenue: 1850000, issuances: 310 },
  { month: 'Oct', revenue: 2140000, issuances: 365 },
  { month: 'Nov', revenue: 1980000, issuances: 340 },
  { month: 'Dec', revenue: 2490000, issuances: 420 },
  { month: 'Jan', revenue: 2780000, issuances: 475 },
  { month: 'Feb', revenue: 2610000, issuances: 448 },
  { month: 'Mar', revenue: 3120000, issuances: 530 },
  { month: 'Apr', revenue: 3480000, issuances: 592 },
];

export const REVENUE_WEEKLY = [
  { month: 'Wk 1', revenue: 740000, issuances: 118 },
  { month: 'Wk 2', revenue: 890000, issuances: 145 },
  { month: 'Wk 3', revenue: 820000, issuances: 134 },
  { month: 'Wk 4', revenue: 1030000, issuances: 195 },
];

export const REVENUE_DAILY = [
  { month: 'Mon', revenue: 165000, issuances: 28 },
  { month: 'Tue', revenue: 210000, issuances: 36 },
  { month: 'Wed', revenue: 195000, issuances: 31 },
  { month: 'Thu', revenue: 245000, issuances: 42 },
  { month: 'Fri', revenue: 280000, issuances: 49 },
];

export const REVENUE_ANNUAL = [
  { month: '2022', revenue: 19400000, issuances: 3420 },
  { month: '2023', revenue: 24800000, issuances: 4190 },
  { month: '2024', revenue: 31200000, issuances: 5280 },
  { month: '2025', revenue: 38900000, issuances: 6410 },
];

export const PERMIT_DISTRIBUTION = [
  { name: 'Trade License', value: 45, color: '#E0522D' },
  { name: 'Health Certificate', value: 24, color: '#1D1612' },
  { name: 'Signage Permit', value: 16, color: '#7C6E63' },
  { name: 'Fire Safety', value: 15, color: '#16A34A' },
];

export const EXPIRY_TIMELINE = [
  { day: '0–15 Days', range: '0–15 Days', count: 18 },
  { day: '16–30 Days', range: '16–30 Days', count: 34 },
  { day: '31–60 Days', range: '31–60 Days', count: 62 },
  { day: '61–90 Days', range: '61–90 Days', count: 95 },
];

export interface NotificationItem {
  id: string;
  title: string;
  company: string;
  channel: 'Telegram' | 'SMS' | 'Email';
  status: 'Sent' | 'Pending' | 'Failed';
  type: 'INFO' | 'SUCCESS' | 'WARNING';
  timestamp: string;
  date: string;
  message?: string;
}

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: '30-Day Trade License Renewal Advisory',
    company: 'Habesha Restaurant PLC',
    channel: 'Telegram',
    status: 'Sent',
    type: 'WARNING',
    timestamp: '10 mins ago',
    date: '10 mins ago',
    message: 'Permit BP-2024-0012 expires in 22 days. Complete digital tariff settlement to auto-renew.',
  },
  {
    id: 'n2',
    title: 'Environmental Dossier Inspection Scheduled',
    company: 'Nile Construction Group',
    channel: 'Email',
    status: 'Sent',
    type: 'INFO',
    timestamp: '1 hour ago',
    date: '1 hour ago',
    message: 'Woreda 05 Field Officer Tewodros Solomon scheduled site verification for BP-2024-0112.',
  },
  {
    id: 'n3',
    title: 'Urgent Health Certificate Expiry Alert',
    company: 'Zemen Pharma & Medical Supply',
    channel: 'SMS',
    status: 'Sent',
    type: 'WARNING',
    timestamp: '3 hours ago',
    date: '3 hours ago',
    message: 'Health Certificate BP-2023-0112 is overdue. Late penalty tariff applies after 15 days.',
  },
  {
    id: 'n4',
    title: 'Fire Safety Certificate Approved & Signed',
    company: 'Entoto Specialty Coffee Roasters',
    channel: 'Telegram',
    status: 'Sent',
    type: 'SUCCESS',
    timestamp: 'Yesterday, 16:40',
    date: 'Yesterday, 16:40',
    message: 'Cryptographic QR seal generated for Permit BP-2024-0156.',
  },
  {
    id: 'n5',
    title: 'Signage Compliance Notice — Woreda 07',
    company: 'Ethio-Horizon Freight & Logistics',
    channel: 'SMS',
    status: 'Failed',
    type: 'WARNING',
    timestamp: '2 days ago',
    date: '2 days ago',
    message: 'Gateway timeout on primary number; queued for secondary Telegram dispatch.',
  },
];

export interface AuditLogItem {
  id: string;
  timestamp: string;
  actor: string;
  user: string;
  role: string;
  action: string;
  target: string;
  ip: string;
  type: 'INFO' | 'SUCCESS' | 'ALERT';
}

export const AUDIT_LOGS: AuditLogItem[] = [
  {
    id: 'a1',
    timestamp: '2026-04-20 09:42:18',
    actor: 'Lidya Girma',
    user: 'Lidya Girma',
    role: 'System Admin',
    action: 'ISSUED_PERMIT',
    target: 'Permit #BP-2024-0012 (Habesha Restaurant PLC)',
    ip: '197.156.78.14',
    type: 'SUCCESS',
  },
  {
    id: 'a2',
    timestamp: '2026-04-20 09:15:04',
    actor: 'Kassahun Tadesse',
    user: 'Kassahun Tadesse',
    role: 'Municipal Clerk',
    action: 'VERIFIED_TIN',
    target: 'TIN 0023456789 (Abyssinia Tech Solutions)',
    ip: '197.156.78.22',
    type: 'INFO',
  },
  {
    id: 'a3',
    timestamp: '2026-04-19 17:28:51',
    actor: 'Tewodros Solomon',
    user: 'Tewodros Solomon',
    role: 'Field Inspector',
    action: 'LOGGED_INSPECTION',
    target: 'Site Inspection #INS-904 (Bole Woreda 03)',
    ip: '197.156.81.109',
    type: 'SUCCESS',
  },
  {
    id: 'a4',
    timestamp: '2026-04-19 15:04:12',
    actor: 'Lidya Girma',
    user: 'Lidya Girma',
    role: 'System Admin',
    action: 'REVOKED_PERMIT',
    target: 'Permit #BP-2024-9988 (Ethio-Horizon Freight)',
    ip: '197.156.78.14',
    type: 'ALERT',
  },
  {
    id: 'a5',
    timestamp: '2026-04-19 11:30:00',
    actor: 'Automated Dispatch Engine',
    user: 'Automated Dispatch Engine',
    role: 'System Daemon',
    action: 'SENT_RENEWAL_BATCH',
    target: '34 Expiring Permits (Bole & Kirkos Sub-Cities)',
    ip: '10.24.0.12',
    type: 'INFO',
  },
];

// Backward-compatible export aliases so existing page imports never fail
export const BUSINESSES = MOCK_BUSINESSES;
export const PERMITS = MOCK_PERMITS;