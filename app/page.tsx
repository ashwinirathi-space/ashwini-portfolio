import {
  ArrowUpRight, BookOpen, BriefcaseBusiness, GraduationCap, Mail,
  Microscope, Network, Quote, Sparkles, ExternalLink, FileText
} from "lucide-react";

const focusAreas = [
  "FinTech and digital finance",
  "Digital platforms and financial inclusion",
  "Investor behaviour and investment decisions",
  "Artificial intelligence in financial services",
  "Machine learning and hybrid optimization",
  "Communication and employability development"
];

const milestones = [
  { date: "2022 — Present", role: "Assistant Professor", place: "G H Raisoni University, Amravati" },
  { date: "2018 — 2022", role: "Assistant Professor", place: "Higher education — BCA, BBA and MBA programmes" },
  { date: "2010 — 2018", role: "Assistant Professor", place: "Smt. K. L. College" }
];

const publications = [
  {
    type: "Book",
    title: "The Future of FinTech: Role of Artficial Intelligence",
    detail: "Author",
    note: "Add publisher, publication year, ISBN and purchase/catalogue link."
  },
  {
    type: "Journal research",
    title: "International Scopus-indexed research publications",
    detail: "2+ publications",
    note: "Replace this summary with verified article titles, journal names, DOI links and publication years."
  },
  {
    type: "Intellectual property",
    title: "Patent",
    detail: "One patent",
    note: "Add the official patent title, application/grant number, filing date and public registry link."
  }
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home"><span className="brand-mark">AR</span><span>ASHWINI RATHI</span></a>
        <div className="nav-links">
          <a href="#about">About</a><a href="#research">Research</a><a href="#publications">Publications</a><a href="#teaching">Experience</a><a href="#contact" className="nav-cta">Contact <ArrowUpRight size={14}/></a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> ACADEMIC • RESEARCHER • AUTHOR</div>
            <h1>Prof. Ashwini<br/><em>Vineet Rathi</em></h1>
            <p className="hero-lead">Exploring the intersection of <strong>FinTech, digital finance, AI and investor behaviour</strong> — while building confident communicators and career-ready learners.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#research">Explore my research <ArrowUpRight size={16}/></a>
              <a className="button button-light" href="mailto:ashwinirathi11@gmail.com">Get in touch <Mail size={16}/></a>
            </div>
            <div className="hero-meta"><span>14+ years in higher education</span><span className="meta-sep">/</span><span>Amravati, Maharashtra, India</span></div>
          </div>
          <div className="hero-aside">
            <div className="portrait-placeholder"><span>AR</span><small>ACADEMIC PROFILE</small></div>
            <div className="floating-note"><Sparkles size={15}/><span>Research-led learning<br/>and real-world impact</span></div>
            <div className="hero-index">01 <span>— 05</span></div>
          </div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></div>
      </section>

      <section className="intro section" id="about">
        <div className="section-kicker">01 / ABOUT</div>
        <div className="intro-content">
          <h2>Academic curiosity.<br/><em>Practical impact.</em></h2>
          <div className="intro-text">
            <p className="large-copy">I am an academician, researcher, author and communication trainer with over 14 years of experience in higher education, student development and professional skills training.</p>
            <p>My academic interests centre on FinTech, digital financial platforms, investment behaviour, financial inclusion and the application of AI and machine learning to financial decision-making. Alongside research, I work to connect classroom learning with the communication and employability skills students need beyond university.</p>
            <div className="profile-tags"><span>Ph.D. Research Scholar</span><span>MBA — Finance & Marketing</span><span>B.E. — Electronics & Telecommunications</span><span>IIT Roorkee — Soft Skills</span></div>
          </div>
        </div>
      </section>

      <section className="research section section-dark" id="research">
        <div className="section-kicker light-kicker">02 / RESEARCH PROFILE</div>
        <div className="section-heading-row">
          <h2>Questions that<br/><em>move research forward.</em></h2>
          <p>My research explores how digital transformation and emerging technologies influence financial choices, investor experiences and the wider financial ecosystem.</p>
        </div>
        <div className="research-feature">
          <div className="feature-icon"><Microscope size={22}/></div>
          <div>
            <span className="mini-label">CURRENT RESEARCH DIRECTION</span>
            <h3>Digital finance, investor behaviour<br/>and intelligent decision frameworks</h3>
            <p>Research focus includes digitalization, perceived benefits, platform trust, financial literacy, investment diversity and data-driven approaches to modelling investor behaviour.</p>
            <span className="status-note">Research scholar profile · Thesis details to be added</span>
          </div>
        </div>
        <div className="focus-grid">
          {focusAreas.map((area, i) => <div className="focus-item" key={area}><span>0{i + 1}</span><p>{area}</p><ArrowUpRight size={16}/></div>)}
        </div>
        <div className="research-methods"><span>RESEARCH METHODS & TOOLS</span><p>PLS-SEM · Structural Equation Modelling · SmartPLS · Machine Learning · Hybrid Metaheuristics · Reinforcement Learning</p></div>
      </section>

      <section className="publications section" id="publications">
        <div className="section-kicker">03 / SCHOLARLY WORK</div>
        <div className="section-heading-row">
          <h2>Publications &<br/><em>contributions.</em></h2>
          <p>A growing body of work across FinTech, digital finance and technology-enabled financial decision-making.</p>
        </div>
        <div className="publication-list">
          {publications.map((item, i) => <article className="publication" key={item.type}>
            <div className="publication-number">0{i + 1}</div>
            <div className="publication-main"><span className="mini-label">{item.type}</span><h3>{item.title}</h3><p>{item.note}</p></div>
            <div className="publication-detail">{item.detail}<FileText size={17}/></div>
          </article>)}
        </div>
        <div className="editor-note"><strong>Portfolio update:</strong> Add verified bibliographic details and DOI or publisher links before publishing this section as a formal research record.</div>
      </section>

      <section className="experience section" id="teaching">
        <div className="section-kicker">04 / EXPERIENCE & TEACHING</div>
        <div className="section-heading-row">
          <h2>Learning that<br/><em>creates opportunity.</em></h2>
          <p>Teaching, training and institutional engagement focused on student confidence, communication, professional readiness and lifelong learning.</p>
        </div>
        <div className="experience-layout">
          <div className="timeline">
            {milestones.map((item) => <div className="timeline-item" key={item.date}><span className="timeline-date">{item.date}</span><div><h3>{item.role}</h3><p>{item.place}</p></div></div>)}
          </div>
          <div className="teaching-card">
            <GraduationCap size={24}/>
            <h3>Teaching & development</h3>
            <p>Communication skills, business communication, employability training, interview readiness, soft skills and curriculum development.</p>
            <div className="teaching-card-bottom"><span>STUDENT-CENTRED</span><span>SKILLS-FOCUSED</span></div>
          </div>
        </div>
        <div className="recognition-row"><div><span className="mini-label">RECOGNITION</span><h3>Women of the Year 2024</h3><p>Recognized by RKB Channel</p></div><div><span className="mini-label">TRAINING CONTRIBUTION</span><h3>ICAI felicitation</h3><p>Recognized for a decade of training contributions</p></div><div><span className="mini-label">CERTIFICATION</span><h3>IIT Roorkee</h3><p>Soft Skills — Elite Silver Medal, 2021</p></div></div>
      </section>

      <section className="connect section section-cream" id="contact">
        <div className="section-kicker">05 / CONNECT</div>
        <div className="connect-grid">
          <div><h2>Let's connect<br/><em>and collaborate.</em></h2><p className="connect-copy">Open to academic collaboration, research discussions, speaking and training engagements, and conversations around FinTech, AI and education.</p></div>
          <div className="contact-panel">
            <a href="mailto:ashwinirathi11@gmail.com" className="contact-link"><span><Mail size={18}/> Email</span><strong>ashwinirathi11@gmail.com</strong><ArrowUpRight size={18}/></a>
            <a href="https://www.linkedin.com/in/ashwini-rathi-6994a222/" target="_blank" rel="noreferrer" className="contact-link"><span><Network size={18}/> LinkedIn</span><strong>Connect professionally</strong><ExternalLink size={17}/></a>
            <a href="https://orcid.org/0009-0006-2488-8165" target="_blank" rel="noreferrer" className="contact-link"><span><BookOpen size={18}/> ORCID</span><strong>0009-0006-2488-8165</strong><ExternalLink size={17}/></a>
          </div>
        </div>
        <div className="academic-links"><span>ACADEMIC PROFILES TO ADD</span><p>Google Scholar · Scopus Author ID · ResearchGate · University faculty profile</p></div>
      </section>

      <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">AR</span><span>ASHWINI RATHI</span></a><span>Academic & Research Portfolio · Amravati, India</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}