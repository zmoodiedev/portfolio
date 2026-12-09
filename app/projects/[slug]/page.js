import { notFound } from 'next/navigation';
import projectList from '../../../src/data/projectList';
import projectDetails from '../../../src/data/projectDetails';
import ProjectDetail from '../../../src/components/ProjectDetail';

export function generateStaticParams() {
    return projectList.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const project = projectList.find((p) => p.slug === slug);
    const details = projectDetails[slug];

    if (!project || !details) return {};

    const title = `${project.name} | Zach Moodie`;
    const url = `https://www.zachmoodie.com/projects/${slug}`;

    return {
        title,
        description: details.tagline,
        alternates: { canonical: url },
        openGraph: {
            type: 'article',
            siteName: 'Zach Moodie',
            locale: 'en_US',
            url,
            title,
            description: details.tagline,
        },
        twitter: {
            card: 'summary_large_image',
        },
    };
}

export default async function ProjectPage({ params }) {
    const { slug } = await params;

    const index = projectList.findIndex((p) => p.slug === slug);
    const project = projectList[index];
    const details = projectDetails[slug];

    if (!project || !details) notFound();

    return (
        <ProjectDetail
            project={project}
            details={details}
            prev={projectList[index - 1] ?? null}
            next={projectList[index + 1] ?? null}
        />
    );
}
