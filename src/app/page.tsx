import Link from "next/link";
import { profile } from "@/data/profile";
import { getProjects } from "@/lib/projects";

// 공통 기반 단계의 임시 홈. 디자인 시안 브랜치에서 실제 화면으로 교체한다
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-24">
      <h1 className="text-2xl font-bold">{profile.headline.join(" ")}</h1>
      <ul className="mt-8 list-disc pl-5">
        {getProjects().map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`}>{project.title}</Link> · {project.oneLiner}
          </li>
        ))}
      </ul>
    </main>
  );
}
