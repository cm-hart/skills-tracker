import { getSkills } from "@/lib/data/skills";
import { getAllSessions } from "@/lib/data/sessions";
import { PageContainer } from "@/components/layout/PageContainer";
import { DashboardBento } from "@/components/dashboard/DashboardBento";

export default async function DashboardPage() {
  const [skills, sessions] = await Promise.all([getSkills(), getAllSessions()]);

  return (
    <PageContainer className="flex flex-1 flex-col gap-6 py-8">
      <DashboardBento skills={skills} sessions={sessions} />
    </PageContainer>
  );
}
