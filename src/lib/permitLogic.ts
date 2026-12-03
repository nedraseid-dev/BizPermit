export type PermitStatus = 'Active' | 'Pending' | 'Expired' | 'Revoked';
export type BusinessStatus = 'Active' | 'Suspended' | 'Pending Review';

export interface PermitRecord {
  id: string;
  permitNumber: string;
  businessId: string;
  businessName: string;
  owner: string;
  type: string;
  issueDate: string;
  expiryDate: string;
  status: PermitStatus;
  daysLeft: number;
}

export interface BusinessRecord {
  id: string;
  name: string;
  amharicName?: string;
  tin: string;
  owner: string;
  sector: string;
  subCity: string;
  woreda: string;
  permitsCount: number;
  status: BusinessStatus;
  registrationDate: string;
  phone: string;
  email: string;
  telegram: string;
  coordinates: string;
}

export interface PermitKPIs {
  totalActive: number;
  expiringSoon: number;
  pendingApproval: number;
  overdueOrExpired: number;
  overdueOrRevoked: number;
  complianceRate: number;
}

export function isValidTIN(tin: string): boolean {
  const cleaned = tin.trim();
  return /^\d{10}$/.test(cleaned);
}

export function calculateDaysRemaining(
  expiryDateStr: string,
  referenceDateStr: string = '2026-04-20'
): number {
  const expiry = new Date(`${expiryDateStr}T00:00:00Z`).getTime();
  const ref = new Date(`${referenceDateStr}T00:00:00Z`).getTime();
  if (Number.isNaN(expiry) || Number.isNaN(ref)) return 0;
  return Math.round((expiry - ref) / (1000 * 60 * 60 * 24));
}

export function evaluatePermitStatus(
  daysLeft: number,
  currentStatus: PermitStatus
): PermitStatus {
  if (currentStatus === 'Revoked') return 'Revoked';
  if (currentStatus === 'Pending') return 'Pending';
  if (daysLeft < 0) return 'Expired';
  return 'Active';
}

export function calculatePermitKPIs(permits: PermitRecord[]): PermitKPIs {
  if (permits.length === 0) {
    return {
      totalActive: 0,
      expiringSoon: 0,
      pendingApproval: 0,
      overdueOrExpired: 0,
      overdueOrRevoked: 0,
      complianceRate: 100,
    };
  }

  let totalActive = 0;
  let expiringSoon = 0;
  let pendingApproval = 0;
  let overdueOrExpired = 0;

  for (const p of permits) {
    if (p.status === 'Active') {
      totalActive += 1;
      if (p.daysLeft >= 0 && p.daysLeft <= 30) {
        expiringSoon += 1;
      }
    } else if (p.status === 'Pending') {
      pendingApproval += 1;
    } else if (p.status === 'Expired' || p.status === 'Revoked' || p.daysLeft < 0) {
      overdueOrExpired += 1;
    }
  }

  const compliantCount = totalActive + pendingApproval;
  const complianceRate = Number(((compliantCount / permits.length) * 100).toFixed(1));

  return {
    totalActive,
    expiringSoon,
    pendingApproval,
    overdueOrExpired,
    overdueOrRevoked: overdueOrExpired,
    complianceRate,
  };
}

export function filterBusinesses(
  businesses: BusinessRecord[],
  query: string,
  subCity: string,
  sector: string
): BusinessRecord[] {
  const q = query.trim().toLowerCase();
  return businesses.filter((b) => {
    const matchesQuery =
      !q ||
      b.name.toLowerCase().includes(q) ||
      (b.amharicName && b.amharicName.toLowerCase().includes(q)) ||
      b.tin.toLowerCase().includes(q) ||
      b.owner.toLowerCase().includes(q);
    const matchesSubCity = !subCity || b.subCity === subCity;
    const matchesSector = !sector || b.sector === sector;
    return matchesQuery && matchesSubCity && matchesSector;
  });
}

export function filterPermits(
  permits: PermitRecord[],
  query: string,
  statusTab: 'All' | PermitStatus
): PermitRecord[] {
  const q = query.trim().toLowerCase();
  return permits.filter((p) => {
    const matchesStatus = statusTab === 'All' || p.status === statusTab;
    const matchesQuery =
      !q ||
      p.permitNumber.toLowerCase().includes(q) ||
      p.businessName.toLowerCase().includes(q) ||
      p.owner.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });
}

export function computeVerificationHash(permitNumber: string, tin: string): string {
  const seed = `${permitNumber.trim().toUpperCase()}::${tin.trim()}`;
  let h1 = 0xdeadbeef ^ seed.length;
  let h2 = 0x41c6ce57 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    const ch = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hex1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const hex2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `0x${hex1.slice(0, 6)}${hex2.slice(0, 6)}`.toUpperCase();
}