export default function Resume() {
  const container = { padding: '48px 24px', maxWidth: 1100, margin: '0 auto' };
  const titleWrap = { marginBottom: 24 };
  const title = { fontSize: 36, fontWeight: 800, color: 'var(--text)' };
  const hr = { width: 64, height: 4, background: 'var(--link)', borderRadius: 4, marginTop: 12 };
  const intro = { color: 'var(--text)', opacity: 0.9 };
  const link = { color: 'var(--link)', textDecoration: 'none' };

  const grid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginTop: 24 };
  const sectionTitle = { fontSize: 18, fontWeight: 800, color: 'var(--text)', marginBottom: 16 };
  const timeline = { position: 'relative', paddingLeft: 18 };
  const dot = { position: 'absolute', left: 0, top: 6, width: 10, height: 10, borderRadius: '50%', border: '2px solid #60a5fa' };
  const card = { paddingLeft: 16, borderLeft: '2px solid rgba(96,165,250,0.6)', marginBottom: 20 };
  const meta = { fontSize: 13, opacity: 0.8 };
  const bullets = { listStyle: 'disc', paddingLeft: 20, lineHeight: 1.7, color: 'var(--text)', opacity: 0.9 };

  return (
    <section id="resume" style={container}>
      <div style={titleWrap}>
        <div style={title}>Resume</div>
        <div style={hr} />
      </div>

      <p style={intro}>
        Are you searching for a Web Developer/Android/iOS Developer, Designer, Digital Marketer? Wanna Hire me for your Vacant role?
        Check out my Resume here... <a href="#" style={link}>View/Download Resume</a>
      </p>

      <div style={grid}>
        <div>
          <div style={sectionTitle}>Summary</div>
          <div style={{ ...timeline, marginBottom: 24 }}>
            <span style={dot} />
            <div style={card}>
              <h3 style={{ margin: '8px 0', color: 'var(--text)' }}>SHREYAS HS</h3>
              <p style={{ ...meta, margin: '8px 0 12px', color: 'var(--text)' }}>
                Innovative and deadline-driven Web Developer with experience designing and developing Web Applications for many clients.
              </p>
              <ul style={bullets}>
                <li>Bangalore, India</li>
                <li>+91 6363894617</li>
                <li>shreyas@example.com</li>
              </ul>
            </div>
          </div>

          <div style={sectionTitle}>Education</div>
          <div style={timeline}>
            <span style={dot} />
            <div style={card}>
              <h4 style={{ margin: '6px 0', color: 'var(--text)' }}>BACHELOR OF TECHNOLOGY IN COMPUTER SCIENCE & ENGINEERING</h4>
              <div style={meta}>2019 – 2022 · Reva University, Bengaluru, IN</div>
              <div style={meta}>CGPA: 8.2/10</div>
            </div>
          </div>
          <div style={timeline}>
            <span style={dot} />
            <div style={card}>
              <h4 style={{ margin: '6px 0', color: 'var(--text)' }}>DIPLOMA IN COMPUTER SCIENCE & ENGINEERING</h4>
              <div style={meta}>2015 – 2018 · SDM Polytechnic, Ujire, IN</div>
              <div style={meta}>CGPA: 6.5/10</div>
            </div>
          </div>
        </div>

        <div>
          <div style={sectionTitle}>Professional Experience</div>
          <div style={timeline}>
            <span style={dot} />
            <div style={card}>
              <h4 style={{ margin: '6px 0', color: 'var(--text)' }}>SOFTWARE DEVELOPMENT ENGINEER – ANDROID/iOS</h4>
              <div style={meta}>2022 – Present · Nous Infosystems, Bengaluru</div>
              <ul style={bullets}>
                <li>Working Mobile Application Developer using Flutter and React Native</li>
                <li>Developed internal application end to end for Attendance Tracking and Resource Management</li>
                <li>Developed Medical Product "Medinous" in-house features</li>
                <li>Worked on Client Project as Web Developer</li>
              </ul>
            </div>
          </div>
          <div style={timeline}>
            <span style={dot} />
            <div style={card}>
              <h4 style={{ margin: '6px 0', color: 'var(--text)' }}>SOFTWARE DEVELOPMENT ENGINEER</h4>
              <div style={meta}>2021 – 2022 · LogiSian, Bengaluru</div>
              <ul style={bullets}>
                <li>Worked on logisian.in careers site using React.js</li>
                <li>Digital Marketing and performed SEO, Ads Management for 2-3 sites</li>
                <li>Use Firestar library to interact with Firestore, NoSQL database</li>
                <li>Worked with Firebase to integrate it with React Apps</li>
              </ul>
            </div>
          </div>
          <div style={timeline}>
            <span style={dot} />
            <div style={card}>
              <h4 style={{ margin: '6px 0', color: 'var(--text)' }}>FREELANCE WEB DEVELOPER AND GRAPHIC DESIGNER</h4>
              <div style={meta}>2017 – 2024 · Bengaluru, IN</div>
              <ul style={bullets}>
                <li>Developed numerous marketing programs (logos, brochures, presentations, and advertisements)</li>
                <li>Managed up to 3 projects or tasks at a given time while under pressure</li>
                <li>Recommended and consulted with clients on the most appropriate Web Application Development</li>
                <li>Created 4+ design presentations and proposals a month for clients and account managers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


