import { useEffect, useState } from 'react';
import Footer from '../components/Footer';

export default function Contact() {
  const [sending, setSending] = useState(false);

  useEffect(() => {
    document.title = 'Contact — Vangapandu Kundan';
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const message = document.getElementById('message')?.value.trim();
    if (!name || !email || !message) { e.preventDefault(); return; }
    setSending(true);
  };

  const infoItems = [
    { icon:'envelope', label:'Email', value:'vangapandukundan@gmail.com', href:'mailto:vangapandukundan@gmail.com' },
    { icon:'phone', label:'Phone', value:'+91 9492250166', href:'tel:+919492250166' },
    { icon:'map-marker-alt', label:'Location', value:'KPHB, Hyderabad, India', href:null },
    { icon:'clock', label:'Response Time', value:'Usually within 24 hours', href:null },
  ];

  return (
    <>
      {/* Hero */}
      <div style={{ padding:'140px 40px 60px', textAlign:'center', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 50% 0%,rgba(124,111,247,0.12) 0%,transparent 65%)', pointerEvents:'none' }}></div>
        <div style={{ position:'relative', zIndex:1 }}>
          <div className="section-badge" style={{ justifyContent:'center', marginBottom:16 }}><span className="dot"></span> Let's Connect</div>
          <h1 className="section-h">Get In <span style={{ color:'var(--accent)', fontStyle:'italic' }}>Touch</span></h1>
          <p className="section-sub" style={{ margin:'14px auto 0' }}>Open to internships, data projects, hackathons, and job collaborations. Let's build something great together.</p>
        </div>
      </div>

      {/* Contact Content */}
      <div style={{ maxWidth:1100, margin:'0 auto', padding:'0 40px 100px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:40, alignItems:'start' }}>
        {/* Info */}
        <div className="reveal">
          <div className="info-card" style={{ background:'var(--bg-card)', borderRadius:20, padding:40, border:'1px solid var(--border)' }}>
            <div className="status-badge" style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:24, color:'var(--green)', background:'rgba(34,197,94,0.1)', padding:'6px 14px', borderRadius:100, fontSize:'0.85rem' }}>
              <span className="dot"></span> Open to Opportunities
            </div>
            <h2 style={{ fontSize:'2rem', color:'var(--white)', marginBottom:16, lineHeight:1.2 }}>Let's work<br />together</h2>
            <p style={{ color:'var(--text-2)', lineHeight:1.7, marginBottom:32 }}>Whether you have a project in mind, want to discuss ML, or just say hello — my inbox is always open. I typically respond within 24 hours.</p>

            <div style={{ display:'flex', flexDirection:'column', gap:20, marginBottom:32 }}>
              {infoItems.map(item => (
                <div key={item.label} style={{ display:'flex', alignItems:'center', gap:16 }}>
                  <div className="cinfo-icon"><i className={`fas fa-${item.icon}`}></i></div>
                  <div>
                    <div className="cinfo-lbl">{item.label}</div>
                    <div className="cinfo-val">{item.href ? <a href={item.href}>{item.value}</a> : item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
              <a href="https://github.com/vangapandukundan" target="_blank" rel="noopener" className="social-pill" id="contact-github-btn"><i className="fab fa-github"></i> GitHub</a>
              <a href="https://www.linkedin.com/in/kundan-student" target="_blank" rel="noopener" className="social-pill" id="contact-linkedin-btn"><i className="fab fa-linkedin"></i> LinkedIn</a>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="reveal reveal-d2">
          <div style={{ background:'var(--bg-card)', borderRadius:20, padding:40, border:'1px solid var(--border)' }}>
            <h3 style={{ fontSize:'1.4rem', color:'var(--white)', marginBottom:28 }}>Send a Message</h3>
            <form action="https://formspree.io/f/xblbelbd" method="POST" className="cform" id="contact-form" onSubmit={handleSubmit}>
              <div className="cform-row">
                <div className="cform-group">
                  <label className="cform-label" htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" required className="cform-input" placeholder="Kundan Vangapandu" />
                </div>
                <div className="cform-group">
                  <label className="cform-label" htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required className="cform-input" placeholder="vangapandukundan@gmail.com" />
                </div>
              </div>
              <div className="cform-group">
                <label className="cform-label" htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" className="cform-input" placeholder="Internship · Collaboration · Project" />
              </div>
              <div className="cform-group">
                <label className="cform-label" htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="6" required className="cform-input" placeholder="Tell me about your project or idea..."></textarea>
              </div>
              <button type="submit" className="cform-submit" id="contact-submit-btn" disabled={sending}>
                {sending
                  ? <><i className="fas fa-spinner fa-spin"></i> Sending...</>
                  : <><i className="fas fa-paper-plane"></i> Send Message</>}
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
