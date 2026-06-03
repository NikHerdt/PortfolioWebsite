function NavBar({ theme, activeSection }) {
  const t = THEMES[theme];
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? t.navBg : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? `1px solid ${t.border}` : '1px solid transparent',
      transition: 'all 0.3s ease',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '0 48px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <a href="#home" style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 15, fontWeight: 700, color: t.text,
          textDecoration: 'none', letterSpacing: '-0.02em',
        }}>nh.</a>
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {links.map(l => (
            <a key={l.href} href={l.href} style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12, fontWeight: 500,
              color: activeSection === l.href.slice(1) ? t.accent : t.textMuted,
              textDecoration: 'none', letterSpacing: '0.06em',
              textTransform: 'uppercase',
              transition: 'color 0.2s ease',
            }}>{l.label}</a>
          ))}
        </div>
      </div>
    </nav>
  );
}

// ─── About Section ─────────────────────────────────
function AboutSection({ theme }) {
  const t = THEMES[theme];

  return (
    <section id="about" style={{
      padding: '120px 48px',
      background: t.bgAlt,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel theme={theme} text="// about" />
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: 64,
          marginTop: 48,
        }}>
          <div>
            <p style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 18, lineHeight: 1.75, color: t.text,
            }}>
              I'm an Applied AI Engineer who builds real-time intelligent systems —
              from on-device computer vision to LLM-powered products. I co-founded
              <strong> Casmium</strong>, where I architected a full-stack AI platform
              for youth sports, and I work as a Research Developer at
              <strong> UI Hospitals & Clinics</strong>, building LiDAR-based assistive
              tech for visually impaired patients.
            </p>
            <p style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 18, lineHeight: 1.75, color: t.textMuted,
              marginTop: 20,
            }}>
              I'm at my best translating user needs and research constraints into
              clear system design and shipped products — taking projects end-to-end
              from problem framing through deployment.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11, color: t.textMuted,
                textTransform: 'uppercase', letterSpacing: '0.1em',
                marginBottom: 8,
              }}>Education</div>
              <div style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 15, color: t.text, lineHeight: 1.6,
              }}>
                <strong>M.S. Electrical & Computer Engineering</strong><br />
                University of Iowa
              </div>
              <div style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 15, color: t.textMuted, lineHeight: 1.6,
                marginTop: 8,
              }}>
                <strong>B.S. Biomedical Engineering</strong><br />
                University of Iowa
              </div>
            </div>
            <div>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11, color: t.textMuted,
                textTransform: 'uppercase', letterSpacing: '0.1em',
                marginBottom: 8,
              }}>Resume</div>
              <a href="#" style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12, color: t.accent,
                textDecoration: 'none',
              }}>Download PDF →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Skills Section ────────────────────────────────
