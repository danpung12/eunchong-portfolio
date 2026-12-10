import { Contact } from "@/components/contact";
import { Credentials } from "@/components/credentials";
import { ProfileHero } from "@/components/profile-hero";
import { ProjectsSection } from "@/components/projects-section";
import { SiteHeader } from "@/components/site-header";
import { getProjects } from "@/lib/projects";

// 홈 한 장: 상단 프로필 → 프로젝트 3개 → 학력 및 자격(특허 포함) → 연락
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <ProfileHero />
        <ProjectsSection projects={getProjects()} />
        <Credentials />
        <Contact />
      </main>
    </>
  );
}
