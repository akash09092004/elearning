import React from "react";
import "./about.css";
import { Link } from "react-router-dom";

const stats = [
  { value: "50k+",  label: "Students Enrolled" },
  { value: "200+",  label: "Expert Courses" },
  { value: "120+",  label: "Top Instructors" },
  { value: "4.9★",  label: "Average Rating" },
];

const missionCards = [
  { icon: "🎯", title: "Clear Goals",      desc: "Every course is designed with focused, achievable outcomes.",     highlight: false },
  { icon: "🌍", title: "Global Access",    desc: "Learn from anywhere in the world, on any device.",                 highlight: true  },
  { icon: "🔬", title: "Practical Skills", desc: "Real projects & hands-on labs, not just theory.",                  highlight: false },
  { icon: "🚀", title: "Career Growth",    desc: "Courses aligned with industry demands to fast-track your career.", highlight: false },
];

const team = [
  {
    avatar: "👨‍💻", cls: "av-1",
    name: "Arjun Sharma",
    role: "Founder & CEO",
    bio: "15+ years in EdTech. Former engineer at Google. Passionate about making quality education accessible to everyone.",
  },
  {
    avatar: "👩‍🏫", cls: "av-2",
    name: "Priya Kapoor",
    role: "Head of Curriculum",
    bio: "Ex-professor with a PhD in Computer Science. Curates every course to ensure depth, clarity, and real-world relevance.",
  },
  {
    avatar: "👨‍🎨", cls: "av-3",
    name: "Rahul Mehta",
    role: "Lead Instructor",
    bio: "Full-stack developer & designer. Has taught 20,000+ students across web dev, UI/UX, and product design.",
  },
];

const About = () => {
  return (
    <div className="about">

      {/* ── HERO ── */}
      <section className="about-hero">
        <div className="about-hero-content">
          <div className="hero-badge">✦ Our Story</div>
          <h1>
            We're on a Mission to
            <span> Transform Learning</span>
          </h1>
          <p>
            Founded in 2020, we set out to break the barriers of traditional education — making
            world-class, industry-relevant courses accessible to every learner, everywhere,
            at every stage of their career.
          </p>
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="about-stats">
        {stats.map((s) => (
          <div className="stat-item" key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      {/* ── MISSION ── */}
      <section className="about-mission">
        <div className="section-inner">
          <div className="mission-grid">
            <div className="mission-text">
              <span className="section-tag">Our Mission</span>
              <h2>Empowering Every Learner to Reach Their Potential</h2>
              <p>
                We believe great education should not be limited by geography, background, or
                budget. Our platform combines expert-led instruction with hands-on projects
                to create a learning experience that actually works.
              </p>
              <p>
                Whether you're a student, a working professional, or someone switching
                careers — we have a path built just for you.
              </p>
              <ul className="mission-points">
                <li>Industry-aligned curriculum updated every quarter</li>
                <li>Mentorship support from experienced professionals</li>
                <li>Verified certificates recognized by top companies</li>
                <li>Flexible learning — go at your own pace, anytime</li>
              </ul>
            </div>

            <div className="mission-cards">
              {missionCards.map((c) => (
                <div key={c.title} className={`m-card ${c.highlight ? "highlight" : ""}`}>
                  <div className="m-icon">{c.icon}</div>
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="about-team">
        <div className="section-header">
          <span className="section-tag">The People Behind It</span>
          <h2>Meet Our Core Team</h2>
        </div>
        <div className="team-grid">
          {team.map((t) => (
            <div key={t.name} className="team-card">
              <div className={`team-avatar ${t.cls}`}>{t.avatar}</div>
              <h3>{t.name}</h3>
              <div className="team-role">{t.role}</div>
              <p>{t.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta">
        <div className="cta-inner">
          <h2>Ready to Start Learning?</h2>
          <p>
            Join 50,000+ learners already building the skills that matter.
            Your next opportunity starts with one course.
          </p>
          <Link to="/courses" className="btn-primary">
            Explore Courses
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;