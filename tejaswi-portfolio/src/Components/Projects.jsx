import { Github } from "lucide-react";

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen px-12 py-28 bg-black text-white"
    >
      {/* TOP LABEL */}
      <p className="text-primary tracking-widest text-sm mb-3">
        — PROJECTS
      </p>

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-24 gap-8">
        <h2 className="text-4xl md:text-5xl font-semibold max-w-xl">
          My Recent Work
        </h2>

        <p className="text-gray-400 max-w-md">
          Here are some of my recent projects showcasing my skills and experience in
          various domains.
        </p>
      </div>

      {/* PROJECT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        <ProjectCard
          number="01"
          date="MAY 2025"
          title="Cardiovascular Disease Prediction"
          description="Machine learning model using Random Forest, XGBoost, and CatBoost achieving up to 98.1% accuracy for healthcare analytics."
          tags={["Python", "Scikit-learn", "XGBoost", "Pandas"]}
          gradient="from-red-900/70 to-orange-800/70"
          github="https://github.com/tej9911/Cardio-Vascular-Disease-Prediction"
        />

        <ProjectCard
          number="02"
          date="FEB–JUN 2025"
          title="LegalAid Chat Bot"
          description="AI-powered legal assistance chatbot built with Next.js and React. Features responsive UI with optimized server-side performance."
          tags={["Next.js", "React", "TypeScript", "Tailwind CSS"]}
          gradient="from-blue-900/70 to-cyan-800/70"
          github="https://github.com/tej9911/LegalAid-Chatbot"
        />

        <ProjectCard
          number="03"
          date="FEB–MAY 2025"
          title="EstateEase – Real Estate Management"
          description="Full-stack real estate management system with responsive frontend and MySQL backend for listings and transactions."
          tags={["HTML", "CSS", "JavaScript", "MySQL"]}
          gradient="from-emerald-900/70 to-teal-800/70"
          github="https://github.com/tej9911/EstateEase"
        />
      </div>

      {/* CTA */}
      <div className="flex justify-center mt-24">
        <a
          href="https://github.com/tej9911?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="
            bg-primary text-black px-10 py-4 rounded-full font-medium
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_0_40px_rgba(249,115,22,0.6)]
          "
        >
          See All My Work
        </a>
      </div>
    </section>
  );
}

/* ===================== PROJECT CARD ===================== */

function ProjectCard({
  number,
  date,
  title,
  description,
  tags,
  gradient,
  github,
}) {
  return (
    <div
      className="
        group
        relative
        rounded-2xl
        overflow-hidden
        border border-white/10
        transition-all duration-300
        hover:-translate-y-2
        hover:shadow-[0_0_55px_rgba(249,115,22,0.18)]
      "
    >
      {/* GITHUB ICON (HOVER) */}
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        className="
          absolute top-4 right-4 z-10
          opacity-0 scale-90
          group-hover:opacity-100 group-hover:scale-100
          transition-all duration-300
          bg-black/70 p-2 rounded-full
          hover:bg-primary hover:text-black
        "
      >
        <Github size={18} />
      </a>

      {/* TOP GRADIENT */}
      <div
        className={`h-44 flex items-center justify-center bg-gradient-to-br ${gradient}`}
      >
        <span className="text-white/20 text-6xl font-bold">
          {number}
        </span>
      </div>

      {/* CONTENT */}
      <div className="p-7">
        <p className="text-primary text-xs tracking-widest mb-2">
          {date}
        </p>

        <h3 className="text-lg font-semibold mb-3">
          {title}
        </h3>

        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          {description}
        </p>

        {/* TAGS (NO GLOW) */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="
                text-xs px-3 py-1 rounded-full
                bg-white/5 text-gray-300
              "
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
