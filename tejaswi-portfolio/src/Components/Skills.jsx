export default function Skills() {
  return (
    <section id="skills" className="min-h-screen px-12 py-24 bg-black text-white">
      {/* WHAT I DO */}
      <p className="text-center text-primary tracking-widest text-sm mb-3">
        — WHAT I DO
      </p>

      <h2 className="text-center text-4xl md:text-5xl font-semibold mb-20">
        My Experience And Expertise
      </h2>

      {/* PERCENTAGE RINGS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
        <Ring category="Programming" title="Python" value={90} />
        <Ring category="AI / ML" title="Machine Learning" value={85} />
        <Ring category="Database" title="SQL" value={88} />
        <Ring category="Analytics" title="Data Visualization" value={85} />
      </div>

      {/* LOWER SKILL GROUPS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <SkillGroup
          title="Programming"
          items={["Python", "C", "C++", "SQL", "JavaScript"]}
        />
        <SkillGroup
          title="ML Frameworks"
          items={["TensorFlow", "Keras", "Scikit-learn", "XGBoost"]}
        />
        <SkillGroup
          title="Visualization"
          items={["Matplotlib", "Seaborn", "Power BI", "Pandas"]}
        />
        <SkillGroup
          title="Tools & Cloud"
          items={["Git", "AWS EC2", "VS Code", "Jupyter", "GitHub"]}
        />
      </div>
    </section>
  );
}

/* ===================== RING COMPONENT ===================== */

function Ring({ category, title, value }) {
  const radius = 44;
  const stroke = 8;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div
      className="
        group
        rounded-2xl
        border border-white/10
        px-6 py-6
        flex flex-col items-center
        transition-all duration-300
        hover:-translate-y-2
        hover:shadow-[0_0_35px_rgba(249,115,22,0.25)]
      "
    >
      {/* CATEGORY */}
      <p className="text-xs tracking-widest text-gray-400 uppercase mb-2">
        {category}
      </p>

      {/* TITLE */}
      <p className="text-white font-medium mb-5">
        {title}
      </p>

      {/* RING */}
      <div className="relative w-28 h-28">
        <svg width="112" height="112" className="rotate-[-90deg]">
          {/* background ring */}
          <circle
            cx="56"
            cy="56"
            r={radius}
            stroke="rgba(255,255,255,0.12)"
            strokeWidth={stroke}
            fill="transparent"
          />

          {/* progress ring */}
          <circle
            cx="56"
            cy="56"
            r={radius}
            stroke="#f97316"
            strokeWidth={stroke}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>

        <span className="absolute inset-0 flex items-center justify-center text-lg font-semibold">
          {value}%
        </span>
      </div>
    </div>
  );
}

/* ===================== SKILL GROUP ===================== */

function SkillGroup({ title, items }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-black to-zinc-900 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-orange-500/20">
      <h3 className="text-primary font-semibold mb-4">
        {title}
      </h3>

      <div className="flex flex-wrap gap-3">
        {items.map((item, i) => (
          <span
            key={i}
            className="px-4 py-1.5 rounded-full bg-white/5 text-sm text-gray-300 hover:bg-orange-500 hover:text-black transition-all duration-300"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
