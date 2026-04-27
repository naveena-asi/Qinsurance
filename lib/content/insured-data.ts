/**
 * Customer-facing demo data — what an insured sees in their portal.
 */

export type MyPolicy = {
  id: string;
  policyNumber: string;
  carrier: string;
  lob: string;
  premium: number;
  effective: string;
  expires: string;
  payNext: string;
  status: "Active" | "PendingRenewal" | "Cancelled";
  property?: string;
};

export const MY_POLICIES: MyPolicy[] = [
  { id: "mp-1", policyNumber: "PC-2026-0482", carrier: "Pinnacle P&C",       lob: "Commercial Property", premium: 4620,  effective: "2026-03-15", expires: "2027-03-15", payNext: "2026-06-15", status: "Active", property: "217 S Alamo St, San Antonio, TX 78205" },
  { id: "mp-2", policyNumber: "PC-2025-3622", carrier: "Pinnacle P&C",       lob: "Cyber",               premium: 28500, effective: "2025-12-01", expires: "2026-12-01", payNext: "2026-06-01", status: "Active" },
  { id: "mp-3", policyNumber: "AT-2026-1140", carrier: "BlueLine Cyber MGA", lob: "Tech E&O",            premium: 9800,  effective: "2026-02-01", expires: "2027-02-01", payNext: "2026-05-01", status: "Active" },
  { id: "mp-4", policyNumber: "PC-2024-9802", carrier: "Pinnacle P&C",       lob: "Cyber",               premium: 8200,  effective: "2024-11-01", expires: "2025-11-01", payNext: "—",          status: "Cancelled" },
];

export type MyClaim = {
  id: string;
  claimNumber: string;
  policyNumber: string;
  lossDate: string;
  description: string;
  status: "Reported" | "Under Review" | "Approved" | "Paid" | "Denied";
  reserveOrPaid: number;
  reportedAt: string;
  lastUpdate: string;
};

export const MY_CLAIMS: MyClaim[] = [
  { id: "mc-1", claimNumber: "CL-2026-44817", policyNumber: "PC-2026-0482", lossDate: "2026-07-08", description: "Hail damage — roof replacement", status: "Paid",       reserveOrPaid: 22840, reportedAt: "2026-07-08", lastUpdate: "2026-07-22" },
  { id: "mc-2", claimNumber: "CL-2025-91002", policyNumber: "PC-2025-3622", lossDate: "2026-02-14", description: "Phishing incident — wire-fraud loss", status: "Approved",   reserveOrPaid: 78000, reportedAt: "2026-02-15", lastUpdate: "2026-04-22" },
  { id: "mc-3", claimNumber: "CL-2025-91108", policyNumber: "PC-2025-3622", lossDate: "2026-04-01", description: "Suspected ransomware — investigating", status: "Under Review", reserveOrPaid: 35000, reportedAt: "2026-04-02", lastUpdate: "2026-04-23" },
];

export const MY_CONTACTS = [
  { name: "P. Raman",      role: "Property Adjuster",   carrier: "Pinnacle P&C",       email: "p.raman@pinnaclepc.demo" },
  { name: "L. Morales",    role: "Cyber Claims Lead",   carrier: "BlueLine Cyber MGA", email: "l.morales@bluelinecyber.demo" },
  { name: "J. Pak",        role: "Customer Service",    carrier: "Pinnacle P&C",       email: "service@pinnaclepc.demo" },
];
