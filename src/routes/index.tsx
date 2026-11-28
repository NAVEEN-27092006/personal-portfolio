import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Braces,
  Clapperboard,
  Code2,
  Download,
  Film,
  Github,
  GraduationCap,
  Image as ImageIcon,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  PanelsTopLeft,
  Scissors,
  Terminal,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
];

const skills: { name: string; category: string; icon: LucideIcon }[] = [
  { name: "HTML", category: "Structure", icon: Code2 },
  { name: "CSS", category: "Visual design", icon: PanelsTopLeft },
  { name: "JavaScript", category: "Interactivity", icon: Braces },
  { name: "Python", category: "Programming", icon: Terminal },
  { name: "Photoshop", category: "Image editing", icon: ImageIcon },
  { name: "After Effects", category: "Motion design", icon: Clapperboard },
  { name: "DaVinci Resolve", category: "Color & edit", icon: Film },
  { name: "CapCut", category: "Short-form video", icon: Scissors },
];

const projects = [
  {
    number: "01",
    type: "Personal website",
    title: "Personal Portfolio Website",
    description:
      "A considered home for my engineering journey, creative work and projects—designed to grow with me.",
    image: "/images/portfolio-site.png",
    imageAlt: "Illustrative laptop mockup representing the portfolio website",
    href: "#home",
    action: "Explore this site",
  },
  {
    number: "02",
    type: "Creative direction",
    title: "Video Editing Projects",
    description:
      "A selection of edits exploring thoughtful pacing, expressive transitions and a cinematic color finish.",
    image: "/images/video-editing.png",
    imageAlt: "Illustrative travel-film frame representing video editing work",
    href: "#contact",
    action: "Ask about the reel",
  },
  {
    number: "03",
    type: "Computer & communication engineering",
    title: "College Mini Projects",
    description:
      "Hands-on college builds connecting software, communication systems and practical problem-solving.",
    image: "/images/college-project.png",
    imageAlt: "Illustrative electronics prototype representing college mini projects",
    href: "#contact",
    action: "Explore more",
  },
];

const contactLinks: {
  label: string;
  detail: string;
  href: string;
  icon: LucideIcon;
  external: boolean;
}[] = [
  {
    label: "Email",
    detail: "naveen270906@gmail.com",
    href: "mailto:naveen270906@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    label: "Instagram",
    detail: "@_naveen___27__",
    href: "https://www.instagram.com/_naveen___27__/",
    icon: Instagram,
    external: true,
  },
  {
    label: "LinkedIn",
    detail: "Connect professionally",
    href: "https://www.linkedin.com/in/naveen-p-1532ba320/",
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    detail: "Code & experiments",
    href: "https://github.com/NAVEEN-27092006",
    icon: Github,
    external: true,
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Naveen P. | Creative Mind. Technical Skills.",
      },
      {
        name: "description",
        content:
          "Meet Naveen P., a third-year Computer and Communication Engineering student and creative video editor from Tamil Nadu, India.",
      },
      {
        property: "og:title",
        content: "Naveen P. | Creative Mind. Technical Skills.",
      },
      {
        property: "og:description",
        content:
          "A Computer and Communication Engineering student bringing creative ideas to life through web development and video editing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioHome,
});

function PortfolioHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <div className="nav-container">
          <a className="brand-lockup" href="#home" onClick={closeMenu} aria-label="Naveen P., home">
            <span className="brand-mark">N<span>.</span></span>
            <span className="brand-name">Naveen <span>P.</span></span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
            <Button asChild size="sm" className="nav-contact-button">
              <a href="#contact">Let&apos;s talk <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-trigger"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        <nav
          id="mobile-navigation"
          className={`mobile-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="mobile-nav-link" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              {item.label}<ArrowUpRight aria-hidden="true" />
            </a>
          ))}
          <a href="#contact" className="mobile-nav-link mobile-nav-cta" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
            Contact me<ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-grid-mark" aria-hidden="true" />
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <p className="hero-eyebrow"><span className="status-dot" /> CCE Student <span className="eyebrow-divider">/</span> Creative Video Editor</p>
              <p className="hero-kicker">Hello, I&apos;m</p>
              <h1 id="hero-title">Naveen <span>P.</span></h1>
              <p className="hero-tagline">Creative Mind.<br /><span>Technical Skills.</span></p>
              <p className="hero-description">
                I&apos;m a third-year Computer and Communication Engineering student who loves building for the web and shaping stories through video.
              </p>
              <div className="hero-actions">
                <Button asChild size="lg" className="button-electric">
                  <a href="#projects">View projects <ArrowDownRight aria-hidden="true" /></a>
                </Button>
                <Button asChild size="lg" variant="outline" className="button-on-dark">
                  <a href="#contact">Contact me <ArrowUpRight aria-hidden="true" /></a>
                </Button>
              </div>
              <div className="hero-location"><MapPin aria-hidden="true" /> Tamil Nadu, India <span className="hero-location-divider" /> Open to creative collaborations</div>
            </div>

            <div className="hero-visual">
              <div className="hero-photo-frame">
                <img
                  className="hero-photo"
                  src="/images/naveen-profile.jpg"
                  alt="Portrait of Naveen P., a young creative student"
                />
                <div className="hero-photo-caption">
                  <span className="caption-label">IN THE MAKING</span>
                  <span className="caption-title">Engineer by study.<br />Creator by nature.</span>
                </div>
              </div>
              <span className="hero-visual-index" aria-hidden="true">01 <span /> 05</span>
            </div>
          </div>
          <a className="hero-scroll" href="#about"><span>Scroll to explore</span><ArrowDownRight aria-hidden="true" /></a>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="page-width about-layout">
            <div className="about-portrait-wrap">
              <img src="/images/naveen-profile.jpg" alt="Profile portrait of Naveen P." className="about-portrait" loading="lazy" />
              <div className="portrait-stamp"><GraduationCap aria-hidden="true" /><span>CCE<br />YEAR 03</span></div>
            </div>
            <div className="about-copy">
              <p className="section-eyebrow">A little about me <span>01 / 05</span></p>
              <h2 className="section-title" id="about-title">A builder with<br />an editor&apos;s eye.</h2>
              <p className="about-lede">
                I&apos;m Naveen, a third-year Computer and Communication Engineering student from Tamil Nadu, India.
              </p>
              <p className="body-copy">
                I enjoy the balance between logic and imagination—creating for the web, capturing moments with photography, and turning raw footage into thoughtful video stories. I&apos;m always learning, experimenting and looking for new ways to bring ideas to life.
              </p>
              <div className="about-facts">
                <div className="about-fact"><span className="fact-number">01</span><span>Web development</span></div>
                <div className="about-fact"><span className="fact-number">02</span><span>Photography & videography</span></div>
                <div className="about-fact"><span className="fact-number">03</span><span>Video editing</span></div>
              </div>
              <a className="text-link" href="#skills">A few things I work with <ArrowDownRight aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="page-width">
            <div className="section-heading-row">
              <div>
                <p className="section-eyebrow">Tools I reach for <span>02 / 05</span></p>
                <h2 className="section-title" id="skills-title">A toolkit for<br />making things happen.</h2>
              </div>
              <p className="heading-aside">Code, color, composition.<br />Different tools, one curious mind.</p>
            </div>
            <div className="skills-grid">
              {skills.map(({ name, category, icon: Icon }, index) => (
                <article className="skill-card" key={name}>
                  <div className="skill-card-top"><span className="skill-index">0{index + 1}</span><Icon aria-hidden="true" /></div>
                  <h3>{name}</h3>
                  <p>{category}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="page-width">
            <div className="section-heading-row project-heading-row">
              <div>
                <p className="section-eyebrow">A few things I&apos;ve made <span>03 / 05</span></p>
                <h2 className="section-title" id="projects-title">Curiosity, in practice.</h2>
              </div>
              <p className="heading-aside">A mix of digital craft, creative storytelling<br />and hands-on learning.</p>
            </div>
            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-image-wrap">
                    <img src={project.image} alt={project.imageAlt} className="project-image" loading="lazy" />
                    <span className="project-number">{project.number}</span>
                  </div>
                  <div className="project-card-body">
                    <p className="project-type">{project.type}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <a className="project-action" href={project.href}>
                      {project.action}<ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="resume-section" id="resume" aria-labelledby="resume-title">
          <div className="page-width resume-layout">
            <div className="resume-mark" aria-hidden="true"><span>NP</span><span className="resume-mark-line" /></div>
            <div className="resume-copy">
              <p className="section-eyebrow section-eyebrow-light">The essentials <span>04 / 05</span></p>
              <h2 id="resume-title">A little more<br />on paper.</h2>
              <p>My education, interests and creative toolkit—together in one concise snapshot.</p>
            </div>
            <Button asChild size="lg" className="button-electric resume-download">
              <a href="/Naveen-P-Resume.pdf" download>
                Download resume PDF <Download aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="page-width contact-layout">
            <div className="contact-copy">
              <p className="section-eyebrow">Let&apos;s make something <span>05 / 05</span></p>
              <h2 className="section-title" id="contact-title">Have an idea?<br /><span>Let&apos;s talk.</span></h2>
              <p className="body-copy">Whether it&apos;s a creative collaboration, a project or just a good conversation, I&apos;d love to hear from you.</p>
              <Button asChild size="lg" className="button-electric contact-email-button">
                <a href="mailto:naveen270906@gmail.com">Send me an email <ArrowUpRight aria-hidden="true" /></a>
              </Button>
            </div>
            <div className="contact-list" aria-label="Contact and social profiles">
              {contactLinks.map(({ label, detail, href, icon: Icon, external }) => (
                <a
                  className="contact-link"
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                >
                  <span className="contact-icon"><Icon aria-hidden="true" /></span>
                  <span className="contact-labels"><span className="contact-label">{label}</span><span className="contact-detail">{detail}</span></span>
                  <ArrowUpRight className="contact-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <a href="#home" className="footer-brand">Naveen P.<span>© 2026</span></a>
          <p>Built with curiosity, and a little bit of blue.</p>
          <a href="#home" className="back-to-top" aria-label="Back to top"><ArrowUp aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  );
}