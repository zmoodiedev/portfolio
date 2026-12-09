import ReactLogo from "../assets/logos/react_logo.svg";
import NextLogo from "../assets/logos/nextjs_logo.svg";
import JsLogo from "../assets/logos/js_logo.svg";
import Html5Logo from "../assets/logos/html5_logo.svg";
import Css3Logo from "../assets/logos/css3_logo.svg";
import NodeLogo from "../assets/logos/node_logo.svg";
import ExpressLogo from "../assets/logos/express_logo.svg";
import PythonLogo from "../assets/logos/python_logo.svg";
import MongoLogo from "../assets/logos/mongodb_logo.svg";
import FirebaseLogo from "../assets/logos/firebase_logo.svg";
import GitLogo from "../assets/logos/git_logo.svg";

/**
 * Bento layout: `area` maps to a grid-area name in TechStack.css.
 * The GitHub SVGs in assets/logos are unusable — both declare a
 * 1024x1024 viewBox around a 16x16 path — so Git stands in for tooling.
 */

const techStack = [
    {
        area: "frontend",
        title: "Frontend",
        items: [
            { name: "React", logo: ReactLogo },
            { name: "Next.js", logo: NextLogo },
            { name: "JavaScript", logo: JsLogo },
            { name: "HTML5", logo: Html5Logo },
            { name: "CSS3", logo: Css3Logo },
        ],
    },
    {
        area: "backend",
        title: "Backend",
        items: [
            { name: "Node.js", logo: NodeLogo },
            { name: "Express", logo: ExpressLogo },
            { name: "Python", logo: PythonLogo },
        ],
    },
    {
        area: "data",
        title: "Data",
        items: [
            { name: "MongoDB", logo: MongoLogo },
            { name: "Firebase", logo: FirebaseLogo },
        ],
    },
    {
        area: "tooling",
        title: "Tooling",
        items: [
            { name: "Git", logo: GitLogo },
        ],
    },
];

/* No logo assets for these, so they render as text chips. */
export const alsoWorkingWith = [
    "TypeScript",
    "Tailwind CSS",
    "Supabase",
    "PostgreSQL",
    "Stripe",
    "Jest",
    "Vercel",
];

export default techStack;
