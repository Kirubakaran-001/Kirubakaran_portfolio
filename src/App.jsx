import React, { useState, useEffect } from 'react';
import { motion as Motion, MotionConfig } from 'framer-motion';
import {
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Cpu,
  Code,
  Radio,
  Zap,
  ChevronRight,
  GraduationCap,
  CircuitBoard,
  MonitorSmartphone,
  Layers,
  Award,
  Trophy,
  Medal,
  FileCheck2,
  Maximize2,
  ZoomIn,
  ZoomOut,
  CheckCircle2,
  Camera,
  Sun,
  Moon,
  Download,
  FileText,
  X
} from 'lucide-react';
import './index.css';
import logoImg from './assets/kk-logo.jpg';
import { PROJECTS, PROJECT_CATEGORIES } from './data/projects';
import { ACHIEVEMENTS } from './data/achievements';
import { PROFILE_PHOTO, EVENT_PHOTOS } from './data/photos';

const ENGINEERING_DOMAINS = [
  'DIGITAL DESIGN',
  'VLSI',
  'FPGA',
  'EMBEDDED SYSTEMS',
  'IoT'
];

const Navbar = ({ theme, onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <img
          src={logoImg}
          alt="Kirubakaran S Logo"
          style={{
            height: '40px',
            width: '40px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid var(--accent-cyan)',
            boxShadow: '0 0 10px rgba(37,99,235,0.2)'
          }}
        />
        <div>
          Kiruba<span style={{ color: 'var(--accent-cyan)' }}>karan</span>
        </div>
      </div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#achievements">Achievements</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="nav-actions">
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <a href="#contact" className="btn-primary" style={{ padding: '0.6rem 1.35rem', fontSize: '0.92rem' }}>
          Let's Talk
        </a>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section
    id="home"
    className="container hero hero-section"
    style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      paddingTop: '6.5rem'
    }}
  >
    <Motion.div
      className="hero-badge"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45 }}
    >
      Electronics &amp; Communication Engineering
    </Motion.div>

    <Motion.h1
      className="hero-name"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.08 }}
    >
      <span className="hero-name-accent">KIRUBAKARAN S</span>
    </Motion.h1>

    <Motion.h2
      className="hero-tagline"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.14 }}
    >
      Building Digital Systems. Engineering Real-World Solutions.
    </Motion.h2>

    <Motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.2 }}
      style={{
        color: 'var(--text-secondary)',
        fontSize: '1.08rem',
        fontWeight: 400,
        maxWidth: '680px',
        lineHeight: '1.65',
        marginBottom: '1.85rem',
        position: 'relative',
        zIndex: 1
      }}
    >
      ECE student passionate about hardware engineering, digital systems and innovative technology development.
    </Motion.p>

    <Motion.div
      className="domain-bar"
      aria-label="Engineering specializations"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25 }}
    >
      {ENGINEERING_DOMAINS.map((domain) => (
        <span key={domain} className="domain-pill">
          <span className="signal-dot" aria-hidden="true" />
          {domain}
        </span>
      ))}
    </Motion.div>

    <Motion.div
      className="hero-buttons"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      style={{ display: 'flex', gap: '1.15rem', flexWrap: 'wrap', justifyContent: 'center' }}
    >
      <a href="#projects" className="btn-primary">
        View Projects <ChevronRight size={20} />
      </a>
      <a href="#achievements" className="btn-secondary">
        Achievements
      </a>
      <a
        href="/Kirubakaran_S_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary"
      >
        <FileText size={18} /> Resume
      </a>
    </Motion.div>
  </section>
);

const TraceDivider = () => (
  <div className="trace-divider" aria-hidden="true">
    <span className="trace-line" />
    <span className="trace-node" />
    <span className="trace-line" />
  </div>
);

