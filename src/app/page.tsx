import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import { settingsService } from '@/services/settingsService';
import { profileService } from '@/services/profileService';
import { identity, experience, projects, competencies, learning, credentials } from '@/lib/portfolioContent';

export const revalidate = 60;

function SectionHeading({ number, title, description }: {number: string; title: string; description?: string}) {
  return <header className="pf-section-heading"><span className="pf-kicker">{number}</span><h2>{title}</h2>{description && <p>{description}</p>}</header>;
}
function Tags({items}: {items: string[]}) {
  return <ul className="pf-tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function resumeLink(value?: string) {
  if (!value) return undefined;
  if (/^https:\/\//i.test(value) || /^\/(?!\/)/.test(value)) return value;
  return undefined;
}

export default async function Page() {
  const [settings, profile] = await Promise.all([settingsService.getSettings(), profileService.getProfile()]);
  const resume = resumeLink(profile?.resumeUrl || settings.resumeUrl);
  const email = settings.contactEmail || profile?.contactEmail;
  return (
    <div className="pf-home">
      <section className="pf-hero pf-container" id="intro">
        <div className="pf-hero-copy">
          <span className="pf-availability"><span aria-hidden="true" />Open to work</span>
          <p className="pf-name">{identity.name}</p>
          <h1>Building intelligent.<br/><span>Engineering secure.</span></h1>
          <p className="pf-role">{identity.role}</p>
          <p className="pf-lead">{identity.summary}</p>
          <div className="pf-actions">
            <a className="pf-button pf-primary" href="#work">Explore my work <span aria-hidden="true">↗</span></a>
            <a className="pf-button" href="#build">Let's connect</a>
            {resume && <a className="pf-text-link" href={resume} target="_blank" rel="noopener noreferrer">View resume ↗</a>}
          </div>
          <p className="pf-location">{identity.location} <span aria-hidden="true">·</span> B.Sc. Information Technology</p>
        </div>
        <aside className="pf-hero-panel" aria-label="Professional focus">
          <div className="pf-panel-top"><span>ENGINEERING FOCUS</span><span className="pf-dot"/></div>
          <div className="pf-monogram" aria-hidden="true">DD<span>.</span></div>
          <div className="pf-focus-row"><span>01</span><div><strong>Artificial Intelligence</strong><small>LLMs · Agents · Automation</small></div></div>
          <div className="pf-focus-row"><span>02</span><div><strong>Software Engineering</strong><small>Python · APIs · Integration</small></div></div>
          <div className="pf-focus-row"><span>03</span><div><strong>Cybersecurity</strong><small>Assessment · Secure development</small></div></div>
        </aside>
      </section>
      <div className="pf-proof-strip pf-container">
        <div><strong>6 months</strong><span>AI engineering internship</span></div>
        <div><strong>2 domains</strong><span>AI & security experience</span></div>
        <div><strong>2026</strong><span>IT graduation</span></div>
      </div>
      <section id="identity" className="pf-section pf-container">
        <SectionHeading number="01 / ABOUT" title="Engineering with a security mindset."/>
        <div className="pf-about-grid">
          <p>I am an IT graduate with hands-on experience in AI engineering at Kombee Technologies and security engineering at Vulnux Security. My work combines practical AI integrations, backend development, structured validation and security-aware software design.</p>
          <p>I am expanding my knowledge in AI security and cloud security, with a focus on building reliable systems that are useful, maintainable and designed with security in mind.</p>
        </div>
      </section>
      <section id="work" className="pf-section pf-container">
        <SectionHeading number="02 / SELECTED WORK" title="Projects that solve real problems." description="A selection of internship contributions and personal engineering projects. Employer project details are intentionally high level."/>
        <div className="pf-project-grid">
          {projects.map((project, index) => <article key={project.title} className="pf-card pf-project">
            <div className="pf-card-top"><span className="pf-kicker">{project.kind}</span><span className="pf-index">{String(index + 1).padStart(2, '0')}</span></div>
            <h3>{project.title}</h3><p>{project.description}</p><Tags items={project.tags}/>
            {project.href && <a className="pf-text-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={'View ' + project.title + ' on GitHub'}>View repository ↗</a>}
          </article>)}
        </div>
      </section>
      <section id="experience" className="pf-section pf-container">
        <SectionHeading number="03 / EXPERIENCE" title="Professional experience."/>
        <div className="pf-experience-grid">
          {experience.map(item => <article className="pf-card pf-experience" key={item.company}>
            <p className="pf-kicker">{item.dates}</p><h3>{item.role}</h3><p className="pf-company">{item.company} · {item.location}</p><p>{item.summary}</p>
            <ul className="pf-bullets">{item.points.map(point => <li key={point}>{point}</li>)}</ul><Tags items={item.tools}/>
          </article>)}
        </div>
      </section>
      <section id="skills" className="pf-section pf-container">
        <SectionHeading number="04 / CAPABILITIES" title="Technical strengths." description="Skills connected to practical work and documented experience, rather than self-assigned percentage ratings."/>
        <div className="pf-three-grid">{competencies.map(group => <article className="pf-card" key={group.title}><h3>{group.title}</h3><Tags items={group.items}/></article>)}</div>
        <div id="thinking" className="pf-learning"><h3>Current learning focus</h3><p>Developing expertise, not claimed professional specializations.</p><div className="pf-three-grid">{learning.map(item => <article key={item.title} className="pf-card"><h4>{item.title}</h4><p>{item.description}</p></article>)}</div></div>
      </section>
      <section id="credentials" className="pf-section pf-container">
        <SectionHeading number="05 / EDUCATION & CREDENTIALS" title="A foundation for continuous learning."/>
        <article className="pf-card pf-education"><div><p className="pf-kicker">2023 – 2026</p><h3>B.Sc. Information Technology</h3><p>Uka Tarsadia University · Gujarat, India</p></div><div><strong>8.49</strong><span>CGPA</span></div></article>
        <div className="pf-credential-grid">{credentials.map(cert => <article key={cert.title} className="pf-card pf-credential"><p className="pf-kicker">{cert.date}</p><h3>{cert.title}</h3><p>{cert.issuer}</p></article>)}</div>
        <p className="pf-small"><a className="pf-text-link" href={identity.linkedin} target="_blank" rel="noopener noreferrer">See credential details on LinkedIn ↗</a></p>
      </section>
      <section id="writing" className="pf-section pf-container">
        <SectionHeading number="06 / WRITING" title="Learning in public." description="Technical notes, engineering ideas and security insights."/>
        <div className="pf-actions"><a href={identity.linkedin} className="pf-button" target="_blank" rel="noopener noreferrer">LinkedIn posts ↗</a><Link href="/blog" className="pf-button">Engineering journal</Link></div>
      </section>
      <section id="build" className="pf-section pf-container">
        <SectionHeading number="07 / CONTACT" title="Let's build something meaningful." description="Open to AI engineering, intelligent automation and security-related roles, and technical collaborations."/>
        <div className="pf-contact-grid"><div className="pf-card"><h3>Connect directly</h3><p>{identity.location}</p><div className="pf-contact-links"><a href={identity.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={identity.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>{email && <a href={'mailto:' + email}>{email}</a>}</div>{resume && <a className="pf-button" href={resume} target="_blank" rel="noopener noreferrer">View resume ↗</a>}</div><div className="pf-card pf-contact-form"><ContactForm/></div></div>
      </section>
    </div>
  );
}
