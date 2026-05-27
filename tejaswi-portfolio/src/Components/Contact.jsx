export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen px-12 py-28 bg-black text-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

        {/* ================= LEFT INFO ================= */}
        <div>
          <p className="text-primary tracking-widest text-sm mb-4">
            — GET IN TOUCH
          </p>

          <h2 className="text-4xl font-semibold mb-10">
            Let's Start a Conversation
          </h2>

          <div className="space-y-6">
            <InfoItem
              icon="mail"
              label="Email"
              value="ptejaswi9911@gmail.com"
              link="mailto:ptejaswi9911@gmail.com"
            />

            <InfoItem
              icon="phone"
              label="Phone"
              value="+91-6281971839"
            />

            <InfoItem
              icon="location"
              label="Location"
              value="Hyderabad, India"
            />
          </div>

          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="text-sm text-gray-400 mb-4">Follow Me</p>

            <div className="flex gap-4">
              <SocialIcon
                link="https://github.com/tej9911"
                icon="github"
              />
              <SocialIcon
                link="https://www.linkedin.com/in/tejaswi-ponukupati-96a8a1271/"
                icon="linkedin"
              />
            </div>
          </div>
        </div>

        {/* ================= RIGHT FORM ================= */}
        <div
          className="
            relative rounded-2xl
            border border-white/10
            bg-gradient-to-br from-black to-black/70
            p-8 transition-all duration-500
            hover:-translate-y-2
            hover:border-primary/40
            hover:shadow-[0_0_180px_-30px_rgba(255,115,0,0.45)]
          "
        >
          <h3 className="text-xl font-semibold mb-6">
            Send a Message
          </h3>

          <form className="space-y-5">
            <Input label="Name" placeholder="Your name" />
            <Input label="Email" placeholder="your@email.com" />
            <Textarea label="Message" placeholder="Your message..." />

            <button
              type="submit"
              className="
                w-full mt-4 py-3 rounded-xl
                bg-primary text-black font-semibold
                flex items-center justify-center gap-2
                transition-all duration-300
                hover:shadow-[0_0_40px_rgba(255,115,0,0.6)]
              "
            >
              <svg width="18" height="18" fill="none" stroke="black" strokeWidth="2">
                <path d="M2 9l14-7-4 14-2-5-4-2z" />
              </svg>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ================= SUB COMPONENTS ================= */

function InfoItem({ icon, label, value, link }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center">
        <Icon type={icon} />
      </div>

      <div>
        <p className="text-sm text-gray-400">{label}</p>
        {link ? (
          <a href={link} className="hover:text-primary transition">
            {value}
          </a>
        ) : (
          <p>{value}</p>
        )}
      </div>
    </div>
  );
}

function SocialIcon({ icon, link }) {
  return (
    <a
      href={link}
      target="_blank"
      className="
        w-11 h-11 rounded-xl border border-white/10
        flex items-center justify-center
        transition-all duration-300
        hover:-translate-y-1
        hover:border-primary
        hover:shadow-[0_0_30px_rgba(255,115,0,0.5)]
      "
    >
      <Icon type={icon} />
    </a>
  );
}

function Input({ label, placeholder }) {
  return (
    <div>
      <label className="text-sm text-gray-400">{label}</label>
      <input
        placeholder={placeholder}
        className="
          w-full mt-2 px-4 py-3 rounded-xl
          bg-white/5 border border-white/10
          focus:outline-none focus:border-primary
        "
      />
    </div>
  );
}

function Textarea({ label, placeholder }) {
  return (
    <div>
      <label className="text-sm text-gray-400">{label}</label>
      <textarea
        rows="4"
        placeholder={placeholder}
        className="
          w-full mt-2 px-4 py-3 rounded-xl
          bg-white/5 border border-white/10
          focus:outline-none focus:border-primary
          resize-none
        "
      />
    </div>
  );
}

/* ================= ICONS ================= */

function Icon({ type }) {
  const stroke = "#ff7300";

  if (type === "mail")
    return (
      <svg width="20" height="20" fill="none" stroke={stroke} strokeWidth="1.8">
        <rect x="3" y="5" width="14" height="10" rx="2" />
        <path d="M3 6l7 5 7-5" />
      </svg>
    );

  if (type === "phone")
    return (
      <svg width="20" height="20" fill="none" stroke={stroke} strokeWidth="1.8">
        <path d="M5 3h4l1 4-2 1a11 11 0 005 5l1-2 4 1v4c0 1-1 2-2 2A15 15 0 013 5c0-1 1-2 2-2z" />
      </svg>
    );

  if (type === "location")
    return (
      <svg width="20" height="20" fill="none" stroke={stroke} strokeWidth="1.8">
        <circle cx="10" cy="8" r="3" />
        <path d="M10 21s6-6 6-11a6 6 0 10-12 0c0 5 6 11 6 11z" />
      </svg>
    );

  if (type === "github")
    return (
      <svg width="20" height="20" fill="none" stroke={stroke} strokeWidth="1.6">
        <path d="M12 19c4 1 4-2 4-2v-3a3 3 0 00-.9-2.1c3-.3 6-1.5 6-7a5.4 5.4 0 00-1.5-3.8A5 5 0 0019 1s-1.2-.3-4 1.5a14 14 0 00-6 0C6.2.7 5 1 5 1a5 5 0 00-.6 3.1A5.4 5.4 0 003 8c0 5.5 3 6.7 6 7A3 3 0 008 18v1s0 3 4 2z" />
      </svg>
    );

  return (
    <svg width="20" height="20" fill="none" stroke={stroke} strokeWidth="1.6">
      <path d="M4 3a2 2 0 012-2h8a2 2 0 012 2v14l-6-3-6 3V3z" />
    </svg>
  );
}
