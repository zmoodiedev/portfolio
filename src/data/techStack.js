/**
 * Skills section content. Mirrors the skills list on the resume, so keep the
 * two in step: groups and items render in the order written here.
 */

const skillGroups = [
    {
        id: "frontend",
        title: "Front-End",
        items: ["React", "Next.js", "Angular", "JavaScript", "TypeScript", "HTML5", "CSS3"],
    },
    {
        id: "ux",
        title: "UX & Interaction Design",
        items: ["Usability testing", "Wireframing", "Interactive prototyping", "Figma"],
    },
    {
        id: "a11y",
        title: "Accessibility",
        items: ["WCAG standards", "Accessible interface design", "Responsive design"],
    },
    {
        id: "design-systems",
        title: "Design Systems",
        items: ["Component libraries", "Reusable UI patterns", "Bootstrap", "Tailwind", "Sass"],
    },
    {
        id: "ai",
        title: "AI-Assisted Development",
        items: ["Claude Code", "Prompt engineering", "Design-to-code workflows", "AI-assisted prototyping"],
    },
    {
        id: "collab",
        title: "Collaboration & Tools",
        items: ["Design presentations", "Stakeholder collaboration", "Git", "GitHub", "Vercel"],
    },
];

export default skillGroups;
