import { ExternalLink } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen px-12 py-28 bg-black text-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* ================= WORK EXPERIENCE ================= */}
        <div>
          <p className="text-primary tracking-widest text-sm mb-3">
            — WORK EXPERIENCE
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold mb-10">
            Professional Journey
          </h2>

          <ExperienceItem
            title="AI-ML Virtual Intern"
            org="AWS AICTE"
            date="Apr 2025 – Jun 2025"
            desc={[
              "Gained hands-on experience with AWS services by managing and deploying EC2 instances.",
              "Practiced cloud computing concepts including instance configuration, monitoring, and resource management."
            ]}
          />

          <ExperienceItem
            title="Corporate Associate"
            org="ACM Student Chapter"
            date="Dec 2024 – Present"
            desc={[
              "Contributed original content to weekly journals and proposed engagement activities.",
              "Assisted in organizing quizzes and interactive events."
            ]}
          />

          <ExperienceItem
            title="Technical Member"
            org="DSC Club"
            date="Mar 2024 – Present"
            desc={[
              "Selected as a technical member collaborating on projects with Apollo Tyres.",
              "Contributed to ongoing technical initiatives and project execution."
            ]}
          />
        </div>

        {/* ================= CERTIFICATIONS ================= */}
        <div>
          <p className="text-primary tracking-widest text-sm mb-3">
            — CERTIFICATIONS
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold mb-10">
            Credentials & Awards
          </h2>

          <div className="rounded-2xl border border-white/10 p-6 space-y-4">
            <Certificate
              title="Data Visualizations"
              org="Forage · Tata Consultancy Services"
              link="https://drive.google.com/file/d/1QYGrIlEMuM1Fki50Yv7kBy4NXhUaNSJh/view?usp=drive_link"
              desc="Hands-on experience in data analysis, data visualization, KPI reporting, and executive insight communication through a Tata Consultancy Services simulation."
            />

            <Certificate
              title="Introduction to Database Management"
              org="NPTEL (IIT Madras)"
              link="https://drive.google.com/file/d/1iD0_Ir5of-rPzeaFxbRrAiA96R6kg8lW/view?usp=drive_link"
              desc="Trained in DBMS fundamentals, SQL, relational modeling, normalization, and data integrity."
            />

            <Certificate
              title="Introduction to Data Science"
              org="Cisco Networking Academy"
              link="https://drive.google.com/file/d/1R7DBoo_zgYYkN6KIQxC0mFdFa8Mfw7_B/view?usp=drive_link"
              desc="Built foundational knowledge in data science, data analytics, AI/ML concepts, and data-driven decision-making."
            />

            <Certificate
              title="Machine Learning Foundations"
              org="AWS Academy"
              link="https://drive.google.com/file/d/16PvY2xGY2RDEkl3VxmXpCW4vA0omLrAK/view?usp=sharing"
              desc="Trained in machine learning fundamentals, ML workflows, and AWS ML services through AWS Academy’s certified program."
            />

            <Certificate
              title="Cloud Foundations & Architecting"
              org="AWS Academy"
              link="https://drive.google.com/file/d/16a9GOXB16JiSQpYo3wVOTZBVdUlRxNsO/view?usp=sharing"
              desc="Learned core AWS services (EC2, S3, VPCs) and cloud architecture principles including scalability, security, and cost optimization."
            />

            <Certificate
              title="Introduction to AI"
              org="IBM"
              link="https://drive.google.com/file/d/1vbu4bnPdnott5SAJvFbzw80O1MFMAs4Y/view?usp=drive_link"
              desc="Explored foundational AI concepts including machine learning, neural networks, and NLP with practical exposure to IBM Watson tools."
            />
          </div>
        </div>

      </div>
    </section>
  );
}

/* ================= COMPONENTS ================= */

function ExperienceItem({ title, org, date, desc }) {
  return (
    <div
      className="
        group
        mb-6 p-6 rounded-2xl
        border border-white/10
        transition-all duration-300
        hover:-translate-y-2
        hover:border-primary/40
        hover:shadow-[0_0_55px_rgba(249,115,22,0.4)]
        hover:bg-white/[0.03]
      "
    >
      <div className="flex justify-between items-center mb-1">
        <h3 className="font-semibold text-white">
          {title}
        </h3>
        <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full">
          {date}
        </span>
      </div>

      <p className="text-gray-400 text-sm mb-2">
        {org}
      </p>

      {/* DESCRIPTION — HOVER ONLY */}
      <ul
        className="
          list-disc list-inside text-gray-400 text-sm
          opacity-0 translate-y-3
          group-hover:opacity-100 group-hover:translate-y-0
          transition-all duration-300
        "
      >
        {desc.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Certificate({ title, org, link, desc }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group block p-5 rounded-xl
        border border-white/10
        transition-all duration-300
        hover:-translate-y-2
        hover:border-primary/40
        hover:shadow-[0_0_45px_rgba(249,115,22,0.35)]
        hover:bg-white/[0.03]
      "
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="font-medium text-white">{title}</p>
          <p className="text-gray-400 text-sm">{org}</p>
        </div>

        <ExternalLink
          size={16}
          className="text-gray-500 group-hover:text-primary transition-colors"
        />
      </div>

      <p
        className="
          mt-3 text-gray-400 text-sm
          opacity-0 translate-y-3
          group-hover:opacity-100 group-hover:translate-y-0
          transition-all duration-300
        "
      >
        {desc}
      </p>
    </a>
  );
}
