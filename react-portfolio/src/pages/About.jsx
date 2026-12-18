import { useEffect } from 'react';
import Footer from '../components/Footer';

export default function About() {
  useEffect(() => {
    document.title = 'About — Vangapandu Kundan · Data Scientist & ML Developer';
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const facts = [
    ['graduation-cap', 'University', 'GITAM, Hyderabad'],
    ['code', 'Degree', 'B.Tech CDS · 2023–2027'],
    ['map-marker-alt', 'Location', 'KPHB, Hyderabad, India'],
    ['envelope', 'Email', 'vangapandukundan@gmail.com'],
    ['phone', 'Phone', '+91 9492250166'],
    ['language', 'Languages', 'English · Telugu'],
  ];

  const skills = [
    { name: 'Python', badge: 'Primary', pct: 92 },
    { name: 'Machine Learning', badge: 'Primary', pct: 85 },
    { name: 'Data Analysis', badge: 'Primary', pct: 88 },
    { name: 'Deep Learning', badge: 'Secondary', pct: 74 },
    { name: 'SQL / Databases', badge: 'Secondary', pct: 79 },
  ];

  const competencies = [
    { color: 'var(--accent)', title: 'ML Engineering', tags: 'Supervised Learning · Feature Engineering · Model Evaluation · Deployment' },
    { color: 'var(--green)', title: 'Data Analysis', tags: 'EDA · Statistics · Data Wrangling · A/B Testing' },
    { color: '#fbbf24', title: 'Deep Learning', tags: 'Neural Networks · NLP · TensorFlow · PyTorch' },
    { color: '#f472b6', title: 'Development', tags: 'Flask · Streamlit · REST APIs · Git · Docker' },
  ];

  const eduItems = [
    { icon: 'university', iconBg: 'var(--accent-dim)', iconColor: 'var(--accent)', title: 'B.Tech — Computer Data Science', sub: 'GITAM Deemed University · Hyderabad Campus', period: '2023 – 2027 · Currently Enrolled', periodStyle: { color: 'var(--accent)', background: 'var(--accent-dim)', border: '1px solid var(--accent-glow)' } },
    { icon: 'school', iconBg: 'rgba(34,197,94,0.1)', iconColor: 'var(--green)', title: 'Intermediate — MPC', sub: 'Sri Chaitanya Bhaskar Bhavan · Vijayawada', period: '2021 – 2023', periodStyle: {} },
    { icon: 'book-open', iconBg: 'rgba(251,191,36,0.1)', iconColor: '#fbbf24', title: 'High School — CBSE', sub: 'Nalanda Vidya Nikethan School · Vijayawada', period: '2016 – 2021', periodStyle: {} },
  ];

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="page-content" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-badge" style={{ justifyContent: 'center', marginBottom: 16 }}>
            <span className="dot"></span> About Me
          </div>
          <h1 className="section-h">The person <span style={{ color: 'var(--accent)' }}>behind the code</span></h1>
          <p className="section-sub" style={{ margin: '14px auto 0', textAlign: 'center' }}>
            Data Science student, ML builder, and curious mind based in Hyderabad.
          </p>
        </div>
      </div>

      {/* About Content */}
      <section id="about" style={{ padding: '0 0 100px' }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-photo reveal">
              <img src="/img/kundan.jpg" alt="Vangapandu Kundan" />
            </div>
            <div className="about-content reveal reveal-d2">
              <div className="section-badge" style={{ marginBottom: 16 }}><span className="dot"></span> Introduction</div>
              <h2 className="section-h" style={{ fontSize: '2rem' }}>Hi, I'm <span style={{ color: 'var(--accent)' }}>Kundan</span> 👋</h2>
              <p className="about-text" style={{ marginTop: 16 }}>
                I'm a 4th-year B.Tech student in <strong>Computer Data Science</strong> at GITAM Deemed University, Hyderabad. My passion lies at the intersection of data, intelligence, and real-world engineering.
              </p>
              <p className="about-text">
                I've interned at <strong>Intraniz</strong> (Data Science) and <strong>Elevate Labs</strong> (Python Developer), and hold certifications from <strong>IBM, Coursera, and Deloitte Forage</strong>.
              </p>
              <p className="about-text">
                Outside the code, I'm into photography, video editing, and exploring new technologies. I'm fluent in <strong>English</strong> and <strong>Telugu</strong>.
              </p>

              <div className="about-facts">
                {facts.map(([icon, lbl, val]) => (
                  <div className="fact-item reveal" key={lbl}>
                    <div className="fact-icon"><i className={`fas fa-${icon}`}></i></div>
                    <div className="fact-label">{lbl}</div>
                    <div className="fact-value" style={lbl === 'Email' ? { fontSize: '0.78rem' } : {}}>{val}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 32, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <a href="/files/Vangapandu_Kundan_Resume.pdf" download className="btn-primary" id="about-cv-btn">
                  <i className="fas fa-download"></i> Download CV
                </a>
                <a href="https://github.com/vangapandukundan" target="_blank" rel="noopener" className="btn-ghost" id="about-gh-btn">
                  <i className="fab fa-github"></i> GitHub
                </a>
                <a href="https://www.linkedin.com/in/kundan-student" target="_blank" rel="noopener" className="btn-ghost" id="about-li-btn">
                  <i className="fab fa-linkedin"></i> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" style={{ padding: '80px 0', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: 52 }}>
            <div className="section-badge" style={{ justifyContent: 'center' }}><span className="dot"></span> Expertise</div>
            <h2 className="section-h">Skills &amp; Tech Stack</h2>
          </div>
          <div className="skills-grid">
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--white)', marginBottom: 24 }}>Tool Proficiency</h3>
              <div className="skill-bars" id="skillBars">
                {skills.map((s, i) => (
                  <div className={`skill-bar-item reveal ${i > 0 ? `reveal-d${i}` : ''}`} key={s.name}>
                    <div className="skill-bar-header">
                      <div className="skill-bar-name">{s.name} <span className="skill-badge">{s.badge}</span></div>
                      <div className="skill-pct">{s.pct}%</div>
                    </div>
                    <div className="skill-bar-track">
                      <div className="skill-bar-fill" data-w={s.pct} style={{ width: `${s.pct}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--white)', marginBottom: 24 }}>Competencies</h3>
              <div className="competency-grid">
                {competencies.map((c, i) => (
                  <div className={`comp-card reveal ${i > 0 ? `reveal-d${i}` : ''}`} key={c.title}>
                    <div className="comp-card-header">
                      <div className="comp-dot" style={{ background: c.color }}></div>
                      <div className="comp-title">{c.title}</div>
                    </div>
                    <div className="comp-tags"><div className="comp-tag">{c.tags}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section style={{ padding: '80px 0', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: 52 }}>
            <div className="section-badge" style={{ justifyContent: 'center' }}><span className="dot"></span> Education</div>
            <h2 className="section-h">Academic <span style={{ color: 'var(--accent)' }}>Background</span></h2>
          </div>
          <div style={{ maxWidth: 680, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {eduItems.map((e, i) => (
              <div key={i} className={`comp-card reveal ${i > 0 ? `reveal-d${i}` : ''}`} style={{ flexDirection: 'row', alignItems: 'start', gap: 20, display: 'flex' }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: e.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: e.iconColor, fontSize: '1.1rem', flexShrink: 0 }}>
                  <i className={`fas fa-${e.icon}`}></i>
                </div>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--white)', marginBottom: 4 }}>{e.title}</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-2)', marginBottom: 8 }}>{e.sub}</div>
                  <span style={{ fontSize: '0.75rem', padding: '3px 10px', borderRadius: 100, border: '1px solid var(--border)', ...e.periodStyle }}>{e.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
