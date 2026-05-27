import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-32 hero-gradient">
      <div className="max-w-[90rem] mx-auto px-6 md:px-16 grid md:grid-cols-2 gap-20 items-center">
        
        {/* IMAGE (TOP ON MOBILE, RIGHT ON DESKTOP) */}
        <div className="flex justify-center md:justify-end md:order-2">
          <img
            src="https://i.imgur.com/Fs3lZr2.jpeg"
            alt="Tejaswi"
            className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-[5px] border-primary glow"
          />
        </div>

        {/* TEXT CONTENT */}
        <div className="md:order-1 text-center md:text-left">
          <p className="text-primary tracking-[0.3em] mb-5 text-xs md:text-sm">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1 className="text-[3.2rem] md:text-[5rem] font-semibold md:font-bold leading-[1.05] mb-6">
            Tejaswi
          </h1>

          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto md:mx-0 leading-7 mb-8 font-light">
            I transform data into meaningful insights and develop intelligent systems
            that solve real-world problems. Passionate about uncovering actionable
            insights using machine learning and data-driven methods.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex justify-center md:justify-start gap-6 text-xl text-gray-400 mb-10">
            <a
              href="https://github.com/tej9911"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/tejaswi-ponukupati-96a8a1271/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:ptejaswi9911@gmail.com"
              className="hover:text-primary transition"
            >
              <FaEnvelope />
            </a>
          </div>

          {/* BUTTONS */}
          <div className="flex justify-center md:justify-start gap-5">
            <a
              href="#projects"
              className="bg-primary text-black px-7 py-3 rounded-xl font-semibold"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-gray-700 px-7 py-3 rounded-xl text-gray-300"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>

      {/* SCROLL ARROW */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 scroll-arrow"
      >
        ↓
      </a>
    </section>
  );
}
