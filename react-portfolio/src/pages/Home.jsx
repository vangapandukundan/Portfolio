import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

// Scroll reveal hook
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const tools = ['Python','Scikit-learn','Pandas','NumPy','TensorFlow','PyTorch','Matplotlib','Seaborn','SQL','Streamlit','Flask','Git','Jupyter','Plotly','NoSQL','HTML','Tailwind CSS','JavaScript'];
const companies = ['Google','IBM','DeepMind','Meta AI','Kaggle','Coursera','OpenAI','Hugging Face','Anthropic','Microsoft','Deloitte','VBLP Technologies'];

const projects = [
  { id:'proj7', cat:'ml', color:'rgba(16,185,129,0.25)', accent:'#10b981', icon:'leaf', badge:'Live', type:'Machine Learning', year:2025, title:'Green Quantum Data Center', desc:'An advanced Machine Learning platform that optimizes data center energy consumption and emissions.', pills:['Python','Pandas','Scikit-learn'], gh:'https://github.com/vangapandukundan/green_dc_project', demo:'https://green-dc-predictor.streamlit.app/' },
  { id:'proj6', cat:'ml', color:'rgba(251,191,36,0.25)', accent:'#fbbf24', icon:'heart', badge:'Live', type:'Machine Learning', year:2025, title:'Emotional Feedback Tracker', desc:'Tracks and analyzes emotional feedback using AI, providing insights into user sentiment.', pills:['Python','TensorFlow','Flask'], gh:'https://github.com/vangapandukundan/EmotionalFeedbackTracker', demo:'https://lumina-emotion-tracker.vercel.app/' },
  { id:'proj5', cat:'web', color:'rgba(52,211,153,0.25)', accent:'#34d399', icon:'lock', badge:'Live', type:'Web Tool', year:2025, title:'Campus Auth', desc:'Modern campus authentication system mapping biometric and face recognition features.', pills:['React','Node.js','WebAuthn'], gh:'https://github.com/vangapandukundan/campus-auth', demo:'https://campus-auth.vercel.app/login' },
  { id:'proj2', cat:'ml', color:'rgba(52,211,153,0.25)', accent:'#34d399', icon:'code-branch', badge:'Live', type:'Developer Tools', year:2025, title:'AI Code Reviewer', desc:'Automated code quality analysis tool integrating Flake8 static analysis with AI-powered insights.', pills:['Python','Streamlit','Flake8'], gh:'https://github.com/vangapandukundan/ai-code-reviewer', demo:'https://jgmqxoaptndlsravfmjpxg.streamlit.app/' },
  { id:'proj1', cat:'ml', color:'rgba(99,102,241,0.25)', accent:'#818cf8', icon:'shield-alt', badge:'Live', type:'ML / AI', year:2024, title:'Threat Detection AI', desc:'A classification pipeline detecting cybersecurity threats from network logs. Combines feature engineering, model evaluation, and Streamlit dashboard.', pills:['Python','Scikit-learn','Pandas','Streamlit'], gh:'https://github.com/vangapandukundan/Threat-Detection-AI', demo:'https://threat-detection-ai-sfmyghe6azj9pr29x8yaon.streamlit.app/' },
  { id:'proj4', cat:'web', color:'rgba(244,114,182,0.25)', accent:'#f472b6', icon:'image', badge:'Live', type:'Web Tool', year:2024, title:'Browser Image Resizer', desc:'Client-side image resizing using HTML5 Canvas API — no server processing needed.', pills:['HTML5 Canvas','JavaScript'], gh:'https://github.com/vangapandukundan/Image_Resizer/blob/main/index.html', demo:'https://vangapandukundan.github.io/Image_Resizer/' },
];

