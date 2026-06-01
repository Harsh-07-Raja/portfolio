import { useState, useEffect } from "react";

const portfolio = {
  name: "Harsh Raja",
  tagline: "React Developer & Video Editor",
  available: true,
  location: "Haryana, India",
  email: "rajaharsh485@gmail.com",
  whatsapp: "+91 9654989929",
  bio: "1st-year CS student building real products. I write clean React code and edit videos that actually get watched.",
  skills: ["React", "JavaScript", "HTML & CSS", "Python", "Video Editing", "Cinematography"],
  projects: [
    {
      title: "TripMate — Travel Manager",
      desc: "Full-stack travel app built for Smart India Hackathon 2025. Expense tracking, group planning, safety alerts, photo logs.",
      tech: ["React", "Tailwind", "Vite", "LocalStorage"],
      link: "https://github.com/Harsh-07-Raja/tripmate-web.git",
    },
    {
      title: "Gym Exercise Explorer",
      desc: "Dynamic exercise discovery app with real-time filtering and search across 3,000+ workouts using the ExerciseDB API.",
      tech: ["JavaScript", "Fetch API", "CSS"],
      link: "https://github.com/RajaJi007/GYM_EXERCISE_EXPLORER",
    },
    {
      title: "Freelance Portfolio",
      desc: "Personal portfolio site. Dark, minimal, React-based. Built and deployed in one day.",
      tech: ["React", "Vite", "Vercel"],
      link: "https://portfolio-blush-theta-86.vercel.app",
    },
  ],
  services: [
    {
      icon: "💻",
      title: "React & Web Development",
      price: "Custom Quote",
      desc: "Building clean, high-performance, and responsive single-page web applications using modern React, Vite, and CSS."
    },
    {
      icon: "🎬",
      title: "Video Editing & Post-Production",
      price: "Custom Quote",
      desc: "Professional video editing for reels, shorts, and long-form social media content with engaging pacing and audio design."
    },
    {
      icon: "🎥",
      title: "Motion Graphics & VFX",
      price: "Custom Quote",
      desc: "Sleek animations, kinetic typography, and visual effects to make your video content stand out and drive high engagement."
    }
  ]
};