const About = () => {
  const [zoomedPhoto, setZoomedPhoto] = useState(null);

  return (
    <section id="about" className="container">
      <h2 className="section-heading">
        About <span className="gradient-text">Me</span>
      </h2>
      <TraceDivider />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '3rem', alignItems: 'center' }}>
        <Motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="glass-card"
          style={{ lineHeight: '1.8', color: 'var(--text-secondary)', fontSize: '1.06rem' }}
        >
          <div className="about-profile-header">
            <button
              type="button"
              className="about-portrait-frame"
              onClick={() => setZoomedPhoto({ src: PROFILE_PHOTO.src, caption: PROFILE_PHOTO.caption })}
              aria-label="View profile photograph larger"
              title="Click to enlarge photograph"
            >
              <img src={PROFILE_PHOTO.src} alt={PROFILE_PHOTO.alt} className="about-portrait-img" />
            </button>
            <div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                Kirubakaran S
              </h3>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', color: 'var(--accent-blue)', fontWeight: 600 }}>
                B.E. Electronics &amp; Communication Engineering
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                Bannari Amman Institute of Technology
              </div>
            </div>
          </div>

          <p style={{ marginBottom: '1.25rem' }}>
            I am <strong style={{ color: 'var(--text-primary)' }}>Kirubakaran S</strong>, an{' '}
            <strong style={{ color: 'var(--text-primary)' }}>Electronics and Communication Engineering</strong> student at{' '}
            <strong style={{ color: 'var(--text-primary)' }}>Bannari Amman Institute of Technology</strong> focused on building reliable digital hardware and connected embedded systems.
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            My work centers on{' '}
            <strong style={{ color: 'var(--text-primary)' }}>
              Digital Design, VLSI, FPGA, Embedded Systems, and IoT
            </strong>
            —from synthesizable Verilog processors and Xilinx Spartan-7 accelerators to Cadence RTL-to-GDSII flows and sensor-driven edge platforms.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <a
              href="/Kirubakaran_S_Resume.pdf"
              download="Kirubakaran_S_Resume.pdf"
              className="btn-primary"
              style={{ padding: '0.65rem 1.4rem', fontSize: '0.92rem' }}
            >
              <Download size={16} /> Download Resume (PDF)
            </a>
            <a
              href="/Kirubakaran_S_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '0.65rem 1.3rem', fontSize: '0.92rem' }}
            >
              <ExternalLink size={16} /> View Resume
            </a>
          </div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          <div className="glass-card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', padding: '1.5rem' }}>
            <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '1rem', borderRadius: '16px', color: 'var(--accent-blue)' }}>
              <GraduationCap size={32} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Education</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Electronics and Communication Engineering, Bannari Amman Institute of Technology.
              </p>
            </div>
          </div>

          <div className="glass-card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', padding: '1.5rem' }}>
            <div style={{ background: 'rgba(2, 132, 199, 0.1)', padding: '1rem', borderRadius: '16px', color: 'var(--accent-cyan)' }}>
              <CircuitBoard size={32} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Core Specializations</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Digital Design | VLSI | FPGA | Embedded Systems | IoT
              </p>
            </div>
          </div>
        </Motion.div>
      </div>

      <div className="photo-gallery-header">
        <h3 className="cert-gallery-title" style={{ marginBottom: 0 }}>
          <Camera size={20} style={{ color: 'var(--accent-blue)' }} /> Engineering &amp; Event Highlights
        </h3>
      </div>

      <div className="photo-gallery-grid">
        {EVENT_PHOTOS.map((photo, idx) => (
          <Motion.button
            key={photo.id}
            type="button"
            className="photo-tile"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            onClick={() => setZoomedPhoto({ src: photo.src, caption: `${photo.title} — ${photo.caption}` })}
          >
            <div className="photo-tile-img-wrap">
              <img src={photo.src} alt={photo.caption} loading="lazy" className="photo-tile-img" />
            </div>
            <div className="photo-tile-meta">
              <div className="photo-tile-title">{photo.title}</div>
              <div className="photo-tile-caption">{photo.caption}</div>
            </div>
          </Motion.button>
        ))}
      </div>

      {zoomedPhoto && (
        <ImageLightbox image={zoomedPhoto} onClose={() => setZoomedPhoto(null)} />
      )}
    </section>
  );
};

