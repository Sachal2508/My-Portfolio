"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "./SectionHeading";

interface SkillDomain {
  id: string;
  title: string;
  description: string;
  glow: string;
  skills: { name: string; details: string }[];
}

const skillDomains: SkillDomain[] = [
  {
    id: "01",
    title: "Programming Languages",
    description: "Core languages for low-level systems, enterprise applications, web development, and data science.",
    glow: "rgba(11,231,255,0.18)",
    skills: [
      { name: "C / C++", details: "Memory management, Data Structures, OOP" },
      { name: "C#", details: ".NET Core, Enterprise Apps, Object-Oriented Design" },
      { name: "Python", details: "Scripting, Automation, AI/ML, Data Processing" },
      { name: "JavaScript & TypeScript", details: "ES6+, Async/Await, Strict Typing, Web & Native" },
      { name: "SQL, HTML5 & CSS3", details: "Relational Queries, Semantic Web, Modern Styling" },
    ],
  },
  {
    id: "02",
    title: "Frontend Development",
    description: "Building responsive, high-performance, and interactive web and mobile interfaces.",
    glow: "rgba(139,124,255,0.2)",
    skills: [
      { name: "React.js & Next.js", details: "App Router, SSR, Custom Hooks, State Management" },
      { name: "Responsive Web Design", details: "Mobile-First, Flexible Grid Systems, CSS Utilities" },
      { name: "Capacitor", details: "Cross-Platform Native Apps, Mobile Plugins, Offline Mode" },
      { name: "Modern Web APIs", details: "DOM Manipulation, Canvas, Web Storage, Fetch API" },
    ],
  },
  {
    id: "03",
    title: "Backend Development",
    description: "Architecting scalable APIs, microservices, secure authentication, and cloud backends.",
    glow: "rgba(52,211,153,0.16)",
    skills: [
      { name: "ASP.NET Core / .NET", details: "Enterprise Web APIs, MVC Architecture, C#" },
      { name: "Node.js & Express.js", details: "Asynchronous Microservices, REST APIs" },
      { name: "Flask & FastAPI", details: "High-Performance Python Web Services & AI Endpoints" },
      { name: "REST APIs & Serverless", details: "HTTP Endpoints, Edge Execution, JSON Data" },
      { name: "Auth & Security", details: "JWT, OAuth, Role-Based Access Control (RBAC)" },
    ],
  },
  {
    id: "04",
    title: "AI & Machine Learning",
    description: "Deep learning models, computer vision, natural language processing, and AI automation.",
    glow: "rgba(255,77,109,0.16)",
    skills: [
      { name: "TensorFlow & PyTorch / Keras", details: "Neural Networks, CNNs, Deep Learning Models" },
      { name: "Scikit-learn & OpenCV", details: "Machine Learning, Image Processing, Object Detection" },
      { name: "NLP & Computer Vision", details: "Text Classification, Feature Extraction, Image Recognition" },
      { name: "Recommendation Systems", details: "Collaborative & Content-Based Filtering" },
      { name: "AI API Integration", details: "OpenAI & Gemini APIs, Chatbots & AI Agents" },
    ],
  },
  {
    id: "05",
    title: "Databases",
    description: "Relational schema design, ORM integration, real-time BaaS, and database migrations.",
    glow: "rgba(251,191,36,0.14)",
    skills: [
      { name: "SQL Server & PostgreSQL", details: "Relational Schemas, Stored Procedures, Indexing" },
      { name: "Supabase", details: "Real-time Postgres BaaS, Auth, Storage, Edge Functions" },
      { name: "Entity Framework Core", details: "C# ORM, Code-First Migrations, LINQ Queries" },
      { name: "Database Design", details: "Schema Normalization, Performance Optimization" },
    ],
  },
  {
    id: "06",
    title: "Tools & DevOps",
    description: "Developer tooling, containerization, API testing, IDEs, and continuous integration/deployment.",
    glow: "rgba(56,189,248,0.18)",
    skills: [
      { name: "Git & GitHub", details: "Version Control, Branching Strategies, CI Workflows" },
      { name: "Docker", details: "Containerization, Multi-Stage Builds, Isolated Environments" },
      { name: "Postman & API Testing", details: "Endpoint Validation, Automated Collection Testing" },
      { name: "Visual Studio & VS Code", details: "Full IDE Debugging, Profiling, Extensions" },
      { name: "Jupyter & Data Notebooks", details: "Interactive Data Exploration, ML Prototyping" },
      { name: "Vercel & Render", details: "Cloud Hosting, Edge Deployment, Continuous Integration" },
    ],
  },
];

function SkillCard({
  domain,
  index,
  total,
  progress,
}: {
  domain: SkillDomain;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Each card shrinks and dims slightly as the cards after it stack on top.
  const targetScale = 1 - (total - index) * 0.035;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const dim = useTransform(progress, [index / total, Math.min(1, (index + 1) / total)], [0, index === total - 1 ? 0 : 0.45]);

  return (
    <div
      className="sticky mb-10 md:mb-16"
      style={{ top: `calc(5.5rem + ${index * 14}px)`, zIndex: index + 1 }}
    >
      <motion.div
        style={{ scale, transformOrigin: "top center", willChange: "transform" }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[28px] border border-[var(--c-line)] bg-[#0b0d11] p-5 shadow-[0_-20px_40px_-20px_rgba(0,0,0,0.9)] sm:p-8 md:p-12"
      >
        {/* glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(420px circle at 100% 0%, ${domain.glow}, transparent 70%)` }}
        />
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-20 bg-black" />

        <div className="relative grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="flex flex-col justify-between gap-4 md:col-span-5">
            <div>
              <span className="font-mono text-sm text-accent">({domain.id})</span>
              <h3 className="mt-3 font-display text-[clamp(1.6rem,4.2vw,3rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                {domain.title}
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-2 md:text-base">{domain.description}</p>
          </div>

          <ul className="md:col-span-7">
            {domain.skills.map((s, i) => (
              <li
                key={s.name}
                className="group flex flex-col gap-1 border-b border-[var(--c-line)] py-3 last:border-b-0 sm:py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6"
              >
                <div className="flex shrink-0 items-center gap-3 whitespace-nowrap">
                  <span className="font-mono text-[11px] text-ink-3 transition-colors group-hover:text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flap font-display text-base font-semibold sm:text-lg">
                    <span>{s.name}</span>
                    <span aria-hidden>{s.name}</span>
                  </span>
                </div>
                <span className="pl-7 font-mono text-[11px] text-ink-3 sm:text-xs lg:pl-0 lg:text-right">
                  {s.details}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  return (
    <section id="skills" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="Skills"
          title="What I *do."
          description="Structured technical capabilities across six core engineering domains."
          className="mb-16 md:mb-24"
        />

        <div ref={containerRef} className="relative pb-[10vh]">
          {skillDomains.map((d, i) => (
            <SkillCard key={d.id} domain={d} index={i} total={skillDomains.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
