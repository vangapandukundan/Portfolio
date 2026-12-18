import { useEffect, useState } from 'react';
import Footer from '../components/Footer';

const allProjects = [
  { id:'proj-featured', cat:'ml', color:'rgba(236,72,153,0.3)', accent:'#ec4899', icon:'robot', badge:'AI Agent', type:'AI Agent & Analytics', year:2026, title:'DevPulse', desc:'An AI-driven developer advocacy agent and analytics dashboard. Tracks developer metrics, detects unrecorded "Invisible Work", assesses burnout risk, and features calendar-blocking focus autopiloting.', pills:['React.js','FastAPI','Python','Google Calendar API','AI Agents','TailwindCSS'], gh:'https://github.com/vangapandukundan/DevPulse', demo:'https://dev-pulse-sigma-taupe.vercel.app/', featured:true },
  { id:'proj7', cat:'ml', color:'rgba(16,185,129,0.25)', accent:'#10b981', icon:'leaf', badge:'Live', type:'Machine Learning', year:2025, title:'Green Quantum Data Center', desc:'An advanced Machine Learning platform that optimizes data center energy consumption and emissions.', pills:['Python','Pandas','Scikit-learn'], gh:'https://github.com/vangapandukundan/green_dc_project', demo:'https://green-dc-predictor.streamlit.app/' },
  { id:'proj6', cat:'ml', color:'rgba(251,191,36,0.25)', accent:'#fbbf24', icon:'heart', badge:'Live', type:'Machine Learning', year:2025, title:'Emotional Feedback Tracker', desc:'Tracks and analyzes emotional feedback using AI, providing insights into user sentiment.', pills:['Python','TensorFlow','Flask'], gh:'https://github.com/vangapandukundan/EmotionalFeedbackTracker', demo:'https://lumina-emotion-tracker.vercel.app/' },
  { id:'proj5', cat:'web', color:'rgba(52,211,153,0.25)', accent:'#34d399', icon:'lock', badge:'Live', type:'Web Tool', year:2025, title:'Campus Auth', desc:'Modern campus authentication system mapping biometric and face recognition features.', pills:['React','Node.js','WebAuthn'], gh:'https://github.com/vangapandukundan/campus-auth', demo:'https://campus-auth.vercel.app/login' },
  { id:'proj2', cat:'ml', color:'rgba(52,211,153,0.25)', accent:'#34d399', icon:'code-branch', badge:'Live', type:'Developer Tools', year:2025, title:'AI Code Reviewer', desc:'Automated code quality analysis tool integrating Flake8 static analysis with AI-powered insights.', pills:['Python','Streamlit','Flake8'], gh:'https://github.com/vangapandukundan/ai-code-reviewer', demo:'https://jgmqxoaptndlsravfmjpxg.streamlit.app/' },
  { id:'proj1', cat:'ml', color:'rgba(99,102,241,0.25)', accent:'#818cf8', icon:'shield-alt', badge:'Live', type:'ML / AI', year:2024, title:'Threat Detection AI', desc:'A classification pipeline detecting cybersecurity threats from network logs. Combines feature engineering, model evaluation, and Streamlit dashboard.', pills:['Python','Scikit-learn','Pandas','Streamlit'], gh:'https://github.com/vangapandukundan/Threat-Detection-AI', demo:'https://threat-detection-ai-sfmyghe6azj9pr29x8yaon.streamlit.app/' },
  { id:'proj4', cat:'web', color:'rgba(244,114,182,0.25)', accent:'#f472b6', icon:'image', badge:'Live', type:'Web Tool', year:2024, title:'Browser Image Resizer', desc:'Client-side image resizing using HTML5 Canvas API — no server processing needed.', pills:['HTML5 Canvas','JavaScript'], gh:'https://github.com/vangapandukundan/Image_Resizer/blob/main/index.html', demo:'https://vangapandukundan.github.io/Image_Resizer/' },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    document.title = 'Projects — Vangapandu Kundan';
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [filter]);

  const featured = allProjects.find(p => p.featured);
  const grid = allProjects.filter(p => !p.featured && (filter === 'all' || p.cat === filter));

  return (
    <>
      {/* Page Hero */}
      <div style={{ padding: '140px 40px 60px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(124,111,247,0.12) 0%, transparent 65%)', pointerEvents:'none' }}></div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-badge" style={{ justifyContent:'center', marginBottom:16 }}><span className="dot"></span> The Work</div>
          <h1 className="section-h">Projects <span style={{ color:'var(--accent)', fontStyle:'italic' }}>Built</span></h1>
          <p className="section-sub">ML systems and data apps — built from research to deployed reality.</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 100 }}>
        {/* Filter */}
        <div className="filter-bar">
          {[['all','All'],['ml','ML / AI'],['web','Web Tools']].map(([f, l]) => (
            <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{l}</button>
          ))}
        </div>

        {/* Featured */}
        {(filter === 'all' || filter === 'ml') && featured && (
          <div className="project-featured reveal" data-cat="ml">
            <div className="proj-img">
              <div className="proj-gradient" style={{ background: `linear-gradient(135deg,${featured.color},rgba(99,102,241,0.2))` }}></div>
              <span className="proj-badge">{featured.badge}</span>
              <i className={`fas fa-${featured.icon} proj-icon-big`} style={{ color: featured.accent }}></i>
            </div>
            <div className="proj-body">
              <div className="proj-meta"><span className="proj-type">{featured.type}</span><span className="proj-year">{featured.year}</span></div>
              <h3 className="proj-title">{featured.title}</h3>
              <p className="proj-desc">{featured.desc}</p>
              <div className="proj-pills">{featured.pills.map(p => <span className="proj-pill" key={p}>{p}</span>)}</div>
              <div style={{ display:'flex', gap:24, flexWrap:'wrap' }}>
                <a href={featured.gh} target="_blank" rel="noopener" className="proj-link"><i className="fab fa-github"></i> View on GitHub <i className="fas fa-arrow-up-right-from-square" style={{ fontSize:'0.7rem' }}></i></a>
                <a href={featured.demo} target="_blank" rel="noopener" className="proj-link"><i className="fas fa-external-link"></i> Live Demo <i className="fas fa-arrow-up-right-from-square" style={{ fontSize:'0.7rem' }}></i></a>
              </div>
            </div>
          </div>
        )}

        {/* Grid */}
        <div className="projects-grid">
          {grid.map((p, di) => (
            <div className={`proj-card reveal reveal-d${(di % 3) + 1}`} data-cat={p.cat} id={p.id} key={p.id}>
              <div className="proj-img">
                <div className="proj-gradient" style={{ background: `linear-gradient(135deg,${p.color},rgba(167,139,250,0.2))` }}></div>
                <span className="proj-badge" style={{ color: p.accent }}>{p.badge}</span>
                <i className={`fas fa-${p.icon} proj-icon-big`} style={{ color: p.accent, fontSize:'3.5rem', opacity:0.4 }}></i>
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

      <Footer />
    </>
  );
}
