export const portfolioData = {
  name: "Vimal Thasan",
  phone: "+94 719 394 292",
  email: "mrvimal0501@gmail.com",
  github: "Mr-Vimal",
  location: "Vavuniya, Sri Lanka",
  summary:
    "Junior Full-Stack Web Developer & ICT Technician with hands-on experience building responsive web applications using React.js, Node.js, Express, and MongoDB. Strong foundation in RESTful APIs, JWT authentication, cloud deployment, computer hardware, and networking.",

  skills: [
    {
      category: "Languages",
      accent: "green" as const,
      tags: ["JavaScript", "Python", "TypeScript"],
    },
    {
      category: "Frontend",
      accent: "cyan" as const,
      tags: ["React.js", "Nextjs", "HTML", "CSS", "Bootstrap", "Tailwind CSS"],
    },
    {
      category: "Backend",
      accent: "green" as const,
      tags: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "REST APIs",
        "JWT",
        "Mysql",
      ],
    },
    {
      category: "Tools & DevOps",
      accent: "amber" as const,
      tags: ["Git", "GitHub", "Postman", "Jira", "Netlify", "Render", "AWS"],
    },
    {
      category: "Design",
      accent: "cyan" as const,
      tags: ["Figma", "Canva", "Adobe Photoshop"],
    },
    {
      category: "Systems",
      accent: "amber" as const,
      tags: ["Computer Hardware", "Networking", "API Testing", "Cloud Basics"],
    },
  ],

  experience: [
    {
      title: "IT Technician",
      company: "Dialog-Green Engineers",
      location: "Vavuniya, Sri Lanka",
      type: "Contract",
      period: "Oct 2025 – Present",
      active: true,
      accent: "green" as const,
      bullets: [
        "Installed, configured, and maintained technical systems and devices",
        "Troubleshot hardware, software, and network-related issues",
        "Worked with documentation, system logs, and technical reports",
        "Collaborated with engineers to support system reliability and performance",
      ],
    },
    {
      title: "Technical Officer",
      company: "Hirdaramani Fashion",
      location: "Vavuniya, Sri Lanka",
      type: "Contract",
      period: "Oct 2024 – Dec 2024",
      active: false,
      accent: "cyan" as const,
      bullets: [
        "Provided technical support for internal IT systems",
        "Assisted with system maintenance, data handling, and process optimization",
        "Supported users with software and hardware troubleshooting",
        "Gained experience in enterprise technical environments",
      ],
    },
  ],

  projects: [
    {
      id: "01",
      title: "Tech Space",
      url: "https://techspace-demo.vercel.app",
      type: "Full-Stack Web Application",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
      accent: "green" as const,
      description:
        "Secure full-stack web platform with role-based authentication. Engineered RESTful APIs for full CRUD operations and deployed to cloud with near-perfect uptime.",
      metrics: [
        { value: "100+", label: "Test Users" },
        { value: "90%", label: "Less Unauth" },
        { value: "99%", label: "Uptime" },
      ],
    },
    {
      id: "02",
      title: "Mummy's Briyani",
      url: "https://techspace-d.vercel.app",
      type: "Restaurant Website",
      stack: ["React.js", "Tailwind CSS"],
      accent: "cyan" as const,
      description:
        "Fully responsive restaurant website compatible across mobile, tablet, and desktop. Showcases menus, promotions, and contact info with smooth navigation.",
      metrics: [
        { value: "30%", label: "Faster Loads" },
        { value: "3", label: "Breakpoints" },
      ],
    },
    {
      id: "03",
      title: "Portfolio Website",
      url: "https://techspace-de.vercel.app",
      type: "Personal Branding",
      stack: ["React.js", "Tailwind CSS"],
      accent: "cyan" as const,
      description:
        "Professional developer portfolio with responsive layouts, smooth scrolling, and optimized recruiter experience — boosting average session duration.",
      metrics: [{ value: "+35%", label: "Session Time" }],
    },
    {
      id: "04",
      title: "Library Mgmt System",
      url: "https://techspace-dem.vercel.app",
      type: "CLI Application",
      stack: ["Python"],
      accent: "amber" as const,
      description:
        "Console-based system managing 500+ book records with file-based storage, availability tracking, and automated timestamping. Eliminated manual tracking errors.",
      metrics: [
        { value: "500+", label: "Book Records" },
        { value: "60%", label: "Less Manual Time" },
      ],
    },
  ],

  education: [
    {
      degree: "Diploma in ICT (Following)",
      school: "Rajarata University of Sri Lanka",
    },
    {
      degree: "Full-Stack Web Development (2023–2024)",
      school: "Uki Technology School",
    },
    { degree: "NVQ Level 4 – ICT & Hardware", school: "NAITA / VTA" },
    {
      degree: "G.C.E. A/L Commerce – Economics: C",
      school: "Secondary Education",
    },
    {
      degree: "G.C.E. O/L – Maths: A | ICT: S | English: S",
      school: "Secondary Education",
    },
  ],

  references: [
    {
      name: "Mr. Vithushan Logeswaran",
      role: "Lead Lecturer",
      email: "vithushan.work@gmail.com",
    },
    {
      name: "Mr. Ranojaan Mahendran",
      role: "Software Engineer, Hashnate Pvt. Ltd.",
      email: "—",
    },
  ],
};
