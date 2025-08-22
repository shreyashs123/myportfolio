import { useState, useEffect } from 'react';
import './App.css';
import Drawer from './components/Drawer';
import About from './components/About';
import Resume from './components/Resume';
import Portfolio from './components/Portfolio';

function App() {
  const [drawerOpen, setDrawerOpen] = useState(true);

  const [active, setActive] = useState('about');

  const handleNavigate = (id) => {
    setActive(id);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
    setDrawerOpen(false);
  };

  useEffect(() => {
    const ids = ['about', 'resume', 'portfolio'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.2, 0.4, 0.6, 0.8, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="App" style={{ display: 'flex' }}>
      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        active={active}
        name="Shreyas HS"
        avatarUrl="https://via.placeholder.com/160"
        socials={{
          github: 'https://github.com/',
          linkedin: 'https://www.linkedin.com/'
        }}
        onNavigate={handleNavigate}
      />

      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.35)',
            backdropFilter: 'saturate(120%) blur(2px)',
            zIndex: 40,
          }}
        />
      )}

      <div style={{ marginLeft: 320, width: '100%' }}>
        <button onClick={() => setDrawerOpen((v) => !v)} style={{ position: 'fixed', top: 16, left: 16, zIndex: 60 }}>
          {drawerOpen ? 'Close Menu' : 'Open Menu'}
        </button>
        <About />
        <Resume />
        <Portfolio />
      </div>
    </div>
  );
}

export default App;
