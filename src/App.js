import { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import Drawer from './components/Drawer';

function App() {
  const [drawerOpen, setDrawerOpen] = useState(true);

  return (
    <div className="App" style={{ display: 'flex' }}>
      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        active="about"
        name="Shreyas HS"
        avatarUrl="https://via.placeholder.com/160"
        socials={{
          github: 'https://github.com/',
          linkedin: 'https://www.linkedin.com/'
        }}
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

      <header className="App-header" style={{ marginLeft: 320, width: '100%' }}>
        <button onClick={() => setDrawerOpen((v) => !v)} style={{ position: 'absolute', top: 16, left: 16 }}>
          {drawerOpen ? 'Close Menu' : 'Open Menu'}
        </button>
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