const ImageLightbox = ({ image, onClose }) => {
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!image) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={image.caption || 'Enlarged preview'}
      onClick={onClose}
    >
      <Motion.div
        className="lightbox-card"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', padding: '0 0.25rem', flexWrap: 'wrap' }}>
          <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {image.caption}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              type="button"
              className="viewer-toolbar-btn"
              onClick={() => setIsZoomed((z) => !z)}
              aria-label={isZoomed ? 'Reset zoom' : 'Zoom in'}
            >
              {isZoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
              {isZoomed ? 'Reset Zoom' : 'Zoom'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enlarged image"
              style={{
                padding: '0.4rem',
                borderRadius: '8px',
                border: '1px solid var(--card-border)',
                color: 'var(--text-secondary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>
        <div
          className={`viewer-stage ${isZoomed ? 'is-zoomed' : ''}`}
          style={{ maxHeight: 'calc(90vh - 5.5rem)' }}
          onClick={() => setIsZoomed((z) => !z)}
          title={isZoomed ? 'Click to reset zoom' : 'Click to zoom in'}
        >
          <img src={image.src} alt={image.caption} className="viewer-img" style={{ maxHeight: isZoomed ? 'none' : 'calc(88vh - 6.5rem)' }} />
        </div>
      </Motion.div>
    </div>
  );
};

const ProjectModal = ({ project, onClose, onZoomImage }) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  const activeImg = project.images[activeImageIdx] || project.images[0];

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <Motion.div
        className="project-modal"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.82rem', color: 'var(--accent-cyan)', marginBottom: '0.3rem', fontWeight: 700 }}>
              {project.subtitle}
            </div>
            <h3 id="modal-project-title" style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            style={{
              padding: '0.45rem',
              borderRadius: '10px',
              border: '1px solid var(--card-border)',
              color: 'var(--text-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {activeImg && (
          <div style={{ marginBottom: '1.5rem' }}>
            <div
              onClick={() => onZoomImage(activeImg)}
              title="Click to enlarge image"
              style={{
                borderRadius: '14px',
                overflow: 'hidden',
                border: '1px solid var(--card-border)',
                background: '#ffffff',
                maxHeight: '420px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                cursor: 'zoom-in'
              }}
            >
              <img
                src={activeImg.src}
                alt={activeImg.caption}
                style={{ width: '100%', maxHeight: '420px', objectFit: 'contain', display: 'block' }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: '0.65rem',
                  right: '0.65rem',
                  background: 'rgba(15, 23, 42, 0.72)',
                  color: '#ffffff',
                  padding: '0.3rem 0.6rem',
                  borderRadius: '8px',
                  fontSize: '0.75rem',
                  fontFamily: 'JetBrains Mono, monospace',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <Maximize2 size={13} /> Enlarge
              </span>
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem', textAlign: 'center' }}>
              {activeImg.caption}
            </div>

            {project.images.length > 1 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center', marginTop: '0.75rem' }}>
                {project.images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImageIdx(i)}
                    style={{
                      width: '76px',
                      height: '50px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      border: i === activeImageIdx ? '2px solid var(--accent-blue)' : '1px solid var(--card-border)',
                      opacity: i === activeImageIdx ? 1 : 0.7,
                      padding: 0,
                      background: '#ffffff'
                    }}
                    title={img.caption}
                  >
                    <img src={img.src} alt={img.caption} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div style={{ display: 'grid', gap: '1.15rem', color: 'var(--text-secondary)', lineHeight: '1.65', fontSize: '0.97rem' }}>
          <div>
            <div className="project-modal-section-title">Project Overview</div>
            <p>{project.overview}</p>
          </div>
          <div>
            <div className="project-modal-section-title">Problem Statement</div>
            <p>{project.problemStatement}</p>
          </div>
          <div>
            <div className="project-modal-section-title">Architecture &amp; Design</div>
            <p>{project.architecture}</p>
          </div>
          <div>
            <div className="project-modal-section-title">My Technical Contribution</div>
            <p>{project.contribution}</p>
          </div>
          <div>
            <div className="project-modal-section-title">Implementation &amp; Verification Details</div>
            <ul style={{ paddingLeft: '1.25rem', display: 'grid', gap: '0.35rem' }}>
              {project.implementationDetails.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="project-modal-section-title">Hardware &amp; Software Technologies</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.4rem' }}>
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  style={{
                    background: 'rgba(37, 99, 235, 0.06)',
                    color: 'var(--accent-blue)',
                    fontFamily: 'JetBrains Mono, monospace',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '20px',
                    fontSize: '0.82rem',
                    border: '1px solid rgba(37, 99, 235, 0.2)'
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--card-border)' }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: '0.65rem 1.5rem', fontSize: '0.95rem' }}
          >
            <Github size={18} /> {project.githubLabel}
          </a>
          {project.secondaryUrl && (
            <a
              href={project.secondaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '0.65rem 1.5rem', fontSize: '0.95rem' }}
            >
              <ExternalLink size={18} /> {project.secondaryLabel}
            </a>
          )}
        </div>
      </Motion.div>
    </div>
  );
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [zoomedImage, setZoomedImage] = useState(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((proj) => proj.categories.includes(selectedCategory));

  return (
    <section id="projects" className="container">
      <h2 className="section-heading">
        Featured <span className="gradient-text">Projects</span>
      </h2>
      <TraceDivider />

      <div className="filter-bar" role="tablist" aria-label="Filter projects by engineering domain">
        {PROJECT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category}
            className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))', gap: '2.5rem' }}>
        {filteredProjects.map((proj, idx) => (
          <Motion.div
            key={proj.id}
            className="glass-card project-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            onClick={() => setSelectedProject(proj)}
          >
            {proj.images?.[0] && (
              <div
                className={`project-thumb-wrap ${proj.containPreview ? 'contain' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (proj.containPreview) {
                    setZoomedImage(proj.images[0]);
                  } else {
                    setSelectedProject(proj);
                  }
                }}
                title={proj.containPreview ? 'Click to view full architecture poster' : 'Click to view project details'}
              >
                <img
                  src={proj.images[0].src}
                  alt={proj.images[0].caption}
                  loading="lazy"
                  className="project-thumb"
                />
              </div>
            )}

            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', color: 'var(--accent-cyan)', marginBottom: '0.4rem', fontWeight: 700 }}>
              {proj.subtitle}
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>{proj.title}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.6', fontSize: '0.96rem' }}>{proj.overview}</p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.55', fontSize: '0.88rem', flexGrow: 1 }}>
              <strong style={{ color: 'var(--text-primary)' }}>Contribution:</strong> {proj.contribution}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {proj.technologies.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: 'rgba(37, 99, 235, 0.05)',
                    color: 'var(--accent-blue)',
                    fontFamily: 'JetBrains Mono, monospace',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    border: '1px solid rgba(37, 99, 235, 0.2)'
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProject(proj);
                }}
                style={{
                  color: 'var(--accent-purple)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.98rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  textShadow: '0 0 8px rgba(37, 99, 235, 0.25)'
                }}
              >
                Technical Details <ChevronRight size={18} />
              </button>

              <a
                href={proj.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{
                  color: 'var(--accent-cyan)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.92rem',
                  fontWeight: '600',
                  fontFamily: 'JetBrains Mono, monospace'
                }}
              >
                <Github size={16} /> {proj.githubLabel} <ExternalLink size={14} />
              </a>
            </div>
          </Motion.div>
        ))}
      </div>

      {selectedProject && (
        <ProjectModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onZoomImage={(img) => setZoomedImage(img)}
        />
      )}

      {zoomedImage && (
        <ImageLightbox image={zoomedImage} onClose={() => setZoomedImage(null)} />
      )}
    </section>
  );
};

const TierIcon = ({ tier }) => {
  if (tier === 'first') return <Trophy size={14} />;
  if (tier === 'phase') return <Zap size={14} />;
  if (tier === 'third') return <Medal size={14} />;
  return <Award size={14} />;
};

const AchievementModal = ({ item, onClose }) => {
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!item || !item.certificate) return null;

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-achievement-title"
      onClick={onClose}
    >
      <Motion.div
        className="project-modal"
        style={{ maxWidth: '880px' }}
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.1rem', flexWrap: 'wrap' }}>
          <div>
            <span className={`tier-badge tier-${item.tier}`} style={{ marginBottom: '0.5rem' }}>
              <TierIcon tier={item.tier} /> {item.achievement}
            </span>
            <h3 id="modal-achievement-title" style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {item.competition}
            </h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              type="button"
              className="viewer-toolbar-btn"
              onClick={() => setIsZoomed((z) => !z)}
              aria-label={isZoomed ? 'Zoom out certificate' : 'Zoom in certificate'}
            >
              {isZoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
              {isZoomed ? 'Reset Zoom' : 'Zoom'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate viewer"
              style={{
                padding: '0.45rem',
                borderRadius: '10px',
                border: '1px solid var(--card-border)',
                color: 'var(--text-secondary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div
          className={`viewer-stage ${isZoomed ? 'is-zoomed' : ''}`}
          onClick={() => setIsZoomed((z) => !z)}
          title={isZoomed ? 'Click to reset zoom' : 'Click to zoom certificate'}
        >
          <img
            src={item.certificate.src}
            alt={item.certificate.caption}
            className="viewer-img"
          />
        </div>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.7rem', textAlign: 'center' }}>
          {item.certificate.caption} — Click image or use Zoom to inspect details
        </p>
      </Motion.div>
    </div>
  );
};

const Achievements = () => {
  const [selectedAchievement, setSelectedAchievement] = useState(null);
  const certificateItems = ACHIEVEMENTS.filter((item) => Boolean(item.certificate));
  const otherAchievements = ACHIEVEMENTS.filter((item) => !item.certificate);

  return (
    <section id="achievements" className="container">
      <h2 className="section-heading">
        COMPETITIONS &amp; <span className="gradient-text">ACHIEVEMENTS</span>
      </h2>
      <TraceDivider />

      <div className="cert-gallery-section">
        <h3 className="cert-gallery-title">
          <FileCheck2 size={20} style={{ color: 'var(--accent-blue)' }} /> Certificate Gallery
        </h3>
        <div className="cert-gallery-grid">
          {certificateItems.map((item, idx) => (
            <Motion.button
              key={`cert-${item.id}`}
              type="button"
              className="cert-thumb-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              onClick={() => setSelectedAchievement(item)}
            >
              <div className="cert-thumb-frame">
                <img
                  src={item.certificate.src}
                  alt={item.certificate.caption}
                  loading="lazy"
                  className="cert-thumb-img"
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', width: '100%' }}>
                <span style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: '1.12rem', color: 'var(--text-primary)' }}>
                  {item.competition}
                </span>
                <span className={`tier-badge tier-${item.tier}`} style={{ fontSize: '0.7rem', padding: '0.2rem 0.55rem' }}>
                  <TierIcon tier={item.tier} /> {item.achievement}
                </span>
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.74rem',
                  color: 'var(--accent-cyan)',
                  fontWeight: 600
                }}
              >
                <Maximize2 size={13} /> Click to inspect &amp; zoom
              </div>
            </Motion.button>
          ))}
        </div>
      </div>

      {otherAchievements.length > 0 && (
        <div className="other-achievements-section">
          <h3 className="cert-gallery-title">
            <Award size={20} style={{ color: 'var(--accent-blue)' }} /> OTHER COMPETITION ACHIEVEMENTS
          </h3>
          <div className="other-achievements-grid">
            {otherAchievements.map((item, idx) => (
              <Motion.div
                key={item.id}
                className="other-achievement-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <h4 style={{ fontSize: '1.22rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {item.competition}
                </h4>
                <span className={`tier-badge tier-${item.tier}`}>
                  <TierIcon tier={item.tier} /> {item.achievement}
                </span>
              </Motion.div>
            ))}
          </div>
        </div>
      )}

      {selectedAchievement && (
        <AchievementModal
          key={selectedAchievement.id}
          item={selectedAchievement}
          onClose={() => setSelectedAchievement(null)}
        />
      )}
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: 'Digital Design & FSMs', icon: <Zap /> },
    { name: 'Verilog HDL & RTL', icon: <Code /> },
    { name: 'VLSI (Cadence Flow)', icon: <Layers /> },
    { name: 'FPGA (Spartan-7 / Vivado)', icon: <CircuitBoard /> },
    { name: 'RISC-V (PicoRV32 / MMIO)', icon: <Cpu /> },
    { name: 'Embedded Systems & C', icon: <Cpu /> },
    { name: 'ESP32-S3 & Raspberry Pi', icon: <MonitorSmartphone /> },
    { name: 'IoT (I2C / UART / Cloud)', icon: <Radio /> },
    { name: 'SystemVerilog (SV)', icon: <Code /> },
    { name: 'UVM Verification', icon: <CheckCircle2 /> },
    { name: 'Testbench Development', icon: <Code /> },
    { name: 'Functional Verification', icon: <CheckCircle2 /> },
    { name: 'Scoreboard and Reference Model', icon: <Layers /> }
  ];

  return (
    <section id="skills" className="container">
      <h2 className="section-heading">
        Technical <span className="gradient-text">Skills</span>
      </h2>
      <TraceDivider />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
        {skills.map((skill, index) => (
          <Motion.div
            key={index}
            className="skill-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <span style={{ color: 'var(--accent-cyan)', display: 'flex' }}>{skill.icon}</span>
            {skill.name}
          </Motion.div>
        ))}
      </div>
    </section>
  );
};

const Contact = ({ onFormSubmit }) => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    onFormSubmit();
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="container">
      <h2 className="section-heading">
        Get In <span className="gradient-text">Touch</span>
      </h2>
      <TraceDivider />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '3rem' }}>
        <Motion.div
          className="glass-card"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Let's Build Something</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
            Feel free to reach out for Digital Design, VLSI, FPGA, Embedded Systems, or IoT collaborations and opportunities.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <a href="mailto:kirubakaran15243@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--accent-cyan)', background: 'rgba(37, 99, 235, 0.1)', padding: '0.75rem', borderRadius: '16px', boxShadow: '0 0 10px rgba(37,99,235,0.2)' }}>
                <Mail size={24} />
              </span>
              <span style={{ fontSize: '1.05rem', transition: 'color 0.3s', wordBreak: 'break-word' }} className="contact-link">
                kirubakaran15243@gmail.com
              </span>
            </a>
            <a href="https://www.linkedin.com/in/kirubakaran-s-b086ab355/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--accent-blue)', background: 'rgba(37, 99, 235, 0.1)', padding: '0.75rem', borderRadius: '16px', boxShadow: '0 0 10px rgba(37,99,235,0.2)' }}>
                <Linkedin size={24} />
              </span>
              <span style={{ fontSize: '1.05rem', transition: 'color 0.3s' }} className="contact-link">
                LinkedIn Profile
              </span>
            </a>
            <a href="https://github.com/Kirubakaran-001" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--accent-teal)', background: 'rgba(37, 99, 235, 0.1)', padding: '0.75rem', borderRadius: '16px', boxShadow: '0 0 10px rgba(37,99,235,0.2)' }}>
                <Github size={24} />
              </span>
              <span style={{ fontSize: '1.05rem', transition: 'color 0.3s' }} className="contact-link">
                GitHub Profile
              </span>
            </a>
          </div>
        </Motion.div>

        <Motion.div
          className="glass-card"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {submitted ? (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', textAlign: 'center' }}>
              <Motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                style={{ color: 'var(--accent-teal)', marginBottom: '1rem' }}
              >
                <Mail size={48} />
              </Motion.div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Message Sent!</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Thank you for your message! I will get back to you as soon as possible.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <input
                type="text"
                placeholder="Your Name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                required
              />
              <textarea
                rows="5"
                placeholder="Your Message"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                required
                style={{ resize: 'vertical' }}
              ></textarea>
              <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem', width: '100%' }}>
                Send Message
              </button>
            </form>
          )}
        </Motion.div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer
    style={{
      textAlign: 'center',
      padding: '3rem 2rem',
      borderTop: '1px solid var(--footer-border)',
      marginTop: '4rem',
      background: 'var(--bg-footer)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1.5rem'
    }}
  >
    <h3 style={{ fontFamily: 'Rajdhani', fontWeight: '800', fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px', margin: 0 }}>
      Kiruba<span style={{ color: 'var(--accent-cyan)' }}>karan</span>
    </h3>

    <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
      <a
        href="mailto:kirubakaran15243@gmail.com"
        aria-label="Email Kirubakaran S"
        style={{
          color: 'var(--accent-cyan)',
          background: 'rgba(56, 189, 248, 0.1)',
          padding: '0.6rem',
          borderRadius: '50%',
          boxShadow: '0 0 10px rgba(56, 189, 248, 0.2)',
          transition: 'all 0.3s ease'
        }}
        className="footer-icon"
      >
        <Mail size={20} />
      </a>
      <a
        href="https://www.linkedin.com/in/kirubakaran-s-b086ab355/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn Profile"
        style={{
          color: 'var(--accent-purple)',
          background: 'rgba(245, 158, 11, 0.1)',
          padding: '0.6rem',
          borderRadius: '50%',
          boxShadow: '0 0 10px rgba(245, 158, 11, 0.2)',
          transition: 'all 0.3s ease'
        }}
        className="footer-icon"
      >
        <Linkedin size={20} />
      </a>
      <a
        href="https://github.com/Kirubakaran-001"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub Profile"
        style={{
          color: 'var(--accent-teal)',
          background: 'rgba(56, 189, 248, 0.1)',
          padding: '0.6rem',
          borderRadius: '50%',
          boxShadow: '0 0 10px rgba(56, 189, 248, 0.2)',
          transition: 'all 0.3s ease'
        }}
        className="footer-icon"
      >
        <Github size={20} />
      </a>
    </div>

    <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
      © {new Date().getFullYear()} Kirubakaran S. All rights reserved.
    </p>
  </footer>
);

const LoadingScreen = () => {
  return (
    <Motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.8, delay: 2, ease: 'easeInOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'var(--bg-primary)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
        pointerEvents: 'none'
      }}
    >
      <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: '3px solid transparent',
            borderTopColor: 'var(--accent-cyan)',
            borderRightColor: 'var(--accent-blue)',
            boxShadow: '0 0 20px rgba(37, 99, 235, 0.4)',
            boxSizing: 'border-box'
          }}
        />
        <Motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: '130%',
            height: '130%',
            borderRadius: '50%',
            border: '1px dashed var(--accent-teal)',
            opacity: 0.5,
            boxSizing: 'border-box'
          }}
        />
        <img
          src={logoImg}
          alt="Loading Logo"
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            objectFit: 'cover',
            zIndex: 2,
            filter: 'drop-shadow(0 0 10px rgba(37, 99, 235, 0.4))'
          }}
        />
      </div>
    </Motion.div>
  );
};

const PacmanMessage = ({ message, onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="pacman-container">
      <Motion.div
        className="pacman-path"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: { duration: 0.5 } }}
        transition={{ duration: 0.5 }}
      >
        <div className="pacman-text">
          {message.split('').map((char, i) => (
            <Motion.span
              key={i}
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ delay: 0.45 + i * 0.08, duration: 0.01 }}
            >
              {char === ' ' ? '\u00A0' : char}
            </Motion.span>
          ))}
        </div>
        <Motion.div
          className="pacman"
          initial={{ left: -60 }}
          animate={{ left: '100%' }}
          transition={{ duration: 3, delay: 0.3, ease: 'linear' }}
        />
      </Motion.div>
    </div>
  );
};

function App() {
  const [loading, setLoading] = useState(true);
  const [showPacman, setShowPacman] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof document !== 'undefined') {
      const attr = document.documentElement.getAttribute('data-theme');
      if (attr === 'dark' || attr === 'light') return attr;
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleContactSubmit = () => {
    setShowPacman(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      {loading && <LoadingScreen />}
      {showPacman && (
        <PacmanMessage
          message="Thank you for your message!"
          onComplete={() => setShowPacman(false)}
        />
      )}
      <div className="content-wrapper">
        <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
        <Hero />
        <About />
        <Projects />
        <Achievements />
        <Skills />
        <Contact onFormSubmit={handleContactSubmit} />
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
