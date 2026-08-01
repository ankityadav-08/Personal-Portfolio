// ---------------------------------------------------------------
// Edit everything in this file to make the site yours.
// No need to touch any component code below.
// ---------------------------------------------------------------

export const profile = {
  name: "Ankit Kumar",
  logo: "₳₭",
  role: "Software Developer",
  email: "ankityadav12082@gmail.com",
  location: "India",
  focus: "Product design · Front-end · 3D",
  availability: "Open for select projects",
  tools: "React · Three.js · Java · Databases",
};

export const social = [
  { label: "GitHub", url: "https://github.com/ankityadav-08" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ankit-kumar-a3827032a" },
];

export const about = {
  heading: "Full-stack by necessity, front-end by preference.",
  paragraphs: [
    "I build software end to end — from database schema and backend logic to the interface people actually touch. Most of my work lives at that intersection, where a clean data model and a clean UI end up being the same problem solved twice.",
    "I've built catalog and booking sites for real clients, and full-stack systems to learn how the pieces fit together properly. Lately I've been spending more time in Three.js, treating the browser as a real-time rendering surface rather than just a document.",
  ],
  tags: ["React", "Three.js", "Java", "Databases", "Full-stack Development"],
};

export const projects = [
  {
    glyph: "B",
    title: "Bakery Catalog",
    year: "2026",
    description:
      "A bakery catalog site built for a client — browsable product listings backed by a database, with the storefront and backend both handled end-to-end.",
    tags: ["React", "Database", "Backend", "Design Lead"],
    url: "https://bakery-catalog-psi.vercel.app",
  },
  {
    glyph: "V",
    title: "Sthapana Vastu Consultancy",
    year: "2025",
    description:
      "A consultancy site for a Vastu Shastra practice — presenting personalized guidance for homes, offices, and commercial spaces with a calm, modern layout.",
    tags: ["React", "Frontend", "Client Site"],
    url: "https://vastu-web-psi.vercel.app",
  },
  {
    glyph: "S",
    title: "Student Management System",
    year: "2025",
    description:
      "A full-stack student management system built to learn end-to-end architecture — separate frontend and backend services handling records and workflows.",
    tags: ["React", "Java", "Full-stack"],
    url: "https://github.com/ankityadav-08/Student-Management-System",
  },
];

export const skillGroups = [
  {
    category: "Front-end",
    items: [
      { name: "React", level: 4, label: "ADVANCED" },
      { name: "JavaScript", level: 4, label: "ADVANCED" },
      { name: "CSS / Responsive UI", level: 4, label: "ADVANCED" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Java", level: 4, label: "ADVANCED" },
      { name: "API design", level: 3, label: "INTERMEDIATE" },
      { name: "Node.js", level: 3, label: "INTERMEDIATE" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "SQL", level: 3, label: "INTERMEDIATE" },
      { name: "Schema design", level: 3, label: "INTERMEDIATE" },
    ],
  },
  {
    category: "3D / creative",
    items: [
      { name: "Three.js / WebGL", level: 3, label: "INTERMEDIATE" },
      { name: "Interactive UI", level: 3, label: "INTERMEDIATE" },
    ],
  },
];
