import { Project } from "@/types";
const data = [
  {
    "id": 1,
    "title": "Paisa",
    "description": "Expense tracking with reviewable drafts, budgets and separate currency totals. Personal web product with an Android web-app wrapper. Assisted entries remain editable before saving.",
    "image": "paisa.webp",
    "technologies": [
      "Next.js",
      "TypeScript",
      "PostgreSQL"
    ],
    "demoUrl": "https://expense-tracker-dun-iota-50.vercel.app",
    "codeUrl": null
  },
  {
    "id": 2,
    "title": "Digital Drift",
    "description": "A publishing app with Google and email sign-in, persistent sessions and author-owned posts. An Express application with PostgreSQL-backed identity and ownership checks. The preview shows the redesigned sign-in page.",
    "image": "drift-sign-in.webp",
    "technologies": [
      "Node.js",
      "Express",
      "EJS",
      "PostgreSQL"
    ],
    "demoUrl": "https://digitaldrift-mu.vercel.app/auth/login",
    "codeUrl": "https://github.com/Antagonist01/DigitalDrift_V1.000.0"
  },
  {
    "id": 3,
    "title": "CO₂e Entry Interface",
    "description": "A web-interface prototype for Scope 1, 2 and 3 emissions inputs. An earlier HTML and CSS exploration of data-entry forms, not an account-backed emissions reporting service.",
    "image": "co2-interface.webp",
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "demoUrl": "https://antagonist01.github.io/Prototype-CO2e-Tracker/scope1.html",
    "codeUrl": "https://github.com/Antagonist01/Prototype-CO2e-Tracker"
  },
  {
    "id": 4,
    "title": "Drum Kit",
    "description": "A small JavaScript experiment with playable drum sounds. A browser interaction exercise using illustrated keys and audio playback.",
    "image": "drum-kit.webp",
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "demoUrl": "https://antagonist01.github.io/DrumKit/",
    "codeUrl": "https://github.com/Antagonist01/DrumKit"
  }
];
export const projects: Project[] = data.map(project => ({...project,codeUrl:project.codeUrl || undefined,image:import.meta.env.BASE_URL+"previews/"+project.image,technologies:project.technologies.map(name=>({name,bgColor:"bg-primary-900/60",textColor:"text-primary-300"}))}));
