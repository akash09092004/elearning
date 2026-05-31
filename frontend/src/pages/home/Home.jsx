import React from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";
import Testimonials from "../../components/testimonials/Testimonials";
import { UserData } from "../../context/UserContext";

const courses = [
  { icon: "💻", label: "ci-blue",  title: "Full-Stack Web Dev",    students: "12.4k", progress: 72 },
  { icon: "🎨", label: "ci-gold",  title: "UI/UX Design",          students: "8.1k",  progress: 45 },
  { icon: "📊", label: "ci-green", title: "Data Science & ML",     students: "9.7k",  progress: 60 },
];

const features = [
  {
    cls: "fi-1", icon: "🎓",
    title: "Expert Instructors",
    desc: "Learn from industry professionals with real-world experience across top companies.",
  },
  {
    cls: "fi-2", icon: "⚡",
    title: "Learn at Your Pace",
    desc: "Access courses anytime, anywhere. Lifetime access means no pressure or deadlines.",
  },
  {
    cls: "fi-3", icon: "🏆",
    title: "Earn Certificates",
    desc: "Get recognized with verified certificates you can share on LinkedIn and your resume.",
  },
  {
    cls: "fi-4", icon: "🤝",
    title: "Live Community",
    desc: "Join thousands of learners, ask questions, and grow together in our active forums.",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const { isAuth } = UserData();

  const handleGetStarted = () => {
    navigate(isAuth ? "/courses" : "/login");
  };

  return (
    <div>
      {/* ── HERO ── */}
      <div className="home">
        <div className="home-inner">

          {/* Left Content */}
          <div className="home-content">
            <div className="hero-badge">
              <span></span> Now with AI-powered learning paths
            </div>

            <h1>
              Unlock Your
              <span className="accent">Future Skills</span>
              Today.
            </h1>

            <p>
              Join 50,000+ learners mastering in-demand skills with expert-led
              courses, hands-on projects, and a supportive community — all in one place.
            </p>

            <div className="hero-actions">
              <button onClick={handleGetStarted} className="btn-primary">
                Get Started Free
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>

              <button className="btn-secondary" onClick={() => navigate("/courses")}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
                Browse Courses
              </button>
            </div>
          </div>

          {/* Right Card */}
          <div className="home-visual">
            <div className="hero-card">
              <div className="card-course-preview">
                {courses.map((c) => (
                  <div key={c.title} className="course-item">
                    <div className={`course-icon ${c.label}`}>{c.icon}</div>
                    <div className="course-info">
                      <h4>{c.title}</h4>
                      <div className="course-meta">
                        <span>👥 {c.students} students</span>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${c.progress}%` }} />
                        </div>
                        <span>{c.progress}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card-stats">
                <div className="stat-pill">
                  <strong>50k+</strong>
                  <span>Students</span>
                </div>
                <div className="stat-pill">
                  <strong>200+</strong>
                  <span>Courses</span>
                </div>
                <div className="stat-pill">
                  <strong>4.9★</strong>
                  <span>Rating</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── FEATURES ── */}
      <section className="features-section">
        <div className="section-inner">
          <span className="section-tag">Why choose us</span>
          <h2 className="section-title">Everything you need to grow your career</h2>

          <div className="features-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div className={`feature-icon ${f.cls}`}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
    </div>
  );
};

export default Home;