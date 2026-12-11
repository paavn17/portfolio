import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, ChevronDown, CodeXml, FileDown, Github, GraduationCap, IdCard, Lightbulb, Linkedin, LockKeyhole, Mail, MapPin, Mic, PanelsTopLeft, Route, ShieldCheck, Sparkles, TrendingUp, Trophy } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";
import { HeroArtwork } from "@/components/hero-artwork";
import { MobileMenu } from "@/components/mobile-menu";

const email = "pavandamarouthu.dev@gmail.com";
const github = "https://github.com/paavn17";
const linkedin = "https://www.linkedin.com/in/pavan-damarouthu-14208326a/";
const resume = "https://drive.google.com/file/d/1PDBKwN6RgHEOjuPivoForibRMkGOm1U5/view?usp=drivesdk";
const navigation = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
];
const contact = { href: "#contact", label: "Contact" };

const professionalWork = [
  {
    id: "briti-scientific",
    name: "Briti Scientific",
    type: "Sales force automation",
    focus: "Field visits, GPS, and approvals",
    description: "A field operations platform that brings CRM, attendance, expenses, and multi-role approvals into one workflow.",
    details: [
      { area: "Field workflows", outcome: "Built REST APIs and PostgreSQL transactions for field visits, attendance, expenses, and SLA-based escalations." },
      { area: "Maps and media", outcome: "Visualized GPS routes and deviations with Mapbox and secured media uploads with presigned MinIO URLs." },
    ],
    tools: ["Node.js", "React", "PostgreSQL", "Mapbox GL"],
    icon: Route,
    theme: "field",
  },
  {
    id: "mallapuram-insurance",
    name: "Mallapuram Insurance",
    type: "Insurance and payments",
    focus: "Payment retries and reconciliation",
    description: "An insurance platform for managing policies, claims, and service requests across motor, health, and life insurance.",
    details: [
      { area: "Payment reliability", outcome: "Built idempotent PhonePe payment flows with webhook validation, refunds, and automated reconciliation for pending transactions." },
      { area: "Rewards and releases", outcome: "Implemented a double-entry rewards ledger and AWS Lightsail deployments with automated migrations and health checks." },
    ],
    tools: ["TypeScript", "PostgreSQL", "PhonePe", "AWS"],
    icon: ShieldCheck,
    theme: "insurance",
  },
];

const projects = [
  {
    name: "AceBot",
    description: "An AI interview coach that generates questions, runs live voice interviews, and gives personalized feedback.",
    tools: ["Next.js", "Firebase", "Vapi", "Gemini"],
    illustration: (
      <div className="project-image ace-artwork" aria-hidden="true">
        <div className="ace-diagram">
          <div className="ace-wave"><span /><span /><span /><span /><span /></div>
          <span className="ace-mic"><Mic strokeWidth={1.45} /></span>
          <div className="ace-wave"><span /><span /><span /><span /><span /></div>
        </div>
      </div>
    ),
    url: "https://ace-bot-nu.vercel.app/",
    linkLabel: "Live demo",
    code: `${github}/AceBot`,
  },
  {
    name: "Sealed Ideas",
    description: "A platform connecting innovators and investors, with JWT authentication and workflows for each role.",
    tools: ["React", "Node.js", "Express", "MongoDB"],
    illustration: (
      <div className="project-image sealed-artwork" aria-hidden="true">
        <div className="sealed-diagram">
          <span className="sealed-node sealed-idea"><Lightbulb /></span>
          <span className="sealed-node sealed-lock"><LockKeyhole /></span>
          <span className="sealed-node sealed-investment"><TrendingUp /></span>
        </div>
      </div>
    ),
    url: "https://sealed-ideas.web.app/",
    linkLabel: "Live demo",
    code: `${github}/sealed-ideas`,
  },
  {
    name: "SkillSync",
    description: "A personal learning tracker with skill milestones, progress tracking, and search and filters.",
    tools: ["Next.js", "Firebase", "Tailwind CSS"],
    illustration: <div className="project-image project-illustration" aria-hidden="true"><Sparkles size={64} strokeWidth={1.15} /></div>,
    url: "https://skillsync.vercel.app/",
    linkLabel: "Open app",
  },
];

