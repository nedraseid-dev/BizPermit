/**
 * Mock data for BizPermit Ethiopia
 */

export const SUB_CITIES = [
  "Bole", "Kirkos", "Arada", "Yeka", "Lideta", "Akaki Kality", "Nifas Silk Lafto", "Kolfe Keranio", "Gullele", "Addis Ketema", "Lemi Kura"
];

export const SECTORS = [
  "Hospitality", "Trade", "Health", "Construction", "Education", "IT & Services", "Manufacturing", "Agriculture"
];

export const PERMIT_TYPES = [
  "Business License", "Food & Beverage Safety", "Construction Permit", "Health Facility Permit", "Alcohol Sale License", "Signage & Advertisement"
];

export const BUSINESSES = [
  { id: "b1", name: "Habesha Restaurant PLC", amharicName: "ሐበሻ ሬስቶራንት", tin: "0021456789", owner: "Dawit Bekele", subCity: "Bole", woreda: "03", sector: "Hospitality", status: "Active", phone: "+251911223344", email: "info@habesharestaurant.com", telegram: "@habesharesto", lat: "9.0049", lng: "38.7782", address: "Bole Road, Near Friendship Mall", registrationDate: "2023-05-12" },
  { id: "b2", name: "Addis Ababa Pharmacy", amharicName: "አዲስ አበባ ፋርማሲ", tin: "0034512678", owner: "Selamawit Tadesse", subCity: "Arada", woreda: "08", sector: "Health", status: "Active", phone: "+251922334455", email: "contact@addispharmacy.et", telegram: "@addispharma", lat: "9.0105", lng: "38.7615", address: "Churchill Road, Piazza", registrationDate: "2024-02-20" },
  { id: "b3", name: "Merkato General Trading", amharicName: "መርካቶ ጠቅላላ ንግድ", tin: "0056781234", owner: "Elias Lemma", subCity: "Addis Ketema", woreda: "11", sector: "Trade", status: "Active", address: "Merkato, Addis Ketema", registrationDate: "2021-11-15" },
  { id: "b4", name: "Ethiopian Sky Hotels", amharicName: "የኢትዮጵያ ስካይ ሆቴሎች", tin: "0078923456", owner: "Makeda Wolde", subCity: "Nifas Silk-Lafto", woreda: "07", sector: "Hospitality", status: "Active", address: "Saris Area", registrationDate: "2022-06-30" },
  { id: "b5", name: "Bole Supermarket", amharicName: "ቦሌ ሱፐርማርኬት", tin: "0091234567", owner: "Yonas Mengistu", subCity: "Bole", woreda: "05", sector: "Trade", status: "Active", address: "Africa Ave, Bole", registrationDate: "2024-04-15" },
  { id: "b6", name: "Kirkos Engineering PLC", amharicName: "ቂርቆስ ኢንጂነሪንግ", tin: "0012345890", owner: "Abenezer Kebede", subCity: "Kirkos", woreda: "06", sector: "Construction", status: "Active", address: "Mexico Area", registrationDate: "2020-01-10" },
  { id: "b7", name: "Yeka Medical Center", amharicName: "የካ ሕክምና ማዕከል", tin: "0023456901", owner: "Dr. Aster Ayele", subCity: "Yeka", woreda: "12", sector: "Health", status: "Active", address: "Megenagna Area", registrationDate: "2023-09-20" },
  { id: "b8", name: "Lideta Auto Parts", amharicName: "ልደታ አውቶ ፓርትስ", tin: "0034567012", owner: "Girma Tesfaye", subCity: "Lideta", woreda: "04", sector: "Trade", status: "Suspended", address: "Geja Sefer", registrationDate: "2019-05-12" },
  { id: "b9", name: "Gullele Coffee Export", amharicName: "ጉለሌ ቡና ላኪ", tin: "0045678123", owner: "Zenebech Guta", subCity: "Gullele", woreda: "09", sector: "Agriculture", status: "Active", address: "Gullele area", registrationDate: "2021-03-05" },
  { id: "b10", name: "Akaki Textile Factory", amharicName: "አቃቂ ጨርቃ ጨርቅ ፋብሪካ", tin: "0056789234", owner: "Government Office", subCity: "Akaki Kality", woreda: "02", sector: "Manufacturing", status: "Active", address: "Akaki Industrial Zone", registrationDate: "2010-01-01" },
  { id: "b11", name: "Piassa Book Store", amharicName: "ፒያሳ መጻሕፍት ቤት", tin: "0067890345", owner: "Tewodros Kassahun", subCity: "Arada", woreda: "06", sector: "Retail", status: "Active", address: "Piazza", registrationDate: "2015-08-20" },
  { id: "b12", name: "Megenagna IT Solutions", amharicName: "መገናኛ አይቲ ሶሉሽንስ", tin: "0078901456", owner: "Sara Kebede", subCity: "Bole", woreda: "06", sector: "Technology", status: "Under Review", address: "Megenagna", registrationDate: "2024-10-10" },
  { id: "b13", name: "Kolfe Bakery", amharicName: "ኮልፌ ዳቦ ቤት", tin: "0089012567", owner: "Meseret Hailu", subCity: "Kolfe Keranio", woreda: "14", sector: "Food & Beverage", status: "Active", address: "Ayertena", registrationDate: "2023-12-15" },
  { id: "b14", name: "CMC Hardware", amharicName: "ሲኤምሲ ሃርድዌር", tin: "0090123678", owner: "Yared Negusse", subCity: "Yeka", woreda: "03", sector: "Trade", status: "Active", address: "CMC area", registrationDate: "2022-02-12" },
  { id: "b15", name: "Sarbet Language School", amharicName: "ሳርቤት የቋንቋ ትምህርት ቤት", tin: "0001234789", owner: "Helen Berhe", subCity: "Nifas Silk-Lafto", woreda: "04", sector: "Education", status: "Active", address: "Sarbet", registrationDate: "2021-05-20" }
];

