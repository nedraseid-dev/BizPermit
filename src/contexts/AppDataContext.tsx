import React, { createContext, useContext, useState } from 'react';
import {
  MOCK_BUSINESSES,
  MOCK_PERMITS,
  NOTIFICATIONS,
  AUDIT_LOGS,
  type NotificationItem,
  type AuditLogItem,
} from '../data/mockData';
import type { BusinessRecord, PermitRecord, PermitStatus } from '../lib/permitLogic';

export interface InspectionLog {
  id: string;
  permitId: string;
  date: string;
  officer: string;
  result: 'COMPLIANT' | 'ISSUED' | 'NOTICE';
  notes: string;
}

interface NewBusinessInput {
  name: string;
  amharicName?: string;
  tin: string;
  owner: string;
  sector: string;
  subCity: string;
  woreda: string;
  phone?: string;
  email?: string;
}

interface NewPermitInput {
  businessId: string;
  type: string;
  durationYears: number;
}

interface AddInspectionInput {
  permitId: string;
  officer: string;
  result: 'COMPLIANT' | 'ISSUED' | 'NOTICE';
  notes: string;
}

interface SendNotificationInput {
  recipient: string;
  subject: string;
  message: string;
  channel: 'Telegram' | 'SMS' | 'Email';
}

interface AppDataContextType {
  businesses: BusinessRecord[];
  permits: PermitRecord[];
  notifications: NotificationItem[];
  auditLogs: AuditLogItem[];
  inspections: InspectionLog[];
  activeVerifyPermitNumber: string;
  setActiveVerifyPermitNumber: (permitNumber: string) => void;
  addBusiness: (input: NewBusinessInput) => BusinessRecord;
  updateBusiness: (id: string, patch: Partial<BusinessRecord>) => void;
  toggleBusinessStatus: (id: string) => void;
  issuePermit: (input: NewPermitInput) => PermitRecord | null;
  updatePermitStatus: (id: string, status: PermitStatus, actorName?: string) => void;
  addInspection: (input: AddInspectionInput) => void;
  sendNotification: (input: SendNotificationInput) => void;
  deleteNotification: (id: string) => void;
}

