"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type Plan = "FREE" | "TEAM" | "ENTERPRISE";
export type Role = "OWNER" | "EDITOR" | "VIEWER";

export type Member = {
  id: string;
  email: string;
  name?: string;
  role: Role;
  pending?: boolean;
};

export type Workspace = {
  id: string;
  name: string;
  company?: string;
  plan: Plan;
  members: Member[];
  createdAt: string;
};

export type AnnotationTarget =
  | { type: "component"; id: string }
  | { type: "stage"; id: string };

export type Comment = {
  id: string;
  authorEmail: string;
  body: string;
  createdAt: string;
};

export type Annotation = {
  id: string;
  workspaceId: string;
  authorEmail: string;
  target: AnnotationTarget;
  body: string;
  resolved: boolean;
  createdAt: string;
  comments: Comment[];
};

type Store = {
  workspaces: Workspace[];
  currentWorkspaceId?: string;
  annotations: Annotation[];

  createWorkspace: (name: string, ownerEmail: string, company?: string) => Workspace;
  switchWorkspace: (id: string) => void;
  renameWorkspace: (id: string, name: string) => void;
  setPlan: (id: string, plan: Plan) => void;
  inviteMember: (workspaceId: string, email: string, role?: Role) => void;
  removeMember: (workspaceId: string, memberId: string) => void;
  updateMemberRole: (workspaceId: string, memberId: string, role: Role) => void;

  addAnnotation: (workspaceId: string, authorEmail: string, target: AnnotationTarget, body: string) => Annotation;
  resolveAnnotation: (id: string) => void;
  deleteAnnotation: (id: string) => void;
  addComment: (annotationId: string, authorEmail: string, body: string) => void;
};

function id(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

function safeStorage() {
  if (typeof window === "undefined") return {
    getItem: () => null, setItem: () => {}, removeItem: () => {},
  };
  return {
    getItem: (k: string) => { try { return window.localStorage.getItem(k); } catch { return null; } },
    setItem: (k: string, v: string) => { try { window.localStorage.setItem(k, v); } catch {} },
    removeItem: (k: string) => { try { window.localStorage.removeItem(k); } catch {} },
  };
}

export const useWorkspace = create<Store>()(
  persist(
    (set) => ({
      workspaces: [],
      currentWorkspaceId: undefined,
      annotations: [],

      createWorkspace: (name, ownerEmail, company) => {
        const ws: Workspace = {
          id: id("ws"),
          name,
          company,
          plan: "FREE",
          members: [{ id: id("m"), email: ownerEmail, role: "OWNER" }],
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          workspaces: [...s.workspaces, ws],
          currentWorkspaceId: s.currentWorkspaceId ?? ws.id,
        }));
        return ws;
      },

      switchWorkspace: (wsid) => set({ currentWorkspaceId: wsid }),

      renameWorkspace: (wsid, name) =>
        set((s) => ({
          workspaces: s.workspaces.map((w) => (w.id === wsid ? { ...w, name } : w)),
        })),

      setPlan: (wsid, plan) =>
        set((s) => ({
          workspaces: s.workspaces.map((w) => (w.id === wsid ? { ...w, plan } : w)),
        })),

      inviteMember: (wsid, email, role = "EDITOR") =>
        set((s) => ({
          workspaces: s.workspaces.map((w) =>
            w.id === wsid
              ? {
                  ...w,
                  members: w.members.some((m) => m.email.toLowerCase() === email.toLowerCase())
                    ? w.members
                    : [...w.members, { id: id("m"), email, role, pending: true }],
                }
              : w,
          ),
        })),

      removeMember: (wsid, mid) =>
        set((s) => ({
          workspaces: s.workspaces.map((w) =>
            w.id === wsid ? { ...w, members: w.members.filter((m) => m.id !== mid) } : w,
          ),
        })),

      updateMemberRole: (wsid, mid, role) =>
        set((s) => ({
          workspaces: s.workspaces.map((w) =>
            w.id === wsid
              ? { ...w, members: w.members.map((m) => (m.id === mid ? { ...m, role } : m)) }
              : w,
          ),
        })),

      addAnnotation: (workspaceId, authorEmail, target, body) => {
        const a: Annotation = {
          id: id("an"),
          workspaceId,
          authorEmail,
          target,
          body,
          resolved: false,
          createdAt: new Date().toISOString(),
          comments: [],
        };
        set((s) => ({ annotations: [a, ...s.annotations] }));
        return a;
      },

      resolveAnnotation: (aid) =>
        set((s) => ({
          annotations: s.annotations.map((a) => (a.id === aid ? { ...a, resolved: !a.resolved } : a)),
        })),

      deleteAnnotation: (aid) =>
        set((s) => ({ annotations: s.annotations.filter((a) => a.id !== aid) })),

      addComment: (aid, authorEmail, body) =>
        set((s) => ({
          annotations: s.annotations.map((a) =>
            a.id === aid
              ? {
                  ...a,
                  comments: [
                    ...a.comments,
                    { id: id("c"), authorEmail, body, createdAt: new Date().toISOString() },
                  ],
                }
              : a,
          ),
        })),
    }),
    {
      name: "qi-workspace",
      storage: createJSONStorage(safeStorage),
      skipHydration: true,
    },
  ),
);

export function currentWorkspace(): Workspace | undefined {
  const s = useWorkspace.getState();
  return s.workspaces.find((w) => w.id === s.currentWorkspaceId);
}

export function ensureDefaultWorkspace(email: string, company?: string): Workspace {
  const s = useWorkspace.getState();
  if (s.workspaces.length > 0) {
    return s.workspaces.find((w) => w.id === s.currentWorkspaceId) ?? s.workspaces[0];
  }
  return s.createWorkspace(company ? `${company} workspace` : "Personal workspace", email, company);
}
