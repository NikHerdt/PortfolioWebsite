function HeroSection({ theme }) {
  const [mounted, setMounted] = React.useState(false);
  const [lineIndex, setLineIndex] = React.useState(0);

  const terminalLines = [
    '$ whoami',
    'nikhil_herdt',
    '$ cat role.txt',
    'Applied AI Engineer',
    '$ cat focus.txt',
    'Computer Vision · Real-Time Systems · LLMs',
  ];

  React.useEffect(() => {
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setMounted(true));
    });
    const timer = setInterval(() => {
      setLineIndex(prev => {
        if (prev >= terminalLines.length - 1) { clearInterval(timer); return prev; }
        return prev + 1;
      });
    }, 400);
    return () => { clearInterval(timer); cancelAnimationFrame(raf); };
  }, []);

  const t = THEMES[theme];
  const isDark = theme === 'dark';
  const isEditorial = theme === 'editorial';

  const heroStyles = {
    wrapper: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '120px 48px 80px',
      background: t.heroGradient !== 'none' ? t.heroGradient : undefined,
      position: 'relative',
      overflow: 'hidden',
    },
    inner: {
      maxWidth: 1200,
      width: '100%',
      display: 'grid',
      gridTemplateColumns: isEditorial ? '1fr' : '1fr 1fr',
      gap: 64,
      alignItems: 'center',
    },
    textSide: {
      display: 'flex',
      flexDirection: 'column',
      gap: isEditorial ? 24 : 20,
    },
    greeting: {
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 14,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: t.accent,
      opacity: mounted ? 1 : 0,
      transform: mounted ? 'translateY(0)' : 'translateY(12px)',
      transition: 'all 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
    },
    name: {
      fontFamily: isEditorial
        ? "'Playfair Display', Georgia, serif"
        : "'Space Grotesk', sans-serif",
      fontSize: isEditorial ? 'clamp(56px, 8vw, 96px)' : 'clamp(40px, 5vw, 64px)',
      fontWeight: isEditorial ? 900 : 700,
      lineHeight: 1.05,
      color: t.text,
      letterSpacing: isEditorial ? '-0.03em' : '-0.02em',
      opacity: mounted ? 1 : 0,
      transform: mounted ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
      textAlign: isEditorial ? 'center' : 'left',
    },
    subtitle: {
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: isEditorial ? 16 : 15,
      color: t.textMuted,
      lineHeight: 1.7,
      maxWidth: 480,
      opacity: mounted ? 1 : 0,
      transform: mounted ? 'translateY(0)' : 'translateY(16px)',
      transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
      textAlign: isEditorial ? 'center' : 'left',
      margin: isEditorial ? '0 auto' : undefined,
    },
    buttons: {
      display: 'flex',
      gap: 16,
      marginTop: 8,
      opacity: mounted ? 1 : 0,
      transform: mounted ? 'translateY(0)' : 'translateY(16px)',
      transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.35s',
      justifyContent: isEditorial ? 'center' : 'flex-start',
    },
  };

  const terminalStyle = {
    container: {
      background: isDark ? '#111114' : '#1a1a1e',
      borderRadius: 12,
      padding: 0,
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 14,
      overflow: 'hidden',
      boxShadow: isDark
        ? '0 24px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(94,234,212,0.1)'
        : '0 24px 48px rgba(0,0,0,0.15)',
      opacity: mounted ? 1 : 0,
      transform: mounted ? 'translateY(0) rotate(0deg)' : 'translateY(30px) rotate(1deg)',
      transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
    },
    titleBar: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '12px 16px',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
    },
    dot: (color) => ({
      width: 12, height: 12, borderRadius: '50%',
      background: color,
    }),
    titleText: {
      marginLeft: 8,
      color: 'rgba(255,255,255,0.35)',
      fontSize: 12,
    },
    body: {
      padding: '20px 20px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      minHeight: 180,
    },
    line: (isCmd) => ({
      color: isCmd ? (isDark ? '#5eead4' : '#a3e635') : 'rgba(255,255,255,0.75)',
      whiteSpace: 'pre',
      lineHeight: 1.8,
    }),
    cursor: {
      display: 'inline-block',
      width: 8,
      height: 16,
      background: isDark ? '#5eead4' : '#a3e635',
      marginLeft: 4,
      animation: 'blink 1s step-end infinite',
      verticalAlign: 'text-bottom',
    },
  };

  // Photo placeholder
  const photoStyle = {
    container: {
      width: '100%',
      aspectRatio: '4/5',
      maxWidth: 380,
      borderRadius: isEditorial ? 0 : 16,
      background: `linear-gradient(135deg, ${t.bgAlt}, ${t.border})`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12,
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 12,
      color: t.textMuted,
      border: `1px dashed ${t.border}`,
      opacity: mounted ? 1 : 0,
      transform: mounted ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.3s',
      justifySelf: 'center',
    },
    icon: {
      fontSize: 32,
      opacity: 0.4,
    },
  };

  return (
    <section id="home" style={heroStyles.wrapper}>
      <div style={heroStyles.inner}>
        <div style={heroStyles.textSide}>
          <div style={heroStyles.greeting}>// hello world</div>
          <h1 style={heroStyles.name}>Nikhil Herdt</h1>
          <p style={heroStyles.subtitle}>
            Applied AI Engineer. I build real-time vision systems,
            ship ML-powered products, and take projects from problem framing to production.
          </p>
          <div style={heroStyles.buttons}>
            <a href="#projects" style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              fontWeight: 500,
              padding: '14px 28px',
              background: isEditorial ? t.accent : t.text,
              color: isEditorial ? '#fff' : t.bg,
              borderRadius: isEditorial ? 0 : 8,
              textDecoration: 'none',
              letterSpacing: '0.04em',
              transition: 'all 0.3s ease',
            }}>view_work()</a>
            <a href="#contact" style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              fontWeight: 500,
              padding: '14px 28px',
              background: 'transparent',
              color: t.text,
              borderRadius: isEditorial ? 0 : 8,
              textDecoration: 'none',
              letterSpacing: '0.04em',
              border: `1.5px solid ${t.border}`,
              transition: 'all 0.3s ease',
            }}>get_in_touch()</a>
          </div>
        </div>
        {!isEditorial && (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {isDark ? (
              <div style={terminalStyle.container}>
                <div style={terminalStyle.titleBar}>
                  <div style={terminalStyle.dot('#ff5f57')}></div>
                  <div style={terminalStyle.dot('#ffbd2e')}></div>
                  <div style={terminalStyle.dot('#28c840')}></div>
                  <span style={terminalStyle.titleText}>terminal — zsh</span>
                </div>
                <div style={terminalStyle.body}>
                  {terminalLines.slice(0, lineIndex + 1).map((line, i) => (
                    <div key={i} style={terminalStyle.line(line.startsWith('$'))}>
                      {line}
                    </div>
                  ))}
                  {lineIndex < terminalLines.length - 1 && (
                    <span style={terminalStyle.cursor}></span>
                  )}
                </div>
              </div>
            ) : (
              <div style={photoStyle.container}>
                <span style={photoStyle.icon}>◻</span>
                <span>headshot.jpg</span>
                <span style={{ fontSize: 10, opacity: 0.5 }}>drop image here</span>
              </div>
            )}
          </div>
        )}
      </div>
      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </section>
  );
}

window.HeroSection = HeroSection;