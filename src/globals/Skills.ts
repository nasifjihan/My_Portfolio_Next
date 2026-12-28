import type { GlobalConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

/** Shown until the list is saved in the admin for the first time. */
const DEFAULT_GROUPS = [
  {
    title: "Frontend",
    skills: [
      "HTML",
      "CSS",
      "SCSS",
      "JavaScript",
      "TypeScript",
      "React JS",
      "Next JS",
      "Redux",
      "Redux Toolkit",
      "RTK Query",
      "TanStack Query",
      "Bootstrap",
      "Tailwind",
      "Material UI",
      "Ant Design",
      "ShadCN",
      "Recharts",
      "ECharts",
      "AOS",
      "Motion",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node JS",
      "Express JS",
      "SQL",
      "NoSQL",
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
      "MySQL",
      "Prisma ORM",
      "Redis",
      "Firebase",
      "REST API",
      "JWT",
      "Cloudinary",
      "Nodemailer",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Docker",
      "CI/CD",
      "GitHub",
      "GitLab",
      "VS Code",
      "Dev Tools",
      "Postman",
      "Hoppscotch",
      "OAuth",
      "Bcrypt",
      "Axios",
      "Zod",
      "Jira",
      "Cypress",
      "ClickUp",
      "Netlify",
      "Vercel",
      "Render",
      "Linux",
    ],
  },
  {
    title: "Design",
    skills: [
      "Figma",
      "Adobe XD",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe Premiere Pro",
      "Adobe After Effect",
      "MS Office",
      "Sketch",
      "Canva",
    ],
  },
];

export const Skills: GlobalConfig = {
  slug: "skills",
  access: {
    read: () => true,
  },
  admin: {
    group: "Content",
    description: "Type a skill and press Enter. Known names get their own icon on the website.",
  },
  hooks: {
    afterChange: [() => revalidateContent([CONTENT_TAGS.skills])],
  },
  fields: [
    {
      name: "groups",
      type: "array",
      labels: { singular: "Group", plural: "Groups" },
      defaultValue: DEFAULT_GROUPS,
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
        },
        {
          name: "skills",
          type: "text",
          hasMany: true,
          required: true,
        },
      ],
    },
  ],
};