const certs = [
  { title:'Harnessing Artificial Intelligence to Weather Forecasting', org:'Gitam · Workshop', year:2025, url:'https://drive.google.com/file/d/1Kjc8iJ3PhNnvKCoBE99qNkr5UQDOizk-/view' },
  { title:'Data Analytics Certificate', org:'Google · Coursera', year:2025, url:'https://drive.google.com/file/d/14QE3PVWPu8PL6GlwsMmwWtS_7yHHeRk-/view' },
  { title:'Python Course Certificate', org:'Naresh i Technologies', year:2025, url:'https://drive.google.com/file/d/1eZ3j85PAicDU8UP25I_w2NIdBDDTiY0W/view' },
  { title:'UI/UX Design Certificate', org:'Google · Coursera', year:2025, url:'https://drive.google.com/file/d/1qdOD5XtbqDVZhEKaXCDKO2ws9F8GXkeL/view' },
  { title:'Data Science Internship', org:'Intrainz', year:2025, url:'/certificates/Internship Certificate.pdf' },
  { title:'Data Analytics Job Simulation', org:'Deloitte · Forage', year:2025, url:'/certificates/Deloitte job simulation.pdf' },
  { title:'Python Developer Internship', org:'Elevate Labs', year:2025, url:'/certificates/Elevate labs Internship Certificate.pdf' },
  { title:'Engineer AI Agent with Development Kit', org:'Google Cloud', year:2026, url:'https://www.credly.com/badges/6739cc4a-7136-4fb3-8d9a-9626e827798c/public_url' },
];

const pipelineStages = [
  { id:'ingestion', num:'01', icon:'database', title:'Data Prep & Analysis', desc:'Cleaning, profiling, and query engineering', tools:['Python','Pandas','NumPy','SQL'] },
  { id:'modeling',  num:'02', icon:'brain',    title:'Machine Learning & AI', desc:'Supervised classification, features, and deep nets', tools:['Scikit-learn','TensorFlow','PyTorch'] },
  { id:'deployment',num:'03', icon:'server',   title:'APIs & Backends', desc:'Building REST systems & automation engines', tools:['Flask','FastAPI','Streamlit'] },
  { id:'interface', num:'04', icon:'desktop',  title:'Dashboards & UIs', desc:'Designing live analytics & frontend tools', tools:['React','HTML/CSS','Plotly'] },
];

