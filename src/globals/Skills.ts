import type { GlobalConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

/** Shown until the list is saved in the admin for the first time. */
const DEFAULT_GROUPS = Object.entries({
  Frontend: [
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
  Backend: [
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
  Tools: [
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
  Design: [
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
}).map(([title, names]) => ({ title, skills: names.map((name) => ({ name })) }));

export const Skills: GlobalConfig = {
  slug: "skills",
  access: {
    read: () => true,
  },
  admin: {
    group: "Content",
    description:
      "Open a group to add, edit or drag its skills. Known names get their icon automatically.",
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
      admin: {
        initCollapsed: true,
        components: { RowLabel: "/components/admin/SkillLabels#GroupLabel" },
      },
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
        },
        {
          name: "skills",
          type: "array",
          required: true,
          labels: { singular: "Skill", plural: "Skills" },
          admin: {
            initCollapsed: true,
            components: { RowLabel: "/components/admin/SkillLabels#SkillLabel" },
          },
          fields: [
            {
              name: "name",
              type: "text",
              required: true,
            },
            {
              name: "icon",
              type: "text",
              admin: {
                components: { Field: "/components/admin/SkillIconField" },
              },
            },
            {
              name: "image",
              type: "upload",
              relationTo: "media",
              label: "Own icon",
              admin: {
                description:
                  "Only if the list above has no fitting icon. A small square PNG works best.",
              },
            },
          ],
        },
      ],
    },
  ],
};
