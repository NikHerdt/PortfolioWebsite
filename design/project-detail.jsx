function ProjectDetailOverlay({ project, detail, theme, onClose }) {
  const t = THEMES[theme];
  const [visible, setVisible] = React.useState(false);
  const [contentVisible, setContentVisible] = React.useState(false);
  const scrollRef = React.useRef(null);

  React.useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    const t1 = setTimeout(() => setContentVisible(true), 150);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      clearTimeout(t1);
    };
  }, []);

  const handleClose = () => {
    setContentVisible(false);
    setVisible(false);
    setTimeout(onClose, 350);
  };

  const s = {
    backdrop: {
      position: 'fixed', inset: 0, zIndex: 200,
      background: visible ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0)',
      backdropFilter: visible ? 'blur(8px)' : 'blur(0)',
      WebkitBackdropFilter: visible ? 'blur(8px)' : 'blur(0)',
      transition: 'all 0.35s ease',
    },
    panel: {
      position: 'fixed', top: 0, right: 0, bottom: 0,
      width: '100%', maxWidth: 780, zIndex: 201,
      background: t.bg,
      transform: visible ? 'translateX(0)' : 'translateX(100%)',
      transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      overflowY: 'auto',
      borderLeft: `1px solid ${t.border}`,
    },
    closeBtn: {
      position: 'sticky', top: 0, zIndex: 10,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '20px 40px',
      background: t.bg,
      borderBottom: `1px solid ${t.border}`,
    },
    hero: {
      height: 320,
      background: `linear-gradient(135deg, ${project.color}18, ${project.color}08)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative',
      opacity: contentVisible ? 1 : 0,
      transform: contentVisible ? 'translateY(0)' : 'translateY(12px)',
      transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
    },
    body: {
      padding: '48px 40px 80px',
      opacity: contentVisible ? 1 : 0,
      transform: contentVisible ? 'translateY(0)' : 'translateY(16px)',
      transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
    },
  };

  return (
    <>
      <div style={s.backdrop} onClick={handleClose}></div>
      <div style={s.panel} ref={scrollRef}>
        {/* Sticky header */}
        <div style={s.closeBtn}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: project.color,
            }}></div>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12, color: t.textMuted,
              letterSpacing: '0.04em',
            }}>{project.id.toUpperCase()}</span>
          </div>
          <button onClick={handleClose} style={{
            background: 'none', border: `1px solid ${t.border}`,
            borderRadius: 8, width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: t.textMuted, fontSize: 18,
            fontFamily: "'JetBrains Mono', monospace",
            transition: 'all 0.2s ease',
          }}>×</button>
        </div>

        {/* Hero image area */}
        <div style={s.hero}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12, color: t.textMuted, textAlign: 'center',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}>
            <span style={{ fontSize: 40, opacity: 0.25 }}>◻</span>
            <span>{project.id}_hero.png</span>
            <span style={{ fontSize: 10, opacity: 0.5 }}>1400 × 800 recommended</span>
          </div>
        </div>

        {/* Content body */}
        <div style={s.body}>
          {/* Title + meta */}
          <div style={{ marginBottom: 40 }}>
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 36, fontWeight: 700, color: t.text,
              letterSpacing: '-0.02em', marginBottom: 12,
            }}>{project.title}</h1>
            <p style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 18, lineHeight: 1.6, color: t.textMuted,
              marginBottom: 24,
            }}>{detail.summary}</p>

            {/* Meta row */}
            <div style={{
              display: 'flex', gap: 32,
              padding: '20px 0',
              borderTop: `1px solid ${t.border}`,
              borderBottom: `1px solid ${t.border}`,
            }}>
              <div>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10, color: t.textMuted,
                  textTransform: 'uppercase', letterSpacing: '0.1em',
                  marginBottom: 6,
                }}>Role</div>
                <div style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 14, fontWeight: 600, color: t.text,
                }}>{detail.role}</div>
              </div>
              <div>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10, color: t.textMuted,
                  textTransform: 'uppercase', letterSpacing: '0.1em',
                  marginBottom: 6,
                }}>Timeline</div>
                <div style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 14, fontWeight: 600, color: t.text,
                }}>{detail.timeline}</div>
              </div>
              <div>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10, color: t.textMuted,
                  textTransform: 'uppercase', letterSpacing: '0.1em',
                  marginBottom: 6,
                }}>Stack</div>
                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                  {project.tags.map(tag => (
                    <span key={tag} style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 10, padding: '3px 8px',
                      background: t.tagBg, color: t.tagText,
                      borderRadius: 4,
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Narrative sections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 36, marginBottom: 48 }}>
            {detail.sections.map((sec, i) => (
              <div key={i}>
                <h3 style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11, fontWeight: 500,
                  color: t.accent,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: 12,
                }}>{'> '}{sec.heading}</h3>
                <p style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 15, lineHeight: 1.8, color: t.text,
                }}>{sec.text}</p>
              </div>
            ))}
          </div>

          {/* Key features */}
          <div style={{ marginBottom: 48 }}>
            <h3 style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11, fontWeight: 500,
              color: t.accent,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: 16,
            }}>{'> '}Key highlights</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {detail.features.map((f, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 12, alignItems: 'flex-start',
                }}>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11, color: t.accent,
                    marginTop: 3, flexShrink: 0,
                  }}>—</span>
                  <span style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 14, lineHeight: 1.6, color: t.text,
                  }}>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery placeholders */}
          <div>
            <h3 style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11, fontWeight: 500,
              color: t.accent,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: 16,
            }}>{'> '}Gallery</h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: detail.gallery.length === 3 ? '1fr 1fr 1fr' : '1fr 1fr',
              gap: 12,
            }}>
              {detail.gallery.map((img, i) => (
                <div key={i} style={{
                  gridColumn: (i === 0 && detail.gallery.length === 3) ? 'span 2' : 'span 1',
                  height: i === 0 ? 200 : 160,
                  borderRadius: 8,
                  background: `linear-gradient(135deg, ${project.color}10, ${project.color}05)`,
                  border: `1px dashed ${t.border}`,
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: 6,
                }}>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11, color: t.textMuted,
                  }}>◻ {img}</span>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 9, color: t.textMuted, opacity: 0.5,
                  }}>drop image here</span>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {project.links.length > 0 && (
            <div style={{
              display: 'flex', gap: 12, marginTop: 40,
              paddingTop: 24, borderTop: `1px solid ${t.border}`,
            }}>
              {project.links.map(l => (
                <a key={l.label} href={l.url} target="_blank" rel="noopener" style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13, fontWeight: 500,
                  padding: '12px 24px',
                  background: t.text,
                  color: t.bg,
                  borderRadius: 8,
                  textDecoration: 'none',
                  letterSpacing: '0.03em',
                  transition: 'opacity 0.2s ease',
                }}>{l.label} →</a>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

window.ProjectDetailOverlay = ProjectDetailOverlay;