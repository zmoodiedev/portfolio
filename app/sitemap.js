import projectList from '../src/data/projectList';

const SITE_URL = 'https://www.zachmoodie.com';

export default function sitemap() {
    return [
        { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
        ...projectList.map((project) => ({
            url: `${SITE_URL}/projects/${project.slug}`,
            changeFrequency: 'monthly',
            priority: 0.8,
        })),
    ];
}
