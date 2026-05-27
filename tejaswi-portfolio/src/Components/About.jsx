export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center px-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full">

        {/* LEFT — MY KNOWLEDGE */}
        <div>
          <p className="text-primary tracking-widest text-sm mb-6">
            — MY KNOWLEDGE
          </p>

          <div className="space-y-6">
            <KnowledgeItem
              title="Data Analysis & Visualization"
              desc="Transform raw data into actionable insights with clear visualizations and reports."
              icon="📊"
            />
            <KnowledgeItem
              title="Machine Learning Development"
              desc="Build and deploy ML models for prediction, classification, and pattern recognition."
              icon="🧠"
            />
            <KnowledgeItem
              title="Exploratory Data Analysis"
              desc="Investigate datasets to discover patterns, detect anomalies, and understand relationships before modeling."
              icon="🔍"
            />
          </div>
        </div>

        {/* RIGHT — ABOUT CARD */}
        <div className="relative">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-black to-zinc-900 p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-orange-500/20">

            <p className="text-primary tracking-widest text-sm mb-4">
              — ABOUT
            </p>

            <p className="text-gray-300 leading-relaxed mb-6">
              I'm an aspiring Data Analyst pursuing B.Tech in CSE (Data Science) at SRM Institute of Science & Technology.
              My journey in data science is driven by a passion for uncovering insights that drive impactful decisions.
            </p>

            <p className="text-gray-300 leading-relaxed mb-8">
              With hands-on experience in Python, Machine Learning, SQL, and cloud technologies, I specialize in building
              practical AI applications and interactive web solutions. I'm a fast learner, analytical thinker, and
              collaborative team member.
            </p>

            <h4 className="text-white font-semibold mb-4">Education</h4>

            <div className="space-y-5">
              <div className="flex justify-between">
                <div>
                  <p className="font-medium text-white">
                    B.Tech CSE (Data Science)
                  </p>
                  <p className="text-gray-400 text-sm">
                    SRM Institute of Science & Technology
                  </p>
                </div>
                <span className="text-primary text-sm">2023–2027</span>
              </div>

              <div className="flex justify-between">
                <div>
                  <p className="font-medium text-white">
                    Intermediate (PCM)
                  </p>
                  <p className="text-gray-400 text-sm">
                    Sri Chaitanya Junior Kalasala
                  </p>
                </div>
                <span className="text-primary text-sm">2021–2023</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

/* ---------------- SUB COMPONENT ---------------- */

function KnowledgeItem({ title, desc, icon }) {
  return (
    <div className="group relative border-b border-white/10 pb-5 cursor-pointer transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-xl transition-all duration-300 group-hover:bg-orange-500/20 group-hover:shadow-orange-500/30">
          {icon}
        </div>

        <div>
          <p className="text-white font-medium transition-all duration-300 group-hover:text-primary group-hover:tracking-wide">
            {title}
          </p>

          <p className="text-gray-400 text-sm max-h-0 overflow-hidden transition-all duration-300 group-hover:max-h-20 group-hover:mt-2">
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
}
