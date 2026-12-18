import { useEffect } from 'react';
import Footer from '../components/Footer';

const certs = [
  { title:'Harnessing AI to Weather Forecasting', org:'Gitam · Workshop', year:2025, url:'https://drive.google.com/file/d/1Kjc8iJ3PhNnvKCoBE99qNkr5UQDOizk-/view' },
  { title:'Data Analytics Certificate', org:'Google · Coursera', year:2025, url:'https://drive.google.com/file/d/14QE3PVWPu8PL6GlwsMmwWtS_7yHHeRk-/view' },
  { title:'Python Course Certificate', org:'Naresh i Technologies', year:2025, url:'https://drive.google.com/file/d/1eZ3j85PAicDU8UP25I_w2NIdBDDTiY0W/view' },
  { title:'UI/UX Design Certificate', org:'Google · Coursera', year:2025, url:'https://drive.google.com/file/d/1qdOD5XtbqDVZhEKaXCDKO2ws9F8GXkeL/view' },
  { title:'Data Science Internship', org:'Intrainz', year:2025, url:'/certificates/Internship Certificate.pdf' },
  { title:'Data Analytics Job Simulation', org:'Deloitte · Forage', year:2025, url:'/certificates/Deloitte job simulation.pdf' },
  { title:'Python Developer Internship', org:'Elevate Labs', year:2025, url:'/certificates/Elevate labs Internship Certificate.pdf' },
  { title:'Engineer AI Agent with Dev Kit', org:'Google Cloud', year:2026, url:'https://www.credly.com/badges/6739cc4a-7136-4fb3-8d9a-9626e827798c/public_url' },
];

export default function Certificates() {
  useEffect(() => {
    document.title = 'Certificates — Vangapandu Kundan';
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div style={{ padding:'140px 40px 60px', textAlign:'center', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 50% 0%,rgba(201,168,76,0.1) 0%,transparent 65%)', pointerEvents:'none' }}></div>
        <div style={{ position:'relative', zIndex:1 }}>
          <div className="section-badge" style={{ justifyContent:'center', marginBottom:16 }}><span className="dot"></span> Kundan Achievements</div>
          <h1 className="section-h">My <span style={{ color:'var(--accent)' }}>Certifications</span></h1>
          <p className="section-sub" style={{ margin:'14px auto 0' }}>Professional credentials, internship completions, and job simulations.</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom:100 }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:24 }}>
          {certs.map((c, i) => (
            <a key={i} href={c.url} target="_blank" rel="noopener noreferrer" className={`proj-card reveal reveal-d${(i%4)+1}`} style={{ textDecoration:'none', color:'inherit', display:'block' }}>
              <div className="proj-body" style={{ padding:'32px 24px' }}>
                <div className="proj-meta"><span className="proj-type">{c.org}</span><span className="proj-year">{c.year}</span></div>
                <h3 className="proj-title" style={{ fontSize:'1.2rem' }}>{c.title}</h3>
                <p className="proj-desc" style={{ marginBottom:0, marginTop:8 }}><i className="fas fa-external-link" style={{ marginRight:6, opacity:0.6 }}></i>View Certificate</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
