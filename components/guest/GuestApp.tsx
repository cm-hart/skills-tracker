"use client";

import { useState } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { DashboardBento } from "@/components/dashboard/DashboardBento";
import { LogSessionTrigger } from "@/components/session/LogSessionTrigger";
import { GuestDataProvider, useGuestStore } from "@/lib/guest/store";
import { useGuestActions } from "@/lib/guest/actions";
import { loadGuestData } from "@/lib/guest/sample-data";
import { GuestTopBar } from "./GuestTopBar";
import { GuestBanner } from "./GuestBanner";

export function GuestApp() {
  const [initialData] = useState(() => loadGuestData());

  return (
    <GuestDataProvider initialData={initialData}>
      <div className="flex min-h-dvh flex-col">
        <GuestTopBar />
        <GuestBanner />
        <GuestDashboardContent />
      </div>
    </GuestDataProvider>
  );
}

function GuestDashboardContent() {
  const { skills, sessions } = useGuestStore();
  const actions = useGuestActions();

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <PageContainer className="flex flex-1 flex-col gap-6 py-8">
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-heading text-2xl text-text-primary">Dashboard</h1>
          <LogSessionTrigger
            skills={skills}
            mostRecentSession={sessions[0]}
            actions={actions}
          />
        </div>

        <DashboardBento skills={skills} sessions={sessions} actions={actions} />
      </PageContainer>
    </main>
  );
}
