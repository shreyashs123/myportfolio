import { useEffect } from 'react';

/**
 * Sidebar Drawer matching the provided design.
 * Props:
 * - isOpen: boolean (controls slide-in on small screens)
 * - onClose: () => void (overlay click / Esc should be wired by parent if needed)
 * - active: one of 'home'|'about'|'resume'|'portfolio'|'services'|'contact'
 * - name: string
 * - avatarUrl: string
 * - socials: { twitter?: string, facebook?: string, instagram?: string, github?: string, linkedin?: string }
 */
export default function Drawer({
  isOpen = true,
  onClose,
  active = 'about',
  name = 'Shreyas HS',
  avatarUrl = 'https://via.placeholder.com/160',
  socials = {},
  onNavigate,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const bg = 'var(--bg)';
  const text = 'var(--text)';
  const link = 'var(--link)';

  const wrapper = {
    position: 'fixed',
    top: 0,
    left: 0,
    bottom: 0,
    width: 320,
    maxWidth: '90vw',
    background: '#0a1019',
    color: text,
    borderRight: '1px solid rgba(255,255,255,0.06)',
    transform: `translateX(${isOpen ? '0' : '-100%'})`,
    transition: 'transform 240ms ease',
    zIndex: 50,
    display: 'flex',
    flexDirection: 'column',
  };

  const container = {
    padding: 24,
    overflowY: 'auto',
  };

  const avatarRing = {
    width: 140,
    height: 140,
    borderRadius: '50%',
    border: '6px solid #181f2b',
    boxShadow: '0 0 0 4px #0d1420',
    overflow: 'hidden',
    margin: '0 auto',
  };

  const avatar = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  };

  const nameStyle = {
    marginTop: 16,
    textAlign: 'center',
    fontSize: 28,
    fontWeight: 800,
    color: '#e5e7eb',
  };

  const socialsRow = {
    display: 'flex',
    justifyContent: 'center',
    gap: 16,
    marginTop: 16,
  };

  const socialBtn = {
    width: 44,
    height: 44,
    borderRadius: '50%',
    background: '#0f1726',
    border: '1px solid rgba(255,255,255,0.08)',
    display: 'grid',
    placeItems: 'center',
    color: '#9aa4b2',
    textDecoration: 'none',
  };

  const section = {
    marginTop: 24,
  };

  const navItemBase = {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '12px 14px',
    borderRadius: 10,
    color: '#b4bdc8',
    textDecoration: 'none',
    border: '1px solid rgba(255,255,255,0.06)',
    background: 'transparent',
  };

  const activeStyle = {
    color: '#e6edf6',
    borderColor: 'rgba(96,165,250,0.35)',
    background: '#0f1726',
    boxShadow: 'inset 0 0 0 1px rgba(96,165,250,0.15)',
  };

  const iconWrap = {
    width: 28,
    height: 28,
    display: 'grid',
    placeItems: 'center',
    color: '#7d8aa0',
  };

  const footer = {
    marginTop: 'auto',
    padding: 24,
    fontSize: 14,
    color: '#b4bdc8',
  };

  const footerLink = { color: link, textDecoration: 'none' };

  const NavItem = ({ id, icon, label }) => (
    <a href={`#${id}`} onClick={(e) => { e.preventDefault(); onNavigate?.(id); }} style={{ ...navItemBase, ...(active === id ? activeStyle : null) }}>
      <span style={iconWrap}>{icon}</span>
      <span>{label}</span>
    </a>
  );

  return (
    <aside style={wrapper}>
      <div style={container}>
        <div style={avatarRing}>
          <img src={avatarUrl} alt={name} style={avatar} />
        </div>
        <div style={nameStyle}>{name}</div>

        <div style={socialsRow}>
          {socials.twitter && (
            <a style={socialBtn} href={socials.twitter} target="_blank" rel="noreferrer" aria-label="Twitter">
              {Icons.twitter}
            </a>
          )}
          {socials.facebook && (
            <a style={socialBtn} href={socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              {Icons.facebook}
            </a>
          )}
          {socials.instagram && (
            <a style={socialBtn} href={socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              {Icons.instagram}
            </a>
          )}
          {socials.github && (
            <a style={socialBtn} href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              {Icons.github}
            </a>
          )}
          {socials.linkedin && (
            <a style={socialBtn} href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              {Icons.linkedin}
            </a>
          )}
        </div>

        <div style={section}>
          <NavItem id="home" label="Home" icon={Icons.home} />
        </div>
        <div style={section}>
          <NavItem id="about" label="About" icon={Icons.user} />
        </div>
        <div style={section}>
          <NavItem id="resume" label="Resume" icon={Icons.file} />
        </div>
        <div style={section}>
          <NavItem id="portfolio" label="Portfolio" icon={Icons.grid} />
        </div>
        <div style={section}>
          <NavItem id="services" label="Services" icon={Icons.briefcase} />
        </div>
        <div style={section}>
          <NavItem id="contact" label="Contact" icon={Icons.mail} />
        </div>

        <div style={footer}>
          Designed by <a style={footerLink} href="#" target="_blank" rel="noreferrer">{name}</a>
        </div>
      </div>
    </aside>
  );
}

const iconCommon = { width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 };

const Icons = {
  twitter: (
    <svg viewBox="0 0 24 24" {...iconCommon}>
      <path d="M22 5.8c-.7.3-1.4.5-2.1.6.8-.5 1.3-1.2 1.6-2.1-.7.5-1.6.8-2.4 1-1.5-1.6-4.1-1.3-5.3.5-.6.9-.8 2-.5 3-3.2-.2-6-1.7-7.9-4.2-1.1 2 0 4.6 2 5.8-.6 0-1.3-.2-1.8-.5v.1c0 2.2 1.6 4.1 3.8 4.6-.4.1-.8.2-1.2.2-.3 0-.6 0-.9-.1.6 1.9 2.4 3.3 4.5 3.3-1.7 1.3-3.8 2-5.9 2h-.8c2.2 1.4 4.7 2.1 7.2 2.1 8.6 0 13.5-7.3 13.2-13.8.9-.6 1.6-1.3 2.2-2.1Z" fill="currentColor" stroke="none"/>
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" {...iconCommon}>
      <path d="M15 3h-2.2C10.1 3 9 4.2 9 6.5V9H7v3h2v9h3v-9h2.4l.6-3H12V6.7c0-.8.2-1.2 1.3-1.2H15V3z" fill="currentColor" stroke="none"/>
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" {...iconCommon}>
      <rect x="3" y="3" width="18" height="18" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" {...iconCommon}>
      <path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.9 9.6.5.1.7-.2.7-.5v-2c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1 2.1.1 2.6-.9.1-.6.4-1 .7-1.2-2.2-.3-4.5-1.1-4.5-5 0-1.1.4-2 1-2.8-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1 .8-.2 1.6-.3 2.4-.3s1.6.1 2.4.3c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.7.8 1.1 1.8 1.1 2.9 0 3.9-2.3 4.7-4.5 5 .4.3.8 1 .8 2.1v3.1c0 .3.2.6.7.5 4-1.3 6.9-5.1 6.9-9.6C22 6.6 17.5 2 12 2z" fill="currentColor" stroke="none"/>
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" {...iconCommon}>
      <path d="M4.98 3.5C4.98 4.6 4.1 5.5 3 5.5S1 4.6 1 3.5 1.9 1.5 3 1.5s1.98.9 1.98 2zM1.4 8.1H4.6V22H1.4V8.1zM8.5 8.1h3v1.9h.1c.4-.7 1.5-1.9 3.3-1.9 3.5 0 4.1 2.3 4.1 5.2V22h-3.2v-6.2c0-1.5 0-3.4-2.1-3.4-2.1 0-2.5 1.6-2.5 3.3V22H8.5V8.1z" fill="currentColor" stroke="none"/>
    </svg>
  ),
  home: (
    <svg viewBox="0 0 24 24" {...iconCommon}>
      <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-10.5z"/>
    </svg>
  ),
  user: (
    <svg viewBox="0 0 24 24" {...iconCommon}>
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>
    </svg>
  ),
  file: (
    <svg viewBox="0 0 24 24" {...iconCommon}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
      <path d="M14 2v6h6"/>
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 24 24" {...iconCommon}>
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/>
      <rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  ),
  briefcase: (
    <svg viewBox="0 0 24 24" {...iconCommon}>
      <path d="M3 7h18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/>
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>
      <path d="M2 12h20"/>
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" {...iconCommon}>
      <rect x="3" y="5" width="18" height="14" rx="2"/>
      <path d="M3 7l9 6 9-6"/>
    </svg>
  ),
};


