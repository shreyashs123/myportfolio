export default function About() {
  const container = { padding: '48px 24px', maxWidth: 1100, margin: '0 auto' };
  const titleWrap = { marginBottom: 24 };
  const title = { fontSize: 36, fontWeight: 800, color: 'var(--text)' };
  const hr = { width: 64, height: 4, background: 'var(--link)', borderRadius: 4, marginTop: 12 };
  const lead = { color: 'var(--text)', opacity: 0.9, lineHeight: 1.8, marginTop: 16 };
  const grid = { display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32, alignItems: 'start', marginTop: 32 };
  const card = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 };
  const item = { display: 'flex', alignItems: 'center', gap: 12 };
  const bullet = { color: '#2563eb', fontWeight: 700 };
  const label = { color: '#0f172a', opacity: 0.8 };
  const value = { color: 'var(--text)', fontWeight: 600 };
  const imgBox = { display: 'grid', placeItems: 'center' };
  const img = { maxWidth: '100%', height: 'auto' };

  return (
    <section id="about" style={container}>
      <div style={titleWrap}>
        <div style={title}>About</div>
        <div style={hr} />
      </div>
      <p style={lead}>
        As a creative and quick-thinking individual with a penchant for online communication and
        relationship-building, I possess the ability to apply modern paradigms to construct highly scalable
        and performant systems. With over two years of industry experience managing client projects and more
        than four years of freelance experience designing and developing web applications for numerous clients,
        I bring a comprehensive skill set to the table. Armed with a Bachelor's degree in computer science, my
        passion for web development and digital marketing runs deep. I pride myself on being highly adaptable
        and agile, ready to tackle any challenge that comes my way.
      </p>
      <div style={grid}>
        <div>
          <h2 style={{ ...title, fontSize: 28 }}>Web Developer & Mobile Developer</h2>
          <div style={card}>
            <div style={item}>
              <span style={bullet}>›</span>
              <span style={label}>Birthday:</span>
              <span style={value}>25 oct 2007</span>
            </div>
            <div style={item}>
              <span style={bullet}>›</span>
              <span style={label}>Age:</span>
              <span style={value}>17</span>
            </div>
            <div style={item}>
              <span style={bullet}>›</span>
              <span style={label}>Phone:</span>
              <span style={value}>+91 6363894617</span>
            </div>
            <div style={item}>
              <span style={bullet}>›</span>
              <span style={label}>Degree:</span>
              <span style={value}>diploma in CSE</span>
            </div>
            <div style={item}>
              <span style={bullet}>›</span>
              <span style={label}>City:</span>
              <span style={value}>Bangalore, India</span>
            </div>
            <div style={item}>
              <span style={bullet}>›</span>
              <span style={label}>Freelance:</span>
              <span style={value}>Available</span>
            </div>
          </div>
        </div>
        <div style={imgBox}>
          <img
            style={img}
            alt="Developer at desk"
            src="https://raw.githubusercontent.com/abhisheknaiidu/abhisheknaiidu/master/code.gif"
          />
        </div>
      </div>
    </section>
  );
}


