const PROJECT_DATA = [
  {
    id: 'casmium',
    title: 'Casmium',
    desc: 'Full-stack AI platform for youth sports — mobile data collection, cloud analytics, and Velo Tracker for on-device throw velocity measurement via computer vision.',
    tags: ['Computer Vision', 'iOS', 'Cloud', 'Startup'],
    links: [{ label: 'Website', url: 'https://casmium.com' }],
    color: '#3b82f6',
  },
  {
    id: 'sensoryscape',
    title: 'SensoryScape',
    desc: 'LiDAR- and vision-based assistive navigation for visually impaired patients. Real-time spatial perception converted to audio and haptic feedback across consumer and embedded hardware.',
    tags: ['LiDAR', 'Sensor Fusion', 'Accessibility', 'Swift'],
    links: [{ label: 'Project', url: '#' }, { label: 'Thesis', url: '#' }],
    color: '#8b5cf6',
  },
  {
    id: 'bikebuddy',
    title: 'AI Cycling Safety',
    desc: 'Multi-camera AI system using object detection and LLMs to alert child cyclists through real-time auditory and haptic feedback, enhancing hazard awareness.',
    tags: ['Raspberry Pi', 'Object Detection', 'LLM', 'IoT'],
    links: [{ label: 'Source', url: '#' }],
    color: '#22c55e',
  },
  {
    id: 'poker',
    title: 'Wearable Poker Assistant',
    desc: 'Wearable AI with camera-based card/chip detection and LLM-powered strategy reasoning, delivering real-time coaching through a companion mobile app.',
    tags: ['Wearable', 'Object Detection', 'LLM', 'Mobile'],
    links: [{ label: 'Source', url: '#' }],
    color: '#f59e0b',
  },
  {
    id: 'ultrasound',
    title: 'Ultrasound Denoising AI',
    desc: 'Deep learning model to reduce noise in medical ultrasound images, improving diagnostic clarity while preserving critical biological structures.',
    tags: ['Deep Learning', 'Medical Imaging', 'Python'],
    links: [{ label: 'Source', url: '#' }],
    color: '#06b6d4',
  },
  {
    id: 'shards',
    title: 'Shards of the Grids',
    desc: 'Multiplayer grid-based adventure game built with Ruby on Rails. Full Agile lifecycle with sprint planning and collaborative development across an 8-person team.',
    tags: ['Ruby on Rails', 'Agile', 'Full-Stack'],
    links: [{ label: 'Source', url: '#' }],
    color: '#ef4444',
  },
];

// ─── Bento Layout (primary) ────────────────────────
function ProjectBento({ theme, onSelect }) {
  const t = THEMES[theme];
  // First two large, rest smaller
  const sizes = ['span2', 'span2', 'span1', 'span1', 'span1', 'span1'];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 16,
    }}>
      {PROJECT_DATA.map((p, i) => {
        const isLarge = sizes[i] === 'span2';
        return (
          <BentoCard key={p.id} project={p} isLarge={isLarge} theme={theme}
            onClick={() => onSelect(p.id)} />
        );
      })}
    </div>
  );
}

function BentoCard({ project: p, isLarge, theme, onClick }) {
  const t = THEMES[theme];
  const [hovered, setHovered] = React.useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        gridColumn: isLarge ? 'span 2' : 'span 1',
        background: t.cardBg,
        borderRadius: 12,
        border: `1px solid ${hovered ? t.accent : t.border}`,
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        position: 'relative',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hovered ? '0 12px 32px rgba(0,0,0,0.07)' : 'none',
      }}
    >
      <div style={{
        height: isLarge ? 220 : 150,
        background: `linear-gradient(135deg, ${p.color}12, ${p.color}06)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderBottom: `1px solid ${t.border}`,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11, color: t.textMuted, textAlign: 'center',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        }}>
          <span style={{ fontSize: 24, opacity: 0.3 }}>◻</span>
          <span>{p.id}_cover.png</span>
        </div>
        {/* Hover accent bar */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
          background: hovered ? p.color : 'transparent',
          transition: 'background 0.3s ease',
        }}></div>
      </div>
      <div style={{ padding: isLarge ? '20px 24px 24px' : '16px 18px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <div style={{
            width: 8, height: 8, borderRadius: '50%',
            background: p.color, flexShrink: 0,
          }}></div>
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: isLarge ? 18 : 15, fontWeight: 700, color: t.text,
          }}>{p.title}</h3>
        </div>
        {isLarge && <p style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 13, lineHeight: 1.6, color: t.textMuted,
          marginBottom: 12,
        }}>{p.desc}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {p.tags.slice(0, isLarge ? 4 : 2).map(tag => (
            <span key={tag} style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10, padding: '3px 7px',
              background: t.tagBg, color: t.tagText,
              borderRadius: 4,
            }}>{tag}</span>
          ))}
        </div>
        {/* View prompt on hover */}
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11, color: t.accent,
          marginTop: 12,
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(4px)',
          transition: 'all 0.25s ease',
        }}>View details →</div>
      </div>
    </div>
  );
}

// ─── Projects Section Wrapper ──────────────────────
function ProjectsSection({ theme, onSelect }) {
  const t = THEMES[theme];

  return (
    <section id="projects" style={{
      padding: '120px 48px',
      background: t.bgAlt,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel theme={theme} text="// projects" />
        <h2 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 36, fontWeight: 700, color: t.text,
          marginTop: 12, marginBottom: 48,
          letterSpacing: '-0.02em',
        }}>Selected Projects</h2>
        <ProjectBento theme={theme} onSelect={onSelect} />
      </div>
    </section>
  );
}

window.PROJECT_DATA = PROJECT_DATA;
window.ProjectsSection = ProjectsSection;