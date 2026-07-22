"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { PracticeSession, Skill } from "@/lib/types";
import type { GuestData } from "./sample-data";

interface GuestStore {
  skills: Skill[];
  sessions: PracticeSession[];
  setSkills: (updater: (prev: Skill[]) => Skill[]) => void;
  setSessions: (updater: (prev: PracticeSession[]) => PracticeSession[]) => void;
}

const GuestContext = createContext<GuestStore | null>(null);

/** Guest data lives only in memory for the tab's session — never persisted, never sent to Supabase. */
export function GuestDataProvider({
  initialData,
  children,
}: {
  initialData: GuestData;
  children: ReactNode;
}) {
  const [skills, setSkills] = useState(initialData.skills);
  const [sessions, setSessions] = useState(initialData.sessions);

  return (
    <GuestContext.Provider value={{ skills, sessions, setSkills, setSessions }}>
      {children}
    </GuestContext.Provider>
  );
}

export function useGuestStore(): GuestStore {
  const ctx = useContext(GuestContext);
  if (!ctx) {
    throw new Error("useGuestStore must be used within a GuestDataProvider");
  }
  return ctx;
}
