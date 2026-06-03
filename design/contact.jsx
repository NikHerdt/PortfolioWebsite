function ContactSection({ theme }) {
  const t = THEMES[theme];
  const isDark = theme === 'dark';
  const isEditorial = theme === 'editorial';

  const contacts = [
    { icon: '✉', label: 'herdtnikhil@gmail.com', href: 'mailto:herdtnikhil@gmail.com' },
    { icon: '◎', label: 'LinkedIn', href: 'https://linkedin.com/in/nikhil-herdt' },
    { icon: '⬡', label: 'GitHub', href: 'https://github.com/nikhilherdt' },
  ];

  return (
    <section id="contact" style={{
      padding: '120px 48px',
      background: isDark ? t.bgAlt : (isEditorial ? t.bgAlt : t.bgAlt),
    }}>
      <div style={{
        maxWidth: 720, margin: '0 auto', textAlign: 'center',
      }}>
        <SectionLabel theme={theme} text="// contact" />
        <h2 style={{
          fontFamily: isEditorial ? "'Playfair Display', serif" : "'Space Grotesk', sans-serif",
          fontSize: isEditorial ? 48 : 36,
          fontWeight: 700,
          color: isEditorial && !isDark ? '#f5f0eb' : t.text,
          marginTop: 12,
          marginBottom: 16,
          letterSpacing: '-0.02em',
        }}>Let's connect</h2>
        <p style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 17,
          lineHeight: 1.7,
          color: isDark ? t.textMuted : (isEditorial ? 'rgba(255,255,255,0.6)' : t.textMuted),
          marginBottom: 48,
          maxWidth: 480,
          margin: '0 auto 48px',
        }}>
          I'm open to new opportunities, research collaborations, and interesting conversations.
        </p>
        <div style={{
          display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap',
        }}>
          {contacts.map(c => (
            <ContactLink key={c.label} contact={c} theme={theme} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactLink({ contact: c, theme }) {
  const t = THEMES[theme];
  const isDark = theme === 'dark';
  const isEditorial = theme === 'editorial';
  const [hovered, setHovered] = React.useState(false);

  const isInvertedBg = isEditorial; // editorial contact is on dark bg

  return (
    <a
      href={c.href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 13,
        padding: '14px 28px',
        background: hovered
          ? (isDark ? 'rgba(94,234,212,0.1)' : (isInvertedBg ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.04)'))
          : 'transparent',
        color: isDark ? t.accent : (isInvertedBg ? '#f5f0eb' : t.text),
        border: `1px solid ${isDark ? (hovered ? t.accent : t.border) : (isInvertedBg ? 'rgba(255,255,255,0.15)' : t.border)}`,
        borderRadius: isEditorial ? 0 : 8,
        textDecoration: 'none',
        letterSpacing: '0.03em',
        transition: 'all 0.25s ease',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <span style={{ fontSize: 15 }}>{c.icon}</span>
      {c.label}
    </a>
  );
}

// ─── Footer ────────────────────────────────────────
function Footer({ theme }) {
  const t = THEMES[theme];
  const isDark = theme === 'dark';
  const isEditorial = theme === 'editorial';

  return (
    <footer style={{
      padding: '32px 48px',
      borderTop: `1px solid ${isDark ? t.border : (isEditorial ? 'rgba(255,255,255,0.08)' : t.border)}`,
      background: isDark ? t.bg : (isEditorial ? t.bgAlt : t.bg),
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          color: isDark ? t.textMuted : (isEditorial ? 'rgba(255,255,255,0.3)' : t.textMuted),
        }}>© 2026 Nikhil Herdt</span>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          color: isDark ? t.textMuted : (isEditorial ? 'rgba(255,255,255,0.3)' : t.textMuted),
        }}>Built with care</span>
      </div>
    </footer>
  );
}

window.ContactSection = ContactSection;
window.Footer = Footer;