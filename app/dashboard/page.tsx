import { getSkills } from "@/lib/data/skills";
import { getAllSessions } from "@/lib/data/sessions";
import { PageContainer } from "@/components/layout/PageContainer";
import { DashboardBento } from "@/components/dashboard/DashboardBento";
import { LogSessionTrigger } from "@/components/session/LogSessionTrigger";

export default async function DashboardPage() {
  const [skills, sessions] = await Promise.all([getSkills(), getAllSessions()]);

  return (
    <PageContainer className="flex flex-1 flex-col gap-6 py-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-heading text-2xl text-text-primary">Dashboard</h1>
        <LogSessionTrigger skills={skills} mostRecentSession={sessions[0]} />
      </div>

      <DashboardBento skills={skills} sessions={sessions} />
    </PageContainer>
  );
}
