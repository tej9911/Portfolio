export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur border-b border-gray-800">
      <div className="max-w-[90rem] mx-auto px-16 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">Tejaswi.</h1>

        <div className="hidden md:flex gap-14 text-sm tracking-wide text-gray-300">
          <a href="#about" className="hover:text-primary">About</a>
          <a href="#skills" className="hover:text-primary">Skills</a>
          <a href="#projects" className="hover:text-primary">Projects</a>
          <a href="#experience" className="hover:text-primary">Experience</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </div>

<a
  href="https://drive.google.com/file/d/151hPwlOBiUPR6SP8vYIO6FIuC7o_RfFS/view?usp=drive_link"
  target="_blank"
  rel="noopener noreferrer"
  className="
    px-6 py-2 rounded-xl bg-primary text-black font-semibold
    transition-all duration-300
    hover:shadow-[0_0_35px_rgba(255,115,0,0.6)]
    hover:-translate-y-1
  "
>
  Resume
</a>

      </div>
    </nav>
  );
}