export default function Home() {
  useReveal();
  const [activeFilter, setActiveFilter] = useState('all');
  const [activePipeline, setActivePipeline] = useState('ingestion');
  const [heroRole, setHeroRole] = useState('Data Scientist');
  const rolesRef = useRef(['Data Scientist','ML Developer','Python Engineer','AI Builder']);

  useEffect(() => {
    document.title = 'Vangapandu Kundan — Data Scientist & ML Developer';
    let i = 0;
    const roles = rolesRef.current;
    const iv = setInterval(() => { i = (i + 1) % roles.length; setHeroRole(roles[i]); }, 3000);
    return () => clearInterval(iv);
  }, []);

  const filtered = activeFilter === 'all' ? projects : projects.filter(p => p.cat === activeFilter);
  const stage = pipelineStages.find(s => s.id === activePipeline) || pipelineStages[0];

  return (
    <>
      {/* HERO */}
      <section id="home">
        <div className="hero-inner">
          <div className="hero-text">
            <div className="avail-badge"><span className="dot"></span>Available for new opportunities</div>
            <p className="hero-greeting">Hi there, I'm</p>
            <h1 className="hero-name">Vangapandu Kundan</h1>
            <p className="hero-role" id="hero-role">{heroRole}</p>
            <div className="hero-meta"><i className="fas fa-location-dot"></i> Hyderabad, India</div>
            <p className="hero-bio">I'm a data science student passionate about turning complex datasets into <strong>real, practical impact</strong>. Using Python and machine learning, I design and deploy everything from <strong>predictive analytics dashboards to intelligent AI agents</strong> that automate everyday workflows.</p>
            <div style={{ marginTop: 24, marginBottom: 24, opacity: 0.9 }}>
              <svg width="140" height="40" viewBox="0 0 150 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 25 C 15 5, 25 5, 30 25 C 35 15, 45 35, 50 25 C 60 15, 75 15, 80 25 C 95 10, 110 10, 115 25 C 125 15, 135 15, 140 25" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 300, strokeDashoffset: 300, animation: 'draw-sig 2.5s ease-out 0.5s forwards' }} />
              </svg>
              <style>{`@keyframes draw-sig { to { stroke-dashoffset: 0; } }`}</style>
            </div>
            <div className="hero-cta">
              <Link to="/projects" className="btn-primary" id="hero-work-btn"><i className="fas fa-bolt"></i> View My Work</Link>
              <Link to="/contact" className="btn-ghost" id="hero-contact-btn">Get in Touch <i className="fas fa-arrow-right" style={{ fontSize: '0.75rem' }}></i></Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-wrap">
              <img src="/img/kundan_2.jpeg" alt="Vangapandu Kundan" onError={e => { e.target.style.display='none'; e.target.parentElement.innerHTML += '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:6rem">👨‍💻</div>'; }} />
              <div className="photo-overlay"></div>
            </div>
            <div className="hero-stats">
              {[['7+','Projects'],['3','Internships'],['8+','Certifications'],['4th','Year B.Tech']].map(([n,l]) => (
                <div className="stat-chip" key={l}><div className="stat-num">{n}</div><div className="stat-lbl">{l}</div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section id="tools">
        <p className="marquee-label">Tools &amp; Technologies I worked with</p>
        <div className="marquee-row">
          <div className="marquee-track" id="t1">
            {[...tools, ...tools].map((t, i) => <span className="marquee-item" key={i}>{t}</span>)}
          </div>
        </div>
        <div className="marquee-row" style={{ marginTop: 28 }}>
          <p className="marquee-label" style={{ marginBottom: 14 }}>Inspired by teams at</p>
          <div className="marquee-track reverse company-row">
            {[...companies, ...companies].map((c, i) => <span className="marquee-item" key={i}>{c}</span>)}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work">
        <div className="container">
          <div className="projects-header reveal">
            <div>
              <div className="section-badge"><span className="dot"></span> The Work</div>
              <h2 className="section-h">Projects Built</h2>
              <p className="section-sub">ML systems and data apps — built from research to deployed reality.</p>
            </div>
            <div className="filter-tabs" id="filterTabs">
              {[['all','All'],['ml','ML / AI'],['web','Web Tools']].map(([f,l]) => (
                <button key={f} className={`ftab ${activeFilter===f?'active':''}`} onClick={() => setActiveFilter(f)}>{l}</button>
              ))}
            </div>
          </div>

          {/* Featured */}
          <div className="project-featured reveal" data-cat="ml" id="proj-featured" style={{ display: activeFilter !== 'all' && activeFilter !== 'ml' ? 'none' : undefined }}>
            <div className="proj-img">
              <div className="proj-gradient" style={{ background: 'linear-gradient(135deg,rgba(236,72,153,0.3),rgba(99,102,241,0.2))' }}></div>
              <span className="proj-badge">AI Agent</span>
              <i className="fas fa-robot proj-icon-big" style={{ color: '#ec4899' }}></i>
            </div>
            <div className="proj-body">
              <div className="proj-meta"><span className="proj-type">AI Agent &amp; Analytics</span><span className="proj-year">2026</span></div>
              <h3 className="proj-title">DevPulse</h3>
              <p className="proj-desc">An AI-driven developer advocacy agent and analytics dashboard. It tracks developer metrics, detects unrecorded "Invisible Work" (peer reviews, discussions, mentoring), assesses burnout risk, and features calendar-blocking focus autopiloting via Google Calendar MCP.</p>
              <div className="proj-pills">{['React.js','FastAPI','Python','Google Calendar API','AI Agents','TailwindCSS'].map(p => <span className="proj-pill" key={p}>{p}</span>)}</div>
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                <a href="https://github.com/vangapandukundan/DevPulse" target="_blank" rel="noopener" className="proj-link"><i className="fab fa-github"></i> View on GitHub <i className="fas fa-arrow-up-right-from-square" style={{ fontSize:'0.7rem' }}></i></a>
                <a href="https://dev-pulse-sigma-taupe.vercel.app/" target="_blank" rel="noopener" className="proj-link"><i className="fas fa-external-link"></i> Live Demo <i className="fas fa-arrow-up-right-from-square" style={{ fontSize:'0.7rem' }}></i></a>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="projects-grid" id="projGrid">
            {filtered.map((p, di) => (
              <div className={`proj-card reveal reveal-d${(di%3)+1}`} data-cat={p.cat} id={p.id} key={p.id}>
                <div className="proj-img">
                  <div className="proj-gradient" style={{ background: `linear-gradient(135deg,${p.color},rgba(167,139,250,0.2))` }}></div>
                  <span className="proj-badge" style={{ background:`${p.color.replace('0.25','0.12')}`, borderColor:`${p.color.replace('0.25','0.25')}`, color:p.accent }}>{p.badge}</span>
                  <i className={`fas fa-${p.icon} proj-icon-big`} style={{ color:p.accent, fontSize:'3.5rem', opacity:0.4 }}></i>
                </div>
                <div className="proj-body">
                  <div className="proj-meta"><span className="proj-type">{p.type}</span><span className="proj-year">{p.year}</span></div>
                  <h3 className="proj-title">{p.title}</h3>
                  <p className="proj-desc">{p.desc}</p>
                  <div className="proj-pills">{p.pills.map(pl => <span className="proj-pill" key={pl}>{pl}</span>)}</div>
                  <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
                    <a href={p.gh} target="_blank" rel="noopener" className="proj-link"><i className="fab fa-github"></i> GitHub</a>
                    <a href={p.demo} target="_blank" rel="noopener" className="proj-link"><i className="fas fa-external-link"></i> Live Demo</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" style={{ padding:'100px 0' }}>
        <div className="container">
          <div className="reveal">
            <div className="section-badge"><span className="dot"></span> Kundan Achievements</div>
            <h2 className="section-h">Certifications</h2>
            <p className="section-sub">Professional credentials and job simulations.</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:24, marginTop:48 }}>
            {certs.map((c, i) => (
              <a key={i} href={c.url} target="_blank" rel="noopener" className="proj-card reveal" style={{ textDecoration:'none', color:'inherit', display:'block' }}>
                <div className="proj-body" style={{ padding:'32px 24px' }}>
                  <div className="proj-meta"><span className="proj-type">{c.org}</span><span className="proj-year">{c.year}</span></div>
                  <h3 className="proj-title" style={{ fontSize:'1.3rem' }}>{c.title}</h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="container">
          <div className="reveal" style={{ maxWidth:580 }}>
            <div className="section-badge"><span className="dot"></span> Core Capabilities</div>
            <h2 className="section-h">Skills &amp; Tools</h2>
            <p className="section-sub">Built through workshops, coursework, projects, and real internship experience.</p>
          </div>
          <div className="skills-container pipeline-layout">
            <div className="pipeline-flow reveal">
              <div className="pipeline-track-line"><div className="pipeline-glowing-dot"></div></div>
              {pipelineStages.map(s => (
                <div key={s.id} className={`pipeline-stage ${activePipeline===s.id?'active':''}`} onClick={() => setActivePipeline(s.id)} style={{ cursor:'pointer' }}>
                  <div className="stage-num">{s.num}</div>
                  <div className="stage-icon"><i className={`fas fa-${s.icon}`}></i></div>
                  <div className="stage-details">
                    <span className="stage-title">{s.title}</span>
                    <span className="stage-desc">{s.desc}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="pipeline-display-pane reveal reveal-d1" id="pipelineSkillsPane">
              <h3 style={{ fontSize:'1.2rem', color:'var(--white)', marginBottom:16 }}>{stage.title}</h3>
              <p style={{ color:'var(--text-2)', marginBottom:24 }}>{stage.desc}</p>
              <div style={{ display:'flex', flexWrap:'wrap', gap:10 }}>
                {stage.tools.map(t => <span className="proj-pill" key={t} style={{ padding:'8px 18px', fontSize:'0.95rem' }}>{t}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="container">
          <div className="reveal"><div className="section-badge"><span className="dot"></span> About Me</div><h2 className="section-h">The person behind the code</h2></div>
          <div className="about-grid">
            <div className="about-photo reveal"><img src="/img/kundan.jpg" alt="Vangapandu Kundan" /></div>
            <div className="about-content reveal reveal-d2">
              <p className="about-text">I'm <strong>Vangapandu Kundan</strong>, a 4th-year B.Tech student in <strong>Computer Data Science</strong> at GITAM Deemed University, Hyderabad. I'm deeply passionate about the intersection of data, intelligence, and engineering.</p>
              <p className="about-text">I've completed internships at <strong>Intrainz</strong> (Data Science), <strong>Elevate Labs</strong> (Python Developer), <strong>Vblp Tech Solutions</strong> (Web Development) and hold certifications from <strong>IBM, Coursera, and Deloitte</strong>.</p>
              <p className="about-text">Outside the terminal, I'm into <strong>Badminton</strong>, <strong>Indoor games</strong>, <strong>Trekking</strong> and <strong>Online games</strong>. I speak <strong>English</strong> and <strong>Telugu</strong>.</p>
              <div className="about-facts">
                {[['graduation-cap','University','GITAM, Hyderabad'],['code','Degree','B.Tech CDS (2023–27)'],['map-marker-alt','Location','KPHB, Hyderabad'],['envelope','Email','vangapandukundan@gmail.com']].map(([icon,lbl,val]) => (
                  <div className="fact-item reveal" key={lbl}>
                    <div className="fact-icon"><i className={`fas fa-${icon}`}></i></div>
                    <div className="fact-label">{lbl}</div>
                    <div className="fact-value" style={lbl==='Email'?{fontSize:'0.78rem'}:{}}>{val}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop:32, display:'flex', gap:14, flexWrap:'wrap' }}>
                <a href="/files/Vangapandu_Kundan_Resume.pdf" download className="btn-primary"><i className="fas fa-download"></i> Download CV</a>
                <a href="https://github.com/vangapandukundan" target="_blank" rel="noopener" className="btn-ghost"><i className="fab fa-github"></i> GitHub Profile</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="container">
          <div className="reveal" style={{ textAlign:'center', maxWidth:560, margin:'0 auto', marginBottom:60 }}>
            <div className="section-badge" style={{ justifyContent:'center' }}><span className="dot"></span> Let's Connect</div>
            <h2 className="section-h">Get In Touch</h2>
            <p className="section-sub" style={{ margin:'14px auto 0' }}>Open to internships, freelance data projects, and collaboration. Let's build something great.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-info-card reveal">
              <h3 className="contact-info-title">Let's work together</h3>
              <p className="contact-info-text">If you have any project ideas in mind, want to discuss ML, or just want to say hello — my inbox is always open. I typically respond within 24 hours.</p>
              <div className="cinfo-items">
                {[['envelope','Email','vangapandukundan@gmail.com','mailto:vangapandukundan@gmail.com'],['phone','Phone','+91 9492250166','tel:+919492250166'],['map-marker-alt','Location','KPHB, Hyderabad, India',null],['circle','Status','Open to opportunities',null]].map(([icon,lbl,val,href]) => (
                  <div className="cinfo-item" key={lbl}>
                    <div className="cinfo-icon" style={lbl==='Status'?{background:'rgba(34,197,94,0.1)',color:'var(--green)'}:{}}><i className={`fas fa-${icon}`}></i></div>
                    <div>
                      <div className="cinfo-lbl">{lbl}</div>
                      <div className="cinfo-val" style={lbl==='Status'?{color:'var(--green)'}:{}}>{href?<a href={href}>{val}</a>:val}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="social-row">
                <a href="https://github.com/vangapandukundan" target="_blank" rel="noopener" className="social-btn"><i className="fab fa-github"></i> GitHub</a>
                <a href="https://www.linkedin.com/in/kundan-student" target="_blank" rel="noopener" className="social-btn"><i className="fab fa-linkedin"></i> LinkedIn</a>
              </div>
            </div>
            <div className="reveal reveal-d2">
              <div className="contact-form-wrap">
                <h3 className="form-title">Send a Message</h3>
                <form action="https://formspree.io/f/xblbelbd" method="POST" className="contact-form" id="contact-form">
                  <div className="form-row">
                    <div className="form-group"><label className="form-label" htmlFor="name">Your Name</label><input type="text" id="name" name="name" required className="form-control" placeholder="Kundan Vangapandu" /></div>
                    <div className="form-group"><label className="form-label" htmlFor="email">Email Address</label><input type="email" id="email" name="email" required className="form-control" placeholder="vangapandukundan@gmail.com" /></div>
                  </div>
                  <div className="form-group"><label className="form-label" htmlFor="subject">Subject</label><input type="text" id="subject" name="subject" className="form-control" placeholder="Internship / Collaboration / Project" /></div>
                  <div className="form-group"><label className="form-label" htmlFor="message">Message</label><textarea id="message" name="message" rows="5" required className="form-control" placeholder="Tell me about your project or idea..."></textarea></div>
                  <button type="submit" className="submit-btn"><i className="fas fa-paper-plane"></i> Send Message</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
