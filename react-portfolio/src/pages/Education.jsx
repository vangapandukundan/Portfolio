import { useEffect } from 'react';
import Footer from '../components/Footer';

export default function Education() {
  useEffect(() => {
    document.title = 'Education — Vangapandu Kundan';
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const cards = [
    {
      icon: 'university',
      frontTitle: 'B.Tech Data Science',
      frontSub: 'GITAM Deemed to be University',
      years: '2023 - 2027',
      backTitle: 'Bachelor of Technology',
      backDesc: 'Specializing in Data Science — Machine Learning, Big Data, and AI systems.',
      grade: 'CGPA: 7.82',
    },
    {
      icon: 'school',
      frontTitle: 'Senior Secondary (XII)',
      frontSub: 'Sri Chaithanya Bhaskar Bhavan',
      years: '2021 - 2023',
      backTitle: 'MPC Stream',
      backDesc: 'Intermediate Board of Education, Vijayawada.',
      grade: 'Percentage: 67%',
    },
    {
      icon: 'graduation-cap',
      frontTitle: 'High School (X)',
      frontSub: 'Nalanda Vidhya Nikethan',
      years: '2016 - 2021',
      backTitle: 'CBSE',
      backDesc: 'Foundational studies with a strong background in Science and Mathematics.',
      grade: 'Covid Batch',
    },
  ];

  return (
    <>
      <style>{`
        .edu-section-wrap {
          padding: 140px 40px 30px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .edu-section-wrap::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 0%, rgba(124,111,247,0.12) 0%, transparent 65%);
          pointer-events: none;
        }
        .edu-container {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 40px;
          padding: 40px 40px 80px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .edu-card {
          background-color: transparent;
          width: 340px;
          height: 400px;
          perspective: 1200px;
        }
        .edu-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.8s cubic-bezier(0.175,0.885,0.32,1.275);
          transform-style: preserve-3d;
          box-shadow: 0 15px 35px rgba(0,0,0,0.3);
          border-radius: 20px;
        }
        .edu-card:hover .edu-card-inner { transform: rotateY(180deg); }
        .edu-card-front, .edu-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 30px;
          box-sizing: border-box;
          border: 1px solid var(--border);
        }
        .edu-card-front { background: var(--bg-card); color: var(--text-main); }
        .edu-card-front i { font-size: 60px; color: var(--accent); margin-bottom: 20px; filter: drop-shadow(0 0 15px var(--accent-glow)); }
        .edu-card-front h3 { font-size: 22px; margin-bottom: 10px; }
        .edu-card-front p { color: var(--text-muted); font-size: 0.9rem; }
        .edu-card-front .year { font-size: 14px; color: var(--text-muted); background: rgba(255,255,255,0.05); padding: 5px 15px; border-radius: 20px; margin-top: 15px; }
        .edu-card-back { background: linear-gradient(135deg, var(--bg-card), var(--bg)); color: var(--text-main); transform: rotateY(180deg); border-color: var(--accent); box-shadow: inset 0 0 30px rgba(0,0,0,0.5); }
        .edu-card-back h4 { font-size: 20px; color: var(--accent); margin-bottom: 15px; }
        .edu-card-back p { font-size: 15px; line-height: 1.6; color: var(--text-muted); }
        .edu-card-back .gpa { margin-top: 20px; font-weight: 700; font-size: 18px; background: var(--accent); color: #080C14; padding: 8px 20px; border-radius: 30px; }
      `}</style>

      <div className="edu-section-wrap">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-badge" style={{ justifyContent: 'center', marginBottom: 16 }}>
            <span className="dot"></span> My Journey
          </div>
          <h1 className="section-h">Academic <span style={{ color: 'var(--accent)' }}>Background</span></h1>
          <p className="section-sub" style={{ margin: '14px auto 0', textAlign: 'center' }}>
            Hover over the cards to reveal more details about my education.
          </p>
        </div>
      </div>

      <section className="edu-container">
        {cards.map((c, i) => (
          <div className="edu-card reveal" key={i}>
            <div className="edu-card-inner">
              <div className="edu-card-front">
                <i className={`fas fa-${c.icon}`}></i>
                <h3>{c.frontTitle}</h3>
                <p>{c.frontSub}</p>
                <div className="year">{c.years}</div>
              </div>
              <div className="edu-card-back">
                <h4>{c.backTitle}</h4>
                <p>{c.backDesc}</p>
                <div className="gpa">{c.grade}</div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </>
  );
}
