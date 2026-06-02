/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  year: string;
  tech: string[];
  link?: string;
  image?: string;
  impact: string;
  status: string;
  scope: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  description: string[];
}

export interface Skill {
  name: string;
  level: number; // 1-100
  category: 'Language' | 'Frontend' | 'Backend' | 'Database' | 'Tool' | 'Concept';
}

import chaiWalePreview from "./assets/images/chai_wale_preview_1779004018671.png";
import wellmindJunctionPreview from "./assets/images/wellmind_junction_preview.png";

export const PORTFOLIO_DATA = {
  name: "Ayush Garg",
  title: "Software Developer",
  email: "ayushgarg.official07@gmail.com",
  phone: "8875978050",
  location: "Jaipur, Rajasthan",
  linkedin: "linkedin.com/in/ayushgarg56",
  instagram: "www.instagram.com/a_yush.107?igsh=MXF5ZW50cXo5dG1vZA==",
  github: "github.com/Ayushgargdeveloper",
  objective: "Computer Science graduate passionate about developing efficient and scalable software solutions. Seeking an opportunity to apply my coding skills, learn emerging technologies, and contribute to impactful real-world projects.",
  education: {
    degree: "B.Tech, Computer Science & Engineering",
    institution: "Swami Keshvanand Institute of Technology, Jaipur",
    period: "2021-2025",
    metrics: "CGPA: 8.49 | 12th: 74% | 10th: 87%"
  },
  skills: [
    { name: "C++", level: 85, category: "Language" },
    { name: "Python", level: 80, category: "Language" },
    { name: "JavaScript", level: 90, category: "Language" },
    { name: "SQL", level: 85, category: "Language" },
    { name: "React", level: 88, category: "Frontend" },
    { name: "Tailwind CSS", level: 85, category: "Frontend" },
    { name: "Vite", level: 82, category: "Frontend" },
    { name: "Node.js", level: 90, category: "Backend" },
    { name: "Express.js", level: 90, category: "Backend" },
    { name: "Mongoose", level: 85, category: "Backend" },
    { name: "MongoDB", level: 85, category: "Database" },
    { name: "Supabase", level: 80, category: "Database" },
    { name: "Git", level: 85, category: "Tool" },
    { name: "VS Code", level: 95, category: "Tool" },
    { name: "OOP", level: 90, category: "Concept" },
    { name: "SDLC", level: 85, category: "Concept" },
    { name: "DBMS", level: 90, category: "Concept" },
    { name: "Problem Solving", level: 90, category: "Concept" }
  ] as Skill[],
  experience: [
    {
      company: "Efficacious",
      role: "Software Developer (Full-Time)",
      period: "March 2026 - Present",
      description: [
        "Developed and maintained backend APIs using Node.js and Express.js.",
        "Assisted in debugging, fixing backend issues, and optimizing server-side logic."
      ]
    },
    {
      company: "Quarks",
      role: "Backend Development Training (Paid)",
      period: "August 2024",
      location: "Jaipur",
      description: [
        "Hands-on backend training focused on designing and database management.",
        "Applied concepts to build the backend of Doctor's Hub (Node.js, MongoDB)."
      ]
    },
    {
      company: "IBM",
      role: "Web Development Intern",
      period: "June-August 2023",
      location: "Jaipur",
      description: [
        "Developed the Chai Wale website using HTML/CSS/JS.",
        "Implemented Login, Register, and Payment modules to enhance functionality."
      ]
    },
    {
      company: "Industrial Training",
      role: "SKIT Jaipur",
      period: "July-August 2022",
      description: [
        "Completed end-to-end SDLC: designing, coding, and deploying backend systems."
      ]
    }
  ] as Experience[],
  projects: [
    {
      id: "wellmind-junction",
      title: "WellMind Junction",
      description: "Comprehensive digital platform for youth mental health and well-being. Built secure storage for profiles and assessment scores.",
      category: "Mental-Health Application",
      year: "2024",
      tech: ["Supabase", "React", "Node.js"],
      link: "https://www.wellmindjunction.com/",
      image: wellmindJunctionPreview,
      impact: "Secure profile and score storage",
      status: "Live Platform",
      scope: "Youth wellness, assessments, user data"
    },
    {
      id: "doctors-hub",
      title: "Doctor's Hub",
      description: "Real-time appointment management system for viewing doctor availability and booking slots.",
      category: "Healthcare Platform",
      year: "2025",
      tech: ["Node.js", "MongoDB", "Express.js"],
      link: "#",
      impact: "Real-time slot visibility",
      status: "Backend System",
      scope: "Appointments, availability, booking flow"
    },
    {
      id: "chai-wale",
      title: "Chai Wale",
      description: "Responsive site supporting ordering, table booking, and a simple payment portal.",
      category: "Cafe Website",
      year: "2022",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://chai-wale-1uqq76u0c-ayushgargdevelopers-projects.vercel.app/",
      image: chaiWalePreview,
      impact: "Ordering and table booking UX",
      status: "Deployed Site",
      scope: "Menu, booking, payment portal"
    }
  ] as Project[],
  achievements: [
    "Led YuvaShakti - 6-member team; ranked Top 15 in SIH 2024 and 8th in SIH SKIT 2023 prelims.",
    "Achieved Top Performer in Jaipur in the Agentic Premier League hosted by Google Cloud.",
    "Completed NPTEL Honors courses in Computer Science."
  ]
};