export const PERMITS = [
  // Active (10)
  { id: "p1", businessId: "b1", businessName: "Habesha Restaurant PLC", type: "Trade License", issueDate: "2024-01-15", expiryDate: "2025-01-15", status: "Active", permitNumber: "BP-2024-0012", owner: "Dawit Bekele" },
  { id: "p2", businessId: "b2", businessName: "Addis Ababa Pharmacy", type: "Health & Sanitation", issueDate: "2024-02-10", expiryDate: "2025-02-10", status: "Active", permitNumber: "BP-2024-0045", owner: "Selamawit Tadesse" },
  { id: "p3", businessId: "b3", businessName: "Merkato General Trading", type: "Trade License", issueDate: "2024-03-20", expiryDate: "2025-03-20", status: "Active", permitNumber: "BP-2024-0089", owner: "Elias Lemma" },
  { id: "p4", businessId: "b6", businessName: "Kirkos Engineering PLC", type: "Construction Permit", issueDate: "2024-05-15", expiryDate: "2025-05-15", status: "Active", permitNumber: "BP-2024-0156", owner: "Abenezer Kebede" },
  { id: "p5", businessId: "b7", businessName: "Yeka Medical Center", type: "Health Facility Permit", issueDate: "2024-06-10", expiryDate: "2025-06-10", status: "Active", permitNumber: "BP-2024-0212", owner: "Dr. Aster Ayele" },
  { id: "p6", businessId: "b9", businessName: "Gullele Coffee Export", type: "Trade License", issueDate: "2024-07-05", expiryDate: "2025-07-05", status: "Active", permitNumber: "BP-2024-0331", owner: "Zenebech Guta" },
  { id: "p7", businessId: "b10", businessName: "Akaki Textile Factory", type: "Trade License", issueDate: "2024-08-12", expiryDate: "2025-08-12", status: "Active", permitNumber: "BP-2024-0445", owner: "Government Office" },
  { id: "p8", businessId: "b11", businessName: "Piassa Book Store", type: "Trade License", issueDate: "2024-09-20", expiryDate: "2025-09-20", status: "Active", permitNumber: "BP-2024-0512", owner: "Tewodros Kassahun" },
  { id: "p9", businessId: "b13", businessName: "Kolfe Bakery", type: "Food Safety", issueDate: "2024-10-15", expiryDate: "2025-10-15", status: "Active", permitNumber: "BP-2024-0678", owner: "Meseret Hailu" },
  { id: "p10", businessId: "b15", businessName: "Sarbet Language School", type: "Trade License", issueDate: "2024-11-20", expiryDate: "2025-11-20", status: "Active", permitNumber: "BP-2024-0789", owner: "Helen Berhe" },
  
  // Pending (5)
  { id: "p11", businessId: "b12", businessName: "Megenagna IT Solutions", type: "Trade License", issueDate: "2024-11-01", expiryDate: "2025-11-01", status: "Pending", permitNumber: "BP-2024-0112", owner: "Sara Kebede" },
  { id: "p12", businessId: "b14", businessName: "CMC Hardware", type: "Trade License", issueDate: "2024-11-05", expiryDate: "2025-11-05", status: "Pending", permitNumber: "BP-2024-0223", owner: "Yared Negusse" },
  { id: "p13", businessId: "b5", businessName: "Bole Supermarket", type: "Food & Beverage Safety", issueDate: "2024-11-10", expiryDate: "2025-11-10", status: "Pending", permitNumber: "BP-2024-0334", owner: "Yonas Mengistu" },
  { id: "p14", businessId: "b4", businessName: "Ethiopian Sky Hotels", type: "Health Facility Permit", issueDate: "2024-11-15", expiryDate: "2025-11-15", status: "Pending", permitNumber: "BP-2024-0445", owner: "Makeda Wolde" },
  { id: "p15", businessId: "b1", businessName: "Habesha Restaurant PLC", type: "Fire Safety", issueDate: "2024-11-20", expiryDate: "2025-11-20", status: "Pending", permitNumber: "BP-2024-0556", owner: "Dawit Bekele" },

  // Expiring Soon (4)
  { id: "p16", businessId: "b1", businessName: "Habesha Restaurant PLC", type: "Food & Beverage Safety", issueDate: "2024-05-10", expiryDate: "2026-06-01", status: "Active", permitNumber: "BP-2024-0046", owner: "Dawit Bekele" },
  { id: "p17", businessId: "b2", businessName: "Addis Ababa Pharmacy", type: "Business License", issueDate: "2024-05-15", expiryDate: "2026-06-05", status: "Active", permitNumber: "BP-2024-0047", owner: "Selamawit Tadesse" },
  { id: "p18", businessId: "b3", businessName: "Merkato General Trading", type: "Food Safety", issueDate: "2024-05-20", expiryDate: "2026-06-10", status: "Active", permitNumber: "BP-2024-0048", owner: "Elias Lemma" },
  { id: "p19", businessId: "b4", businessName: "Ethiopian Sky Hotels", type: "Fire Safety", issueDate: "2024-05-25", expiryDate: "2026-06-15", status: "Active", permitNumber: "BP-2024-0049", owner: "Makeda Wolde" },

  // Expired (4)
  { id: "p20", businessId: "b8", businessName: "Lideta Auto Parts", type: "Trade License", issueDate: "2023-01-10", expiryDate: "2024-01-10", status: "Expired", permitNumber: "BP-2023-0112", owner: "Girma Tesfaye" },
  { id: "p21", businessId: "b1", businessName: "Habesha Restaurant PLC", type: "Alcohol Sale License", issueDate: "2023-02-15", expiryDate: "2024-02-15", status: "Expired", permitNumber: "BP-2023-0223", owner: "Dawit Bekele" },
  { id: "p22", businessId: "b5", businessName: "Bole Supermarket", type: "Trade License", issueDate: "2023-03-20", expiryDate: "2024-03-20", status: "Expired", permitNumber: "BP-2023-0334", owner: "Yonas Mengistu" },
  { id: "p23", businessId: "b10", businessName: "Akaki Textile Factory", type: "Fire Safety", issueDate: "2023-04-25", expiryDate: "2024-04-25", status: "Expired", permitNumber: "BP-2023-0445", owner: "Government Office" },

  // Revoked (2)
  { id: "p24", businessId: "b13", businessName: "Kolfe Bakery", type: "Health Facility Permit", issueDate: "2024-01-01", expiryDate: "2025-01-01", status: "Revoked", permitNumber: "BP-2024-9988", owner: "Meseret Hailu" },
  { id: "p25", businessId: "b14", businessName: "CMC Hardware", type: "Fire Safety", issueDate: "2024-02-01", expiryDate: "2025-02-01", status: "Revoked", permitNumber: "BP-2024-9977", owner: "Yared Negusse" }
];