function NavDot({ active }) {
  return (
    <span style={{
      display: "inline-block", width: 6, height: 6, borderRadius: "50%",
      background: active ? "#fff" : "rgba(255,255,255,0.3)",
      transition: "background 0.3s"
    }} />
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#0A0A0A", color: "#F5F4F0", minHeight: "100vh" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=Fraunces:ital,wght@0,300;0,700;1,300&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "1rem 2rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(10,10,10,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        transition: "background 0.4s",
        borderBottom: scrolled ? "0.5px solid rgba(255,255,255,0.08)" : "none"
      }}>
        <span style={{ fontFamily: "'Fraunces', serif", fontSize: 20, fontWeight: 700, letterSpacing: "-0.5px" }}>
          {portfolio.name.split(" ")[0]}<span style={{ color: "#B8FF4E" }}>.</span>
        </span>
        <div style={{ display: "flex", gap: "2rem" }}>
          {["work", "services", "contact"].map(s => (
            <button key={s} onClick={() => scrollTo(s)} style={{
              background: "none", border: "none", color: activeSection === s ? "#B8FF4E" : "rgba(255,255,255,0.6)",
              fontSize: 14, cursor: "pointer", textTransform: "capitalize", letterSpacing: "0.5px",
              transition: "color 0.2s"
            }}>{s}</button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        justifyContent: "center", padding: "6rem 2rem 4rem",
        maxWidth: 900, margin: "0 auto",
        position: "relative"
      }}>
        {portfolio.available && (
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(184,255,78,0.1)", border: "0.5px solid rgba(184,255,78,0.3)",
            borderRadius: 20, padding: "6px 14px", marginBottom: "2rem",
            width: "fit-content"
          }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#B8FF4E", display: "inline-block", animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: 13, color: "#B8FF4E", fontWeight: 500 }}>Available for freelance work</span>
          </div>
        )}

        <h1 style={{
          fontFamily: "'Fraunces', serif",
          fontSize: "clamp(3rem, 8vw, 6rem)",
          fontWeight: 300, lineHeight: 1.05,
          letterSpacing: "-2px",
          marginBottom: "1.5rem"
        }}>
          {portfolio.name}<br />
          <em style={{ color: "rgba(255,255,255,0.35)", fontStyle: "italic" }}>{portfolio.tagline}</em>
        </h1>

        <p style={{
          fontSize: 18, color: "rgba(255,255,255,0.55)", lineHeight: 1.7,
          maxWidth: 480, marginBottom: "2.5rem", fontWeight: 300
        }}>
          {portfolio.bio}
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button onClick={() => scrollTo("work")} style={{
            background: "#B8FF4E", color: "#0A0A0A",
            border: "none", borderRadius: 8,
            padding: "12px 24px", fontSize: 15, fontWeight: 500,
            cursor: "pointer", transition: "opacity 0.2s"
          }}>See my work →</button>
          <button onClick={() => scrollTo("contact")} style={{
            background: "transparent", color: "#F5F4F0",
            border: "0.5px solid rgba(255,255,255,0.2)", borderRadius: 8,
            padding: "12px 24px", fontSize: 15,
            cursor: "pointer"
          }}>Get in touch</button>
        </div>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "3rem" }}>
          {portfolio.skills.map(s => (
            <span key={s} style={{
              fontSize: 13, padding: "5px 12px",
              border: "0.5px solid rgba(255,255,255,0.15)",
              borderRadius: 20, color: "rgba(255,255,255,0.5)"
            }}>{s}</span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="work" style={{ padding: "6rem 2rem", maxWidth: 900, margin: "0 auto" }}>
        <p style={{ fontSize: 12, letterSpacing: "3px", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: "0.75rem" }}>Selected work</p>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 300, marginBottom: "3rem", letterSpacing: "-1px" }}>
          Projects that<br /><em style={{ color: "#B8FF4E", fontStyle: "italic" }}>shipped.</em>
        </h2>

        <div style={{ display: "grid", gap: "1px", background: "rgba(255,255,255,0.08)", borderRadius: 16, overflow: "hidden" }}>
          {portfolio.projects.map((p, i) => (
            <ProjectCard key={i} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "6rem 2rem", maxWidth: 900, margin: "0 auto" }}>
        <p style={{ fontSize: 12, letterSpacing: "3px", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: "0.75rem" }}>What I offer</p>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 300, marginBottom: "3rem", letterSpacing: "-1px" }}>Services</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {portfolio.services.map((s, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.04)",
              border: "0.5px solid rgba(255,255,255,0.1)",
              borderRadius: 16, padding: "1.75rem",
              transition: "border-color 0.2s"
            }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
              <div style={{ fontWeight: 500, fontSize: 16, marginBottom: 4 }}>{s.title}</div>
              <div style={{ color: "#B8FF4E", fontWeight: 500, fontSize: 15, marginBottom: 10 }}>{s.price}</div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "6rem 2rem 8rem", maxWidth: 900, margin: "0 auto" }}>
        <div style={{
          background: "rgba(184,255,78,0.06)",
          border: "0.5px solid rgba(184,255,78,0.2)",
          borderRadius: 24, padding: "4rem 3rem", textAlign: "center"
        }}>
          <p style={{ fontSize: 12, letterSpacing: "3px", color: "rgba(184,255,78,0.6)", textTransform: "uppercase", marginBottom: "1rem" }}>Let's work together</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 300, marginBottom: "1.5rem", letterSpacing: "-1px" }}>
            Got a project?<br /><em style={{ fontStyle: "italic" }}>Let's talk.</em>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 16, marginBottom: "2.5rem" }}>
            I'm available for freelance projects — websites, reels, and everything in between.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href={`mailto:${portfolio.email}`} style={{
              background: "#B8FF4E", color: "#0A0A0A",
              borderRadius: 8, padding: "12px 24px",
              fontSize: 15, fontWeight: 500,
              textDecoration: "none", display: "inline-block"
            }}>Email me</a>
            <a href={`https://wa.me/${portfolio.whatsapp.replace(/\D/g, "")}`} style={{
              background: "transparent", color: "#F5F4F0",
              border: "0.5px solid rgba(255,255,255,0.2)",
              borderRadius: 8, padding: "12px 24px",
              fontSize: 15, textDecoration: "none", display: "inline-block"
            }}>WhatsApp</a>
          </div>
          <p style={{ marginTop: "2rem", fontSize: 14, color: "rgba(255,255,255,0.25)" }}>
            {portfolio.location} · {portfolio.email}
          </p>
        </div>
      </section>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        button:hover { opacity: 0.85; }
      `}</style>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={() => {
        if (project.link && project.link !== "#") {
          window.open(project.link, "_blank", "noopener,noreferrer");
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(184,255,78,0.04)" : "#0A0A0A",
        padding: "2rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: "2rem", flexWrap: "wrap",
        transition: "background 0.2s", cursor: "pointer"
      }}
    >
      <div style={{ flex: 1, minWidth: 200 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", fontFamily: "monospace" }}>0{index + 1}</span>
          <h3 style={{ fontSize: 18, fontWeight: 500 }}>{project.title}</h3>
        </div>
        <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.6 }}>{project.desc}</p>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {project.tech.map(t => (
          <span key={t} style={{
            fontSize: 12, padding: "4px 10px",
            background: "rgba(255,255,255,0.06)",
            borderRadius: 20, color: "rgba(255,255,255,0.5)"
          }}>{t}</span>
        ))}
      </div>
      <span style={{ color: hovered ? "#B8FF4E" : "rgba(255,255,255,0.2)", fontSize: 20, transition: "color 0.2s" }}>→</span>
    </div>
  );
}
