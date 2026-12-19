import { projects } from "@/lib/projects";
import { notFound } from "next/navigation";
import ProjectDetail from "./ProjectDetail";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  // The next project in homepage order, looping round. None while only one is live.
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return <ProjectDetail project={project} next={next === project ? undefined : next} />;
}