export const RECENT_ALERTS = [
  { id: '1', message: 'New Registration', business: 'Lucy Coffee PLC', type: 'PENDING', date: '2m ago' },
  { id: '2', message: 'Permit Expiring', business: 'TotalEnergies Bole', type: 'WARNING', date: '14m ago' },
  { id: '3', message: 'Payment Confirmed', business: 'Habesha Beer', type: 'SUCCESS', date: '1h ago' },
];

export const SECTOR_STATS = [
  { name: 'Trade', count: 124, color: '#2563eb' },
  { name: 'Services', count: 98, color: '#fbbf24' },
  { name: 'Hospitality', count: 76, color: '#0ea5e9' },
  { name: 'Other', count: 42, color: '#64748b' },
];

export const REVENUE_DATA = [
  { month: 'Jan', revenue: 4200 },
  { month: 'Feb', revenue: 3800 },
  { month: 'Mar', revenue: 5100 },
  { month: 'Apr', revenue: 4600 },
  { month: 'May', revenue: 6200 },
  { month: 'Jun', revenue: 5800 },
  { month: 'Jul', revenue: 7100 },
];

export const REVENUE_WEEKLY = [
  { month: 'Week 1', revenue: 1200 },
  { month: 'Week 2', revenue: 1500 },
  { month: 'Week 3', revenue: 1100 },
  { month: 'Week 4', revenue: 1800 },
];

