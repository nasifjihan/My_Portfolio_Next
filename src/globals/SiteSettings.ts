import type { GlobalConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  access: {
    read: () => true,
  },
  admin: {
    group: "Website",
  },
  hooks: {
    afterChange: [() => revalidateContent([CONTENT_TAGS.siteSettings])],
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      defaultValue: "Nasif Jihan",
    },
    {
      name: "role",
      type: "text",
      defaultValue: "MERN Stack Developer",
    },
    {
      name: "tagline",
      type: "text",
    },
    {
      name: "heroTaglines",
      type: "array",
      label: "Hero rotating taglines",
      fields: [
        {
          name: "text",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "heroEyebrow",
      type: "text",
      label: "Hero small heading",
      defaultValue: "WELCOME TO MY WORLD",
    },
    {
      name: "heroIntro",
      type: "textarea",
      label: "Hero intro",
      defaultValue:
        "I specialize in developing dynamic and responsive web applications using the MERN stack — MongoDB, Express.js, React, and Node.js. Whether it's creating a sleek frontend with React or building a robust backend with Node.js and Express, I bring a comprehensive skill set to every project. My goal is to deliver high-quality, user-centric solutions that enhance digital experiences.",
    },
    {
      name: "yearsOfExperience",
      type: "text",
      required: true,
      defaultValue: "4+",
      admin: {
        description:
          "Shown on the home page and above the resume. The About page has its own number under Stats.",
      },
    },
    {
      name: "educationRange",
      type: "text",
      label: "Education years",
      defaultValue: "2013-2023",
    },
    {
      name: "experienceRange",
      type: "text",
      label: "Job experience years",
      defaultValue: "2024-Present",
    },
    {
      name: "url",
      type: "text",
      label: "Site URL",
    },
    {
      name: "email",
      type: "email",
    },
    {
      name: "phone",
      type: "text",
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "basedIn",
      type: "text",
    },
    {
      name: "employer",
      type: "text",
    },
    {
      name: "jobTitle",
      type: "text",
    },
    {
      name: "availability",
      type: "text",
      defaultValue: "I am available for freelance work.",
      admin: {
        description: "Shown in the contact section. Leave empty to hide it.",
      },
    },
    {
      name: "resume",
      type: "upload",
      relationTo: "media",
      label: "Resume / CV (PDF)",
    },
    {
      name: "socials",
      type: "array",
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
        },
        {
          name: "href",
          type: "text",
          required: true,
        },
      ],
    },
  ],
};
