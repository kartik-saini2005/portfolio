import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import "./index.css";

const apiBase =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? "" : "http://localhost:5000");

function Pill({ children }) {
  return <span className="pill">{children}</span>;
}

function Section({ id, heading, eyebrow, children, center = false }) {
  return (
    <section id={id} className="section-padding" aria-labelledby={`${id}-heading`}>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className={center ? "text-center space-y-3" : "space-y-3"}>
          {eyebrow && <p className="tag inline-block">{eyebrow}</p>}
          {heading && (
            <h2 id={`${id}-heading`} className={`section-heading ${center ? "mx-auto" : ""}`}>
              {heading}
            </h2>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

function SkillCard({ category, items, index }) {
  return (
    <motion.div
      className="card flex flex-col justify-between"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div>
        <span className="tag mb-3">{category}</span>
        <div className="flex flex-wrap gap-2 mt-3">
          {(items || []).map((skill, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/10 text-white border border-white/10 hover:bg-primary/20 transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCard({ item, index }) {
  return (
    <motion.div
      className="card flex flex-col justify-between space-y-4 border border-white/10 hover:border-accent/40 transition-colors"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="tag text-accent border-accent/30">{item.tag || "Project"}</span>
          {item.metric && <span className="text-xs font-semibold text-slate-300">{item.metric}</span>}
        </div>
        <h3 className="text-xl font-bold text-white tracking-tight">{item.title}</h3>
        <p className="muted text-sm leading-6">{item.description}</p>
        
        {item.tools && item.tools.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {item.tools.map((tool, idx) => (
              <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-slate-300 border border-white/10">
                {tool}
              </span>
            ))}
          </div>
        )}
      </div>

      {item.liveUrl && (
        <div className="pt-2">
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full text-xs justify-center gap-2"
          >
            <span>Visit Live Platform</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      )}
    </motion.div>
  );
}

function TimelineItem({ item, index }) {
  return (
    <motion.div
      className="glass rounded-2xl p-6 border border-white/10 space-y-2 hover:border-white/20 transition-all"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <span className="tag text-xs">{item.period}</span>
      <h4 className="text-lg font-semibold text-white pt-1">{item.title}</h4>
      <p className="muted text-sm leading-6">{item.description}</p>
    </motion.div>
  );
}

function EducationCard({ item, index }) {
  return (
    <motion.div
      className="glass rounded-2xl p-6 border border-white/10 flex flex-col justify-between space-y-3"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs text-accent font-medium mb-1">
          <span>{item.period}</span>
          <span>{item.location}</span>
        </div>
        <h4 className="text-lg font-bold text-white">{item.degree}</h4>
        <p className="text-sm text-slate-300">{item.institution}</p>
      </div>
      <div className="pt-2 border-t border-white/10 flex justify-between items-center text-xs">
        <span className="text-slate-400">Score / Grade</span>
        <span className="font-semibold text-accent">{item.score}</span>
      </div>
    </motion.div>
  );
}

function CTA({ data, center = false }) {
  if (!data) return null;
  return (
    <div className="glass rounded-3xl p-10 sm:p-12 shadow-soft border border-white/10">
      <div className={center ? "text-center space-y-4" : "space-y-4"}>
        <h3 className="text-2xl sm:text-3xl font-bold text-white">{data.heading}</h3>
        <p className="muted text-base leading-7">{data.body}</p>
        <div className={center ? "flex flex-col sm:flex-row gap-3 justify-center pt-2" : "flex flex-col sm:flex-row gap-3 pt-2"}>
          {data.primaryHref && (
            <a className="btn-primary" href={data.primaryHref}>
              {data.primaryText}
            </a>
          )}
          {data.secondaryHref && (
            <a className="btn-secondary" href={data.secondaryHref}>
              {data.secondaryText}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ContactForm({ apiBase }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err?.errors ? "Validation error" : "Failed to submit");
      }
      setStatus("Thank you! Your message has been sent successfully.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="glass rounded-3xl p-8 space-y-4 border border-white/10">
      <div>
        <label className="block text-sm font-medium text-slate-200 mb-1">Name</label>
        <input
          type="text"
          className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-accent transition-colors"
          placeholder="Your Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-200 mb-1">Email</label>
        <input
          type="email"
          className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-accent transition-colors"
          placeholder="your.email@example.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-200 mb-1">Message</label>
        <textarea
          className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-accent min-h-[140px] transition-colors"
          placeholder="How can I help you?"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
        />
      </div>
      <button type="submit" className="btn-primary w-full justify-center" disabled={loading}>
        {loading ? "Sending..." : "Send Message"}
      </button>
      {status && <p className="text-sm text-center text-accent pt-2 font-medium">{status}</p>}
    </form>
  );
}

const DEFAULT_CONTENT = {
  hero: {
    eyebrow: "Full Stack Developer & CS Student",
    title: "Kartik Saini",
    subtitle:
      "Computer Science student skilled in React.js, JavaScript, Node.js, Express.js, MongoDB, REST APIs, C++, DSA, OOPs, and SQL. Experienced in building responsive web applications and AI-powered platforms.",
    primaryCta: { text: "View Projects", href: "#work" },
    secondaryCta: { text: "Contact Me", href: "#contact" },
    backgroundGradient: ["#0ea5e9", "#6366f1", "#a855f7"],
  },
  contactInfo: {
    email: "kartiksainisaini165@gmail.com",
    phone: "+91-7891393618",
    linkedin: "https://linkedin.com/in/kartiksaini2005",
    github: "https://github.com/kartik-saini2005",
  },
  about: {
    heading: "Crafting scalable & intelligent web solutions",
    body: "I am a Computer Science student and Full Stack Developer pursuing B.Tech at Arya College of Engineering & IT (CGPA: 8.10). I specialize in designing and engineering high-performance web applications using modern MERN stack technology, clean component architectures, RESTful APIs, and responsive design systems.",
    bullets: [
      "Full Stack Web Development (React.js, Node.js, Express.js, MongoDB)",
      "Strong Foundations in Data Structures, Algorithms (C++) & Object-Oriented Programming",
      "AI Integration & Responsive SaaS Web Applications",
      "Experience with Git/GitHub workflows, Postman API testing & JWT Authentication",
    ],
  },
  skills: [
    {
      category: "Frontend",
      items: ["React.js", "JavaScript (ES6+)", "TailwindCSS", "Bootstrap", "HTML5", "CSS3"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "MySQL", "Database Design", "Data Modeling"],
    },
    {
      category: "Programming",
      items: ["C++ (Data Structures & Algorithms)", "Python"],
    },
    {
      category: "Tools & Practices",
      items: ["Git & GitHub", "Postman", "Agile Workflow", "Clean Code"],
    },
  ],
  features: [
    {
      title: "Full Stack Mastery",
      description: "Building production-grade MERN applications with secure authentication, seamless routing, and robust state management.",
      icon: "stack",
      highlight: "React + Node + Express",
    },
    {
      title: "AI-Powered SaaS",
      description: "Developing intelligent web solutions and browser-based AI workflows powered by custom backend APIs.",
      icon: "sparkles",
      highlight: "Quick-AI Platform",
    },
    {
      title: "Clean Architecture",
      description: "Writing maintainable C++ algorithms, structured database schemas in MongoDB/SQL, and clean modular code.",
      icon: "grid",
      highlight: "DSA & DB Design",
    },
  ],
  highlights: [
    {
      title: "Quick-AI SaaS Platform",
      description: "Developed an AI-powered SaaS platform with responsive React and Tailwind CSS workflows for browser-based AI features. Integrated Node.js and Express.js backend APIs for seamless request processing and result delivery.",
      tag: "Featured AI SaaS",
      metric: "Live App",
      liveUrl: "https://quik-ai-dusky.vercel.app/",
      tools: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Git & GitHub", "Postman"],
    },
    {
      title: "Wonderlust (Airbnb Clone)",
      description: "Built a full-stack Airbnb-style web application with authentication, property listings, booking workflows, and responsive UI. Integrated RESTful APIs and MongoDB to manage users, listings, reviews, bookings, and application data.",
      tag: "Full Stack MERN",
      metric: "Live App",
      liveUrl: "https://wanderlust-airbnb-clone-sasr.onrender.com",
      tools: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB", "Git & GitHub", "Postman"],
    },
  ],
  timeline: [
    {
      period: "05/2026 – 07/2026",
      title: "Full Stack Development Intern @ Elevance Skills",
      description: "Built 5+ responsive React.js interfaces, state management, routing, and modern frontend workflows improving usability across desktop and mobile devices.",
    },
    {
      period: "02/2026 – 03/2026",
      title: "Engineered Quick-AI SaaS Platform",
      description: "Developed browser-based AI SaaS application with React, Tailwind CSS, Express backend APIs, and Vercel deployment.",
    },
    {
      period: "12/2026 – 01/2026",
      title: "Built Wonderlust Airbnb Clone",
      description: "Developed complete full-stack web application with user auth, property booking, review system, and Render deployment.",
    },
  ],
  education: [
    {
      degree: "Bachelor of Technology (B.Tech in CSE)",
      institution: "Arya College of Engineering & IT, RTU",
      period: "2023 – 2027",
      location: "Jaipur, Rajasthan",
      score: "CGPA: 8.10",
    },
    {
      degree: "Senior Secondary (12th - RBSE)",
      institution: "Abhinav Bal Bharti Sr. Sec. School",
      period: "2021 – 2022",
      location: "Churu, Rajasthan",
      score: "69%",
    },
    {
      degree: "Secondary (10th - RBSE)",
      institution: "Abhinav Bal Bharti Sr. Sec. School",
      period: "2019 – 2020",
      location: "Churu, Rajasthan",
      score: "68%",
    },
  ],
  certificates: [
    { title: "Full Stack Web Development", issuer: "GRRAS Solutions Pvt. Ltd." },
    { title: "MongoDB Basic for Students", issuer: "MongoDB" },
    { title: "SQL Basic", issuer: "HackerRank" },
    { title: "Creating Responsive Web Pages using Bootstrap 4", issuer: "Infosys" },
    { title: "Full Stack Developer Internship", issuer: "ElevanceSkills" },
    { title: "Salesforce Programming Architect", issuer: "TechForce" },
  ],
  achievements: [
    { title: "3rd Position – Scintillation", description: "Secured 3rd position in a competitive college-level technical event." },
    { title: "Certificate of Participation — HackAryaVerse", description: "Participated in a technical event focused on innovation and problem-solving." },
    { title: "Certificate of Participation — Eureka", description: "Participated in a college-level technical and innovation competition." },
  ],
  cta: {
    heading: "Let’s build something amazing together",
    body: "Available for Full Stack Developer roles, React frontend projects, and technical collaborations.",
    primaryText: "Get in Touch",
    primaryHref: "#contact",
    secondaryText: "View Projects",
    secondaryHref: "#work",
  },
  secondaryCta: {
    heading: "Interested in my code & projects?",
    body: "Check out my GitHub repositories and live deployments for Quick-AI SaaS and Wonderlust.",
    primaryText: "Explore GitHub",
    primaryHref: "https://github.com/kartik-saini2005",
    secondaryText: "Connect on LinkedIn",
    secondaryHref: "https://linkedin.com/in/kartiksaini2005",
  },
  faqs: [
    { question: "What full stack technologies do you specialize in?", answer: "React.js, JavaScript (ES6+), Node.js, Express.js, MongoDB, TailwindCSS, C++, and SQL." },
    { question: "Are you open for internships and full-time software engineering roles?", answer: "Yes! I am actively looking for Full Stack, Frontend, and Backend developer roles and internships." },
    { question: "Where can I view your live projects?", answer: "You can view Quick-AI SaaS at quik-ai-dusky.vercel.app and Wonderlust at wanderlust-airbnb-clone-sasr.onrender.com, or directly on my GitHub!" },
  ],
};

function App() {
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${apiBase}/api/content`);
        const data = await res.json();
        if (res.ok && data && !data.message) {
          setContent((prev) => ({
            ...DEFAULT_CONTENT,
            ...data,
            hero: { ...DEFAULT_CONTENT.hero, ...(data.hero || {}) },
            contactInfo: { ...DEFAULT_CONTENT.contactInfo, ...(data.contactInfo || {}) },
            about: { ...DEFAULT_CONTENT.about, ...(data.about || {}) },
            skills: data.skills && data.skills.length > 0 ? data.skills : DEFAULT_CONTENT.skills,
            features: data.features && data.features.length > 0 ? data.features : DEFAULT_CONTENT.features,
            highlights: data.highlights && data.highlights.length > 0 ? data.highlights : DEFAULT_CONTENT.highlights,
            timeline: data.timeline && data.timeline.length > 0 ? data.timeline : DEFAULT_CONTENT.timeline,
            education: data.education && data.education.length > 0 ? data.education : DEFAULT_CONTENT.education,
            certificates: data.certificates && data.certificates.length > 0 ? data.certificates : DEFAULT_CONTENT.certificates,
            achievements: data.achievements && data.achievements.length > 0 ? data.achievements : DEFAULT_CONTENT.achievements,
          }));
        }
      } catch (err) {
        console.warn("Backend API not reachable, using default content:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const hero = content.hero;
  const contactInfo = content.contactInfo;
  const skills = content.skills;
  const education = content.education;
  const certificates = content.certificates;
  const achievements = content.achievements;

  const navLinks = useMemo(
    () => [
      { href: "#about", label: "About" },
      { href: "#skills", label: "Skills" },
      { href: "#work", label: "Projects" },
      { href: "#timeline", label: "Experience" },
      { href: "#education", label: "Education" },
      { href: "#certificates", label: "Certificates" },
      { href: "#contact", label: "Contact" },
    ],
    []
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="glass px-6 py-4 rounded-xl">Loading portfolio...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 bg-hero-gradient text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-20 backdrop-blur-xl bg-slate-950/80 border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 md:px-12 lg:px-20 py-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center font-bold text-white shadow-lg shadow-accent/20">
              KS
            </div>
            <div>
              <p className="text-white font-semibold leading-none">{hero.title || "Kartik Saini"}</p>
              <p className="text-xs text-accent mt-0.5 font-medium">Full Stack Developer</p>
            </div>
          </div>
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {contactInfo.github && (
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
                title="GitHub Profile"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
            )}
            {contactInfo.linkedin && (
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
                title="LinkedIn Profile"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.262-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            )}
            {hero.primaryCta?.href && (
              <a className="btn-primary text-xs hidden sm:inline-flex" href={hero.primaryCta.href}>
                {hero.primaryCta.text}
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="section-padding pt-14 sm:pt-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 space-y-6">
            {hero.eyebrow && <Pill>{hero.eyebrow}</Pill>}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              {hero.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {hero.primaryCta?.href && (
                <a className="btn-primary" href={hero.primaryCta.href}>
                  {hero.primaryCta.text}
                </a>
              )}
              {hero.secondaryCta?.href && (
                <a className="btn-secondary" href={hero.secondaryCta.href}>
                  {hero.secondaryCta.text}
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-5 glass rounded-3xl p-8 shadow-soft border border-white/10 space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-accent/30">
                KS
              </div>
              <div>
                <p className="text-white font-bold text-lg">Kartik Saini</p>
                <p className="text-accent text-sm font-medium">B.Tech CSE (2023-2027)</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="glass rounded-2xl p-4 text-center border border-white/10">
                <p className="text-3xl font-extrabold text-accent">8.10</p>
                <p className="text-xs text-slate-300 mt-1 font-medium">CGPA (RTU)</p>
              </div>
              <div className="glass rounded-2xl p-4 text-center border border-white/10">
                <p className="text-3xl font-extrabold text-white">2+</p>
                <p className="text-xs text-slate-300 mt-1 font-medium">Live Web Apps</p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/10 text-xs text-slate-300">
              <div className="flex items-center justify-between">
                <span>Email:</span>
                <a href={`mailto:${contactInfo.email}`} className="text-accent hover:underline">
                  {contactInfo.email}
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span>Phone:</span>
                <a href={`tel:${contactInfo.phone}`} className="text-slate-200 hover:text-white">
                  {contactInfo.phone}
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span>Internship:</span>
                <span className="text-white font-medium">Elevance Skills</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" eyebrow="About Me" heading={content?.about?.heading}>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <p className="muted leading-8 text-base sm:text-lg">{content?.about?.body}</p>
          <div className="space-y-3.5">
            {content?.about?.bullets?.map((bullet, idx) => (
              <div key={idx} className="flex items-start gap-3 glass p-4 rounded-xl border border-white/5">
                <span className="text-accent mt-0.5 text-lg">✦</span>
                <p className="text-white/90 text-sm leading-6">{bullet}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Technical Skills */}
      <Section id="skills" eyebrow="Technical Stack" heading="Core Skills & Technologies">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skillGroup, idx) => (
            <SkillCard key={idx} category={skillGroup.category} items={skillGroup.items} index={idx} />
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="work" eyebrow="Featured Projects" heading="Live Platforms & Projects">
        <div className="grid md:grid-cols-2 gap-8">
          {content?.highlights?.map((item, idx) => (
            <ProjectCard key={idx} item={item} index={idx} />
          ))}
        </div>
      </Section>

      {/* Capabilities */}
      <Section id="features" eyebrow="Capabilities" heading="What I bring to the team">
        <div className="grid md:grid-cols-3 gap-6">
          {content?.features?.map((item, idx) => (
            <div key={idx} className="card space-y-3">
              <span className="tag">{item.highlight}</span>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="muted text-sm leading-6">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Experience Timeline */}
      <Section id="timeline" eyebrow="Experience" heading="Work & Project Journey">
        <div className="grid md:grid-cols-3 gap-6">
          {content?.timeline?.map((item, idx) => (
            <TimelineItem key={idx} item={item} index={idx} />
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section id="education" eyebrow="Academic Background" heading="Education">
        <div className="grid md:grid-cols-3 gap-6">
          {education.map((item, idx) => (
            <EducationCard key={idx} item={item} index={idx} />
          ))}
        </div>
      </Section>

      {/* Certificates & Achievements */}
      <Section id="certificates" eyebrow="Qualifications" heading="Certificates & Achievements">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="glass rounded-3xl p-8 border border-white/10 space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-accent">📜</span> Certificates
            </h3>
            <div className="space-y-3">
              {certificates.map((cert, idx) => (
                <div key={idx} className="flex justify-between items-center p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-sm font-semibold text-white">{cert.title}</span>
                  <span className="text-xs text-accent font-medium">{cert.issuer}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-3xl p-8 border border-white/10 space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-accent">🏆</span> Achievements & Events
            </h3>
            <div className="space-y-3">
              {achievements.map((ach, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <p className="text-sm font-bold text-white">{ach.title}</p>
                  <p className="muted text-xs leading-5">{ach.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Primary CTA */}
      {content?.cta && (
        <Section id="cta" center>
          <CTA data={content.cta} center />
        </Section>
      )}

      {/* Contact Section */}
      <Section id="contact" eyebrow="Contact Me" heading="Let’s Connect">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="glass rounded-3xl p-8 border border-white/10 space-y-4">
              <h3 className="text-xl font-bold text-white">Contact Info</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs text-slate-400">Email</p>
                  <a href={`mailto:${contactInfo.email}`} className="text-accent font-medium hover:underline">
                    {contactInfo.email}
                  </a>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Phone</p>
                  <a href={`tel:${contactInfo.phone}`} className="text-white font-medium hover:text-accent">
                    {contactInfo.phone}
                  </a>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Profiles</p>
                  <div className="flex gap-3 mt-1.5">
                    {contactInfo.linkedin && (
                      <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-xs btn-secondary py-1.5 px-3">
                        LinkedIn ↗
                      </a>
                    )}
                    {contactInfo.github && (
                      <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="text-xs btn-secondary py-1.5 px-3">
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 border border-white/10">
              <p className="text-white font-bold mb-3">Frequently Asked Questions</p>
              <div className="space-y-4">
                {content?.faqs?.map((faq, idx) => (
                  <div key={idx} className="space-y-1">
                    <p className="text-sm text-accent font-semibold">{faq.question}</p>
                    <p className="muted text-xs leading-5">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <ContactForm apiBase={apiBase} />
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="section-padding pt-6 pb-12 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">Kartik Saini</span>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a href="#top" className="hover:text-white transition-colors">
              Back to top ↑
            </a>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span>Built with React + Tailwind CSS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