export const REVENUE_DAILY = [
  { month: 'Mon', revenue: 400 },
  { month: 'Tue', revenue: 350 },
  { month: 'Wed', revenue: 500 },
  { month: 'Thu', revenue: 450 },
  { month: 'Fri', revenue: 600 },
  { month: 'Sat', revenue: 200 },
  { month: 'Sun', revenue: 150 },
];

export const REVENUE_ANNUAL = [
  { month: '2020', revenue: 42000 },
  { month: '2021', revenue: 58000 },
  { month: '2022', revenue: 71000 },
  { month: '2023', revenue: 84000 },
  { month: '2024', revenue: 92000 },
];

export const EXPIRY_TIMELINE = [
  { day: 'Mon', count: 12 },
  { day: 'Tue', count: 18 },
  { day: 'Wed', count: 15 },
  { day: 'Thu', count: 24 },
  { day: 'Fri', count: 20 },
  { day: 'Sat', count: 8 },
  { day: 'Sun', count: 4 },
];

export const PERMIT_DISTRIBUTION = [
  { name: 'Hospitality', value: 35 },
  { name: 'Retail', value: 25 },
  { name: 'Healthcare', value: 15 },
  { name: 'Tech', value: 10 },
  { name: 'Others', value: 15 },
];

export const NOTIFICATIONS = [
  { 
    id: "n1", 
    title: "Permit Expiration Warning", 
    message: "Your Business License for Habesha Restaurant PLC (AACA-BL-2024-0012) will expire in 90 days. Please initiate renewal.",
    timestamp: "2h ago",
    type: "WARNING",
    unread: true
  },
  { 
    id: "n2", 
    title: "New Policy Update", 
    message: "Amended municipal business taxation laws for 2025 are now available for review in the system document center.",
    timestamp: "5h ago",
    type: "SYSTEM",
    unread: true
  },
  { 
    id: "n3", 
    title: "Payment Confirmed", 
    message: "Transaction ref #TX9901BA confirmed for Addis Pharmacy. Tax receipt for FY2024 is now downloadable.",
    timestamp: "1d ago",
    type: "SUCCESS",
    unread: false
  },
  { 
    id: "n4", 
    title: "Verification Alert", 
    message: "Urgent: Kirkos Construction needs to re-upload their building safety certification to maintain active status.",
    timestamp: "2d ago",
    type: "ALERT",
    unread: false
  }
];

export const AUDIT_LOGS = [
  { id: "a1", timestamp: "2m ago", user: "Lidya Girma", action: "APPROVE_PERMIT", target: "Addis Pharmacy", type: "SUCCESS" },
  { id: "a2", timestamp: "14m ago", user: "System", action: "AUTH_LOGIN", target: "Owner: Dawit Bekele", type: "SUCCESS" },
  { id: "a3", timestamp: "1h ago", user: "Kassahun Tadesse", action: "REVOKE_LICENSE", target: "Yeka Hills Boutique", type: "ALERT" },
  { id: "a4", timestamp: "3h ago", user: "Lidya Girma", action: "UPDATE_REGISTRY", target: "Desta IT Solutions", type: "SUCCESS" }
];
