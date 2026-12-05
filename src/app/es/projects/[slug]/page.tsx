import type { Metadata } from "next";
import { ProjectDetailPage } from "@/views/ProjectDetailPage";
import { getProjectOr404, projectMetadata, projectStaticParams } from "@/lib/seo";

export const generateStaticParams = projectStaticParams;
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/es/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return projectMetadata("es", slug);
}

export default async function Page({ params }: PageProps<"/es/projects/[slug]">) {
  const { slug } = await params;
  return <ProjectDetailPage project={getProjectOr404(slug)} locale="es" />;
}