function SkillsSection({ theme }) {
  const t = THEMES[theme];

  const skillGroups = [
    { label: 'AI & Intelligent Systems', items: ['Computer Vision', 'Object Detection', 'Machine Learning', 'Sensor Fusion', 'Real-Time Inference', 'LLM Integration'] },
    { label: 'Systems & Software', items: ['iOS Development', 'Embedded Systems', 'Cloud Services', 'API Design', 'Real-Time & Distributed Systems'] },
    { label: 'Data & Analytics', items: ['Predictive Modeling', 'Data Pipelines', 'Dashboard & Visualization', 'Model Deployment'] },
    { label: 'Product & Leadership', items: ['Problem Framing', 'Technical Strategy', 'System Ownership', 'Stakeholder Communication', 'Agile & Prototyping'] },
  ];

  return (
    <section style={{
      padding: '80px 48px 120px',
      background: t.bgAlt,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 32,
        }}>
          {skillGroups.map(group => (
            <div key={group.label}>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11, color: t.accent,
                textTransform: 'uppercase', letterSpacing: '0.1em',
                marginBottom: 16,
              }}>{'> '}{group.label}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {group.items.map(skill => (
                  <span key={skill} style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 12,
                    padding: '6px 12px',
                    background: t.tagBg,
                    color: t.tagText,
                    borderRadius: 6,
                  }}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Experience Section ────────────────────────────
function ExperienceSection({ theme, onSelectProject }) {
  const t = THEMES[theme];

  const roles = [
    {
      company: 'Casmium, LLC',
      role: 'Co-Founder',
      period: '08/2020 — Present',
      summary: 'Founded and built an AI-powered analytics platform that digitized youth sports data collection, analyzed performance in the cloud, and delivered actionable coaching insights.',
      bullets: [
        'Architected a full-stack AI platform spanning iOS apps, cloud services, and web tooling across multiple products.',
        'Led development of Velo Tracker — on-device computer vision for real-time baseball throw velocity measurement.',
        'Designed scalable cloud backends (Google Cloud) for data ingestion, processing, and analytics.',
        'Served as technical decision-maker, translating user needs into engineering trade-offs and system designs.',
      ],
      projectId: 'casmium',
    },
    {
      company: 'UI Hospitals & Clinics',
      role: 'Research Developer',
      period: '05/2023 — 05/2026',
      summary: 'Developed AI-driven assistive technology for vision-impaired patients navigating dynamic spaces, delivering real-time guidance via consumer devices.',
      bullets: [
        'Built a LiDAR- and computer-vision–based navigation system converting spatial data into real-time audio and haptic feedback.',
        'Integrated iPhone, Apple Watch, AirPods, Arduino, and Raspberry Pi into a single real-time system.',
        'Applied sensor fusion to improve obstacle detection in dynamic indoor environments.',
        'Worked directly with clinicians to translate patient safety constraints into system requirements.',
      ],
      projectId: 'sensoryscape',
    },
    {
      company: 'MNX Global Logistics',
      role: 'Business Intelligence Intern',
      period: '02/2022 — 06/2022',
      summary: 'Applied predictive modeling to improve operational planning in enterprise logistics.',
      bullets: [
        'Built forecasting models to predict shipment volumes, enabling proactive capacity planning.',
        'Integrated model outputs into Power BI dashboards for operations and leadership teams.',
        'Deployed models compatible with existing enterprise data pipelines and reporting workflows.',
      ],
      projectId: null,
    },
  ];

  return (
    <section id="experience" style={{
      padding: '120px 48px',
      background: t.bg,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel theme={theme} text="// experience" />
        <h2 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 36, fontWeight: 700, color: t.text,
          marginTop: 12, marginBottom: 48,
          letterSpacing: '-0.02em',
        }}>Work History</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {roles.map((r, i) => (
            <ExperienceCard key={i} role={r} theme={theme} index={i}
              onViewProject={r.projectId ? () => onSelectProject(r.projectId) : null} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ role: r, theme, index, onViewProject }) {
  const t = THEMES[theme];
  const [expanded, setExpanded] = React.useState(index === 0);

  return (
    <div style={{
      borderBottom: `1px solid ${t.border}`,
      borderTop: index === 0 ? `1px solid ${t.border}` : 'none',
    }}>
      <div
        onClick={() => setExpanded(!expanded)}
        style={{
          padding: '28px 0',
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          alignItems: 'center',
          gap: 24,
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, flexWrap: 'wrap' }}>
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 22, fontWeight: 700, color: t.text,
          }}>{r.role}</h3>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 13, color: t.textMuted,
          }}>@ {r.company}</span>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11, color: t.textMuted, opacity: 0.6,
          }}>{r.period}</span>
        </div>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 18, color: t.textMuted,
          transform: expanded ? 'rotate(45deg)' : 'rotate(0)',
          transition: 'transform 0.3s ease',
        }}>+</span>
      </div>
      {expanded && (
        <div style={{
          padding: '0 0 32px 0',
          animation: 'fadeIn 0.3s ease',
        }}>
          <p style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 15, lineHeight: 1.7, color: t.textMuted,
            marginBottom: 20, maxWidth: 720,
          }}>{r.summary}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
            {r.bullets.map((b, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11, color: t.accent, marginTop: 3, flexShrink: 0,
                }}>—</span>
                <span style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 14, lineHeight: 1.65, color: t.text,
                }}>{b}</span>
              </div>
            ))}
          </div>
          {onViewProject && (
            <button onClick={(e) => { e.stopPropagation(); onViewProject(); }} style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12, fontWeight: 500,
              padding: '10px 20px',
              background: 'transparent',
              color: t.accent,
              border: `1px solid ${t.border}`,
              borderRadius: 6,
              cursor: 'pointer',
              letterSpacing: '0.03em',
              transition: 'all 0.2s ease',
            }}>View project details →</button>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Section Label ─────────────────────────────────
function SectionLabel({ theme, text }) {
  const t = THEMES[theme];
  return (
    <div style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 12,
      color: t.accent,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
    }}>{text}</div>
  );
}

window.NavBar = NavBar;
window.AboutSection = AboutSection;
window.SkillsSection = SkillsSection;
window.ExperienceSection = ExperienceSection;
window.SectionLabel = SectionLabel;