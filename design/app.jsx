const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "minimal",
  "projectLayout": "bento"
}/*EDITMODE-END*/;

function App() {
  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const theme = tw.theme;
  const themeData = THEMES[theme];

  // Selected project for detail overlay
  const [selectedProject, setSelectedProject] = React.useState(null);

  // Track active section for nav highlight
  const [activeSection, setActiveSection] = React.useState('home');
  React.useEffect(() => {
    const sections = ['home', 'about', 'experience', 'projects', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Scroll-reveal animation — delayed to let React paint first
  React.useEffect(() => {
    const timer = setTimeout(() => {
      const els = document.querySelectorAll('.reveal-on-scroll');
      if (!els.length) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(e => {
            if (e.isIntersecting) {
              e.target.classList.add('revealed');
              observer.unobserve(e.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
      );
      els.forEach(el => observer.observe(el));
      return () => observer.disconnect();
    }, 100);
    return () => clearTimeout(timer);
  }, [theme]);

  const openProject = (projectId) => {
    const project = PROJECT_DATA.find(p => p.id === projectId);
    const detail = PROJECT_DETAIL_DATA[projectId];
    if (project && detail) {
      setSelectedProject({ project, detail });
    }
  };

  return (
    <div style={{
      background: themeData.bg,
      color: themeData.text,
      minHeight: '100vh',
      transition: 'background 0.4s ease, color 0.4s ease',
    }}>
      <NavBar theme={theme} activeSection={activeSection} />
      <HeroSection theme={theme} />
      <div className="reveal-on-scroll">
        <AboutSection theme={theme} />
      </div>
      <div className="reveal-on-scroll">
        <SkillsSection theme={theme} />
      </div>
      <div className="reveal-on-scroll">
        <ExperienceSection theme={theme} onSelectProject={openProject} />
      </div>
      <div className="reveal-on-scroll">
        <ProjectsSection theme={theme} onSelect={openProject} />
      </div>
      <div className="reveal-on-scroll">
        <ContactSection theme={theme} />
      </div>
      <Footer theme={theme} />

      {/* Project detail overlay */}
      {selectedProject && (
        <ProjectDetailOverlay
          project={selectedProject.project}
          detail={selectedProject.detail}
          theme={theme}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <TweaksPanel>
        <TweakSection label="Theme" />
        <TweakRadio
          label="Vibe"
          value={tw.theme}
          options={['minimal', 'dark', 'editorial']}
          onChange={(v) => setTweak('theme', v)}
        />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);