const stack = [
  { area: "Languages", tools: ["TypeScript", "JavaScript", "SQL", "Python", "C++", "C"] },
  { area: "Frontend", tools: ["React", "Next.js", "Vite", "Tailwind CSS", "Material UI", "React Router", "Framer Motion", "HTML5", "CSS3"] },
  { area: "Backend", tools: ["Node.js", "Express.js", "REST APIs", "JWT", "bcrypt", "Firebase", "Node Cron"] },
  { area: "Databases & storage", tools: ["PostgreSQL", "MySQL", "MongoDB", "AWS S3", "MinIO"] },
  { area: "Infrastructure & CI/CD", tools: ["AWS Lightsail", "Docker", "Docker Compose", "Nginx", "GitHub Actions", "Git", "GitHub"] },
  { area: "Integrations & tools", tools: ["PhonePe PG", "Mapbox GL", "Firebase Cloud Messaging", "MSG91", "SendGrid", "Postman"] },
];

function Tags({ tools }: { tools: string[] }) {
  return <ul className="tags" aria-label="Technologies">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>;
}

function ExternalLink(props: ComponentPropsWithoutRef<"a">) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="container header-inner">
          <a className="brand" href="#top">
            <span className="brand-icon"><CodeXml size={20} aria-hidden="true" /></span>
            <span>Pavan Damarouthu</span>
          </a>
          <nav aria-label="Main navigation" className="site-nav">
            {navigation.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
          </nav>
          <a className="button button-small button-outline desktop-contact" href={contact.href}>{contact.label} <ArrowUpRight size={15} aria-hidden="true" /></a>
          <MobileMenu links={[...navigation, contact]} />
        </div>
      </header>

      <main id="main">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow hero-role"><span /> Full-stack software developer</p>
            <h1 id="hero-title">Software built<br /><em>for real work.</em></h1>
            <p className="hero-intro">I’m Pavan Damarouthu. I build software that helps teams coordinate work in the field and keeps payments reliable behind the scenes.</p>
            <div className="hero-actions">
              <a href="#work" className="button button-primary">Explore my work <ArrowDown size={17} aria-hidden="true" /></a>
              <ExternalLink href={resume} className="button button-outline"><FileDown size={18} aria-hidden="true" /> View / download résumé</ExternalLink>
              <ExternalLink href={github} className="button button-outline"><Github size={18} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></ExternalLink>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15} aria-hidden="true" /> Hyderabad, India</span>
              <span><BriefcaseBusiness size={15} aria-hidden="true" /> DiggiGrowth</span>
            </div>
          </div>
          <HeroArtwork />
          <nav className="hero-work" aria-label="Featured work">
            {professionalWork.map(({ id, name, focus, icon: Icon, theme }) => (
              <a className={`hero-work-link ${theme}`} key={id} href={`#${id}`}>
                <span className="hero-work-icon"><Icon size={20} strokeWidth={1.65} aria-hidden="true" /></span>
                <span className="hero-work-copy"><strong>{name}</strong><span>{focus}</span></span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </section>

        <section className="section work-section container" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div><p className="eyebrow">Experience</p><h2 id="work-title">Selected work</h2></div>
            <p>Software Developer · DiggiGrowth<br />Jan 2026 – Present</p>
          </div>
          <div className="work-grid">
            {professionalWork.map(({ id, name, type, description, details, tools, icon: Icon, theme }) => (
              <article className={`work-card ${theme}`} id={id} key={id} aria-labelledby={`${id}-title`}>
                <span className="work-icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
                <p className="eyebrow">{type}</p>
                <h3 id={`${id}-title`}>{name}</h3>
                <p>{description}</p>
                <Tags tools={tools} />
                <details className="work-notes">
                  <summary>Engineering notes <ChevronDown size={17} aria-hidden="true" /></summary>
                  <dl className="work-details">
                    {details.map(({ area, outcome }) => <div key={area}><dt>{area}</dt><dd>{outcome}</dd></div>)}
                  </dl>
                </details>
              </article>
            ))}
          </div>
          <div className="freelance">
            <h3>Freelance work</h3>
            <div className="freelance-grid">
              <article className="freelance-card">
                <IdCard size={22} aria-hidden="true" />
                <div><h4>ID Card System</h4><p>Built admin tools for designing and managing ID cards, with bulk Excel imports and automatic photo matching by filename.</p></div>
              </article>
              <article className="freelance-card">
                <PanelsTopLeft size={22} aria-hidden="true" />
                <div>
                  <h4>Ipsita Das Portfolio</h4>
                  <p>Built a responsive creator site with a blog, product payments, and appointment booking.</p>
                  <div className="freelance-links">
                    <ExternalLink className="text-link" href="https://ipsita-das.vercel.app/" aria-label="Live site for Ipsita Das Portfolio">Live site <ArrowUpRight size={16} aria-hidden="true" /></ExternalLink>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section skills-section container" id="skills" aria-labelledby="skills-title">
          <div className="section-heading"><h2 id="skills-title">Technical skills</h2></div>
          <div className="stack stack-grid">
            {stack.map(({ area, tools }) => <div className="stack-row" key={area}><h3>{area}</h3><Tags tools={tools} /></div>)}
          </div>
        </section>

        <section className="section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">Personal projects</p><h2 id="projects-title">Built on my own time</h2></div>
              <ExternalLink className="text-link" href={github}>More on GitHub <ArrowUpRight size={16} aria-hidden="true" /></ExternalLink>
            </div>
            <div className="projects-grid">
              {projects.map(({ name, description, tools, illustration, url, linkLabel, code }) => (
                <article className="project-card" key={name}>
                  {illustration}
                  <div className="project-body">
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <Tags tools={tools} />
                    <div className="project-links">
                      <ExternalLink className="text-link" href={url} aria-label={`${linkLabel} for ${name}`}>{linkLabel} <ArrowUpRight size={15} aria-hidden="true" /></ExternalLink>
                      {code && <ExternalLink className="text-link" href={code} aria-label={`Source code for ${name}`}><Github size={15} aria-hidden="true" /> Source</ExternalLink>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about container" id="about" aria-labelledby="about-title">
          <div>
            <p className="eyebrow">About</p>
            <h2 id="about-title">From interface<br />to infrastructure.</h2>
            <p>I work across React interfaces, Node.js APIs, PostgreSQL databases, and AWS deployments. I’m especially interested in the parts that have to hold up in production, like payment retries, reconciliation, and reliable releases.</p>
          </div>
          <div className="about-credentials">
            <div className="credential"><GraduationCap size={22} aria-hidden="true" /><div><strong>B.Tech in Computer Science</strong><p>Vignan’s Institute of Information Technology · 2021–2025</p></div></div>
            <div className="credential"><Trophy size={20} aria-hidden="true" /><div><strong>Competitive programming</strong><p>3★ on CodeChef · 300+ LeetCode problems solved</p></div></div>
          </div>
        </section>

        <section className="contact container" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel">
            <div><p className="eyebrow">Contact</p><h2 id="contact-title">Let’s talk.</h2><p>Reach me at <a href={`mailto:${email}`}>{email}</a>.</p></div>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${email}`}><Mail size={18} aria-hidden="true" /> Email me <ArrowUpRight size={16} aria-hidden="true" /></a>
              <ExternalLink className="button button-outline" href={linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></ExternalLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <span>© {new Date().getFullYear()} Pavan Damarouthu</span>
        <a className="text-link" href="#top">Back to top <ArrowRight className="up-arrow" size={16} aria-hidden="true" /></a>
      </footer>
    </>
  );
}