const INITIAL_INSPECTIONS: InspectionLog[] = [
  {
    id: 'ins-1',
    permitId: 'p1',
    date: 'Jan 12, 2026',
    officer: 'Tewodros Solomon',
    result: 'COMPLIANT',
    notes: 'Annual hygiene, commercial ventilation, and fire exit signage verified on-site.',
  },
  {
    id: 'ins-2',
    permitId: 'p1',
    date: 'Aug 04, 2025',
    officer: 'Hanna Mengistu',
    result: 'ISSUED',
    notes: 'Initial Woreda 03 physical plot boundary and TIN certificate verified.',
  },
];

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [businesses, setBusinesses] = useState<BusinessRecord[]>(MOCK_BUSINESSES);
  const [permits, setPermits] = useState<PermitRecord[]>(MOCK_PERMITS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(NOTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(AUDIT_LOGS);
  const [inspections, setInspections] = useState<InspectionLog[]>(INITIAL_INSPECTIONS);
  const [activeVerifyPermitNumber, setActiveVerifyPermitNumber] = useState<string>('BP-2024-0012');

  const pushAudit = (
    action: string,
    target: string,
    type: 'INFO' | 'SUCCESS' | 'ALERT' = 'INFO',
    actorName = 'Lidya Girma'
  ) => {
    const now = new Date();
    const formatted = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 8)}`;
    setAuditLogs((prev) => [
      {
        id: `a-${Date.now()}`,
        timestamp: formatted,
        actor: actorName,
        user: actorName,
        role: 'System Admin',
        action,
        target,
        ip: '197.156.78.14',
        type,
      },
      ...prev,
    ]);
  };

  const addBusiness = (input: NewBusinessInput): BusinessRecord => {
    const newBiz: BusinessRecord = {
      id: `b${businesses.length + 1}`,
      name: input.name.trim(),
      amharicName: input.amharicName?.trim() || 'አዲስ የተመዘገበ የንግድ ድርጅት',
      tin: input.tin.trim(),
      owner: input.owner.trim(),
      sector: input.sector,
      subCity: input.subCity,
      woreda: input.woreda,
      permitsCount: 0,
      status: 'Active',
      registrationDate: '2026-04-20',
      phone: input.phone || '+251 911 504 030',
      email:
        input.email ||
        `contact@${input.name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12)}.et`,
      telegram: `@${input.owner.toLowerCase().split(' ')[0]}_biz`,
      coordinates: '9.0054° N, 38.7636° E',
    };
    setBusinesses((prev) => [newBiz, ...prev]);
    pushAudit('REGISTERED_BUSINESS', `${newBiz.name} (TIN ${newBiz.tin})`, 'SUCCESS');
    return newBiz;
  };

  const updateBusiness = (id: string, patch: Partial<BusinessRecord>) => {
    setBusinesses((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...patch } : b))
    );
    pushAudit('UPDATED_BUSINESS', `Business ID #${id}`, 'INFO');
  };

  const toggleBusinessStatus = (id: string) => {
    setBusinesses((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const nextStatus = b.status === 'Suspended' ? 'Active' : 'Suspended';
        pushAudit(
          nextStatus === 'Suspended' ? 'SUSPENDED_BUSINESS' : 'REINSTATED_BUSINESS',
          `${b.name} (TIN ${b.tin})`,
          nextStatus === 'Suspended' ? 'ALERT' : 'INFO'
        );
        return { ...b, status: nextStatus };
      })
    );
  };

  const issuePermit = (input: NewPermitInput): PermitRecord | null => {
    const biz = businesses.find((b) => b.id === input.businessId);
    if (!biz) return null;

    const seq = String(permits.length + 215).padStart(4, '0');
    const permitNumber = `BP-2026-${seq}`;
    const issueDate = '2026-04-20';
    const expiryYear = 2026 + (input.durationYears || 1);
    const expiryDate = `${expiryYear}-04-20`;
    const daysLeft = (input.durationYears || 1) * 365;

    const newPermit: PermitRecord = {
      id: `p${permits.length + 1}`,
      permitNumber,
      businessId: biz.id,
      businessName: biz.name,
      owner: biz.owner,
      type: input.type,
      issueDate,
      expiryDate,
      status: 'Active',
      daysLeft,
    };

    setPermits((prev) => [newPermit, ...prev]);
    setBusinesses((prev) =>
      prev.map((b) =>
        b.id === biz.id ? { ...b, permitsCount: b.permitsCount + 1 } : b
      )
    );
    pushAudit('ISSUED_PERMIT', `Permit #${permitNumber} (${biz.name})`, 'SUCCESS');
    return newPermit;
  };

  const updatePermitStatus = (
    id: string,
    status: PermitStatus,
    actorName = 'Lidya Girma'
  ) => {
    setPermits((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const updatedDays = status === 'Active' ? 365 : p.daysLeft;
        const updatedExpiry = status === 'Active' ? '2027-04-20' : p.expiryDate;
        pushAudit(
          `PERMIT_STATUS_${status.toUpperCase()}`,
          `Permit #${p.permitNumber} (${p.businessName})`,
          status === 'Revoked' ? 'ALERT' : 'SUCCESS',
          actorName
        );
        return {
          ...p,
          status,
          daysLeft: updatedDays,
          expiryDate: updatedExpiry,
        };
      })
    );
  };

  const addInspection = (input: AddInspectionInput) => {
    const newLog: InspectionLog = {
      id: `ins-${Date.now()}`,
      permitId: input.permitId,
      date: 'Apr 20, 2026',
      officer: input.officer,
      result: input.result,
      notes: input.notes,
    };
    setInspections((prev) => [newLog, ...prev]);
    pushAudit('LOGGED_INSPECTION', `Permit ID ${input.permitId} by ${input.officer}`, 'SUCCESS', input.officer);
  };

  const sendNotification = (input: SendNotificationInput) => {
    const item: NotificationItem = {
      id: `n-${Date.now()}`,
      title: input.subject.trim(),
      company:
        input.recipient === 'ALL'
          ? 'All Sub-City Entities (Broadcast)'
          : input.recipient,
      channel: input.channel,
      status: 'Sent',
      type: 'INFO',
      timestamp: 'Just now',
      date: 'Just now',
      message: input.message,
    };
    setNotifications((prev) => [item, ...prev]);
    pushAudit('DISPATCHED_NOTIFICATION', `${input.subject} -> ${item.company}`, 'INFO');
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <AppDataContext.Provider
      value={{
        businesses,
        permits,
        notifications,
        auditLogs,
        inspections,
        activeVerifyPermitNumber,
        setActiveVerifyPermitNumber,
        addBusiness,
        updateBusiness,
        toggleBusinessStatus,
        issuePermit,
        updatePermitStatus,
        addInspection,
        sendNotification,
        deleteNotification,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return ctx;
}