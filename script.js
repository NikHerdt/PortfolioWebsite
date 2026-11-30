(function () {
  "use strict";

  // --- Project Data ---
  const PROJECTS = {
    casmium: {
      id: 'casmium',
      title: 'Casmium',
      desc: 'Full-stack AI platform for youth sports — mobile data collection, cloud analytics, and Velo Tracker for on-device throw velocity measurement via computer vision.',
      tags: ['Computer Vision', 'iOS', 'Cloud', 'Startup'],
      links: [{ label: 'Website', url: 'https://casmium.com' }],
      color: '#3b82f6',
      coverImage: 'assets/Casmium/playstore-feature.png',
      role: 'Co-Founder & Lead Engineer',
      timeline: '2023 — Present',
      summary: 'A full-stack sports analytics platform that digitizes youth baseball data collection and delivers actionable coaching insights.',
      sections: [
        {
          heading: 'The Problem',
          text: 'Youth sports coaches rely on manual stat-keeping — clipboards, spreadsheets, memory. Data is lost, inconsistent, and impossible to trend over a season. Players miss development opportunities because coaches can\'t see patterns.'
        },
        {
          heading: 'The Solution',
          text: 'Casmium replaces the clipboard with a mobile-first platform. Coaches tap through at-bats in real time, and the system handles the rest — cloud sync, performance trends, team analytics, and parent-facing reports. We also shipped Velo Tracker, a standalone product that measures throw velocity using only the smartphone camera and on-device computer vision.'
        },
        {
          heading: 'My Role',
          text: 'I co-founded the company, designed the system architecture, and built the iOS app and computer vision pipeline from scratch. I led technical strategy, user research with coaches, and shipped both products to the App Store and Play Store.'
        }
      ],
      features: [
        'On-device CV for velocity measurement — no external sensors',
        'Real-time stat entry with offline-first sync',
        'Cloud analytics dashboard for coaches and parents',
        'Shipped to App Store and Play Store'
      ],
      gallery: [
        { type: 'image', src: 'assets/Casmium/playstore-feature.png', alt: 'Casmium app store feature' }
      ]
    },
    sensoryscape: {
      id: 'sensoryscape',
      title: 'SensoryScape',
      desc: 'LiDAR- and vision-based assistive navigation for visually impaired patients. Real-time spatial perception converted to audio and haptic feedback across consumer and embedded hardware.',
      tags: ['LiDAR', 'Sensor Fusion', 'Accessibility', 'Swift'],
      links: [
        { label: 'Published Paper', url: 'https://doi.org/10.1038/s41598-026-73419-5' },
        { label: 'Thesis', url: 'https://doi.org/10.25820/etd.008377' }
      ],
      color: '#8b5cf6',
      coverImage: 'assets/SensoryScape/raysScreenshot.PNG',
      role: 'Research Developer',
      timeline: '2024 — Present',
      summary: 'AI-powered assistive navigation for visually impaired patients, using LiDAR and computer vision to provide real-time spatial awareness.',
      sections: [
        {
          heading: 'The Problem',
          text: 'Visually impaired individuals face significant challenges navigating unfamiliar or dynamic spaces — hospital corridors, crowded lobbies, construction zones. Existing aids like canes and guide dogs have limited ability to communicate spatial context.'
        },
        {
          heading: 'The Solution',
          text: 'SensoryScape uses iPhone LiDAR and computer vision to build a real-time spatial model of the user\'s environment. The system delivers audio and haptic cues through AirPods and Apple Watch, guiding users around obstacles and through complex spaces without requiring line-of-sight or prior mapping.'
        },
        {
          heading: 'My Role',
          text: 'I designed and built the core sensing and guidance pipeline — LiDAR point cloud processing, obstacle detection, path planning, and the multi-device output system. I also led user testing sessions at UI Hospitals & Clinics.'
        }
      ],
      features: [
        'LiDAR point cloud processing at 30fps on-device',
        'Multi-modal feedback via AirPods + Apple Watch haptics',
        'Tested with visually impaired patients at UI Hospitals',
        'Published in Scientific Reports and as a Master\'s thesis'
      ],
      gallery: [
        { type: 'video', src: 'assets/SensoryScape/screenRecording.mp4', alt: 'SensoryScape screen recording' },
        { type: 'video', src: 'assets/SensoryScape/screenRecordingMesh.MP4', alt: 'SensoryScape mesh screen recording' },
        { type: 'image', src: 'assets/SensoryScape/raysScreenshot.PNG', alt: 'SensoryScape rays interface' },
        { type: 'image', src: 'assets/SensoryScape/menu.PNG', alt: 'SensoryScape menu' },
        { type: 'image', src: 'assets/SensoryScape/rayCustomization.PNG', alt: 'SensoryScape ray customization' }
      ]
    },
    bikebuddy: {
      id: 'bikebuddy',
      title: 'AI Cycling Safety (BikeBuddy)',
      desc: 'Multi-camera AI system using object detection and LLMs to alert child cyclists through real-time auditory and haptic feedback, enhancing hazard awareness.',
      tags: ['Raspberry Pi', 'Object Detection', 'LLM', 'IoT'],
      links: [
        { label: 'Source', url: 'https://github.com/adervesh03/BikeBuddy' },
        { label: 'EyeGaze Detector', url: 'https://github.com/NikHerdt/EyeGaze_Detector' }
      ],
      color: '#22c55e',
      coverImage: 'assets/SeniorDesign/DeviceOnBike.jpg',
      role: 'Lead Engineer — Senior Design',
      timeline: 'Spring 2025',
      summary: 'An embedded system combining Raspberry Pi, real-time CV, and LLM analysis to keep young cyclists safe.',
      sections: [
        {
          heading: 'The Problem',
          text: 'Child cyclists are among the most vulnerable road users, often unaware of approaching vehicles, changing road conditions, or blind spots. Parents have no way to provide real-time safety guidance when they\'re not riding alongside.'
        },
        {
          heading: 'The Solution',
          text: 'BikeBuddy mounts a Raspberry Pi with cameras on the bike and runs real-time object detection to identify nearby vehicles, pedestrians, and hazards. An LLM backend interprets the scene context and delivers clear, age-appropriate voice alerts to the rider.'
        },
        {
          heading: 'My Role',
          text: 'I led the team through design, prototyping, and testing. I built the CV detection pipeline, integrated the LLM for contextual alerts, and designed the embedded hardware mounting system. I managed sprint planning and stakeholder demos.'
        },
        {
          heading: 'Evaluating project success: Eye Gaze Detector',
          text: 'To measure whether the system actually improved rider attention and hazard awareness, we built an Eye Gaze Detector for video analysis. The tool uses OpenFace to compute eye gaze vectors, segment videos into quadrants, and determine which quadrant the subject is looking at. By running it on footage of riders using BikeBuddy versus baseline conditions, we could quantify whether alerts led to more time looking at the road and faster reactions to hazards.'
        }
      ],
      features: [
        'Real-time object detection on Raspberry Pi',
        'LLM-powered contextual safety alerts',
        'Custom 3D-printed bike mount hardware',
        'Tested with child riders in controlled environments'
      ],
      gallery: [
        { type: 'video', src: 'assets/SeniorDesign/overlay_video_web.mp4', alt: 'BikeBuddy eye gaze video' },
        { type: 'image', src: 'assets/SeniorDesign/DeviceOnBike.jpg', alt: 'BikeBuddy device mounted on bike' },
        { type: 'image', src: 'assets/SeniorDesign/DeviceOffBike.png', alt: 'BikeBuddy device' },
        { type: 'image', src: 'assets/SeniorDesign/ComputerVisionExample.png', alt: 'Computer vision detection example' },
        { type: 'image', src: 'assets/SeniorDesign/FlowChart.png', alt: 'BikeBuddy system flowchart' }
      ]
    },
    poker: {
      id: 'poker',
      title: 'Wearable Poker Assistant',
      desc: 'Wearable AI with camera-based card/chip detection and LLM-powered strategy reasoning, delivering real-time coaching through a companion mobile app.',
      tags: ['Wearable', 'Object Detection', 'LLM', 'Mobile'],
      links: [{ label: 'Source', url: 'https://github.com/orgs/IoTSpring2025/repositories' }],
      color: '#f59e0b',
      coverImage: 'assets/PokerGlasses/Picture1.jpg',
      role: 'Lead Developer',
      timeline: 'Spring 2025',
      summary: 'A wearable AI system that teaches poker strategy in real time through camera-based card detection and LLM reasoning.',
      sections: [
        {
          heading: 'The Concept',
          text: 'New poker players struggle to learn strategy in live games — the pace is fast, the rules are complex, and there\'s no way to get advice without disrupting play. We built a wearable that watches the game and coaches the player silently.'
        },
        {
          heading: 'How It Works',
          text: 'A camera mounted on glasses detects cards and chips using a custom-trained object detection model. The system sends the game state to an LLM backend, which reasons about optimal strategy and delivers guidance through a companion mobile app in real time.'
        },
        {
          heading: 'My Contribution',
          text: 'I built the object detection pipeline, trained the card/chip recognition model, and designed the system architecture connecting the wearable camera to the LLM backend and mobile frontend.'
        }
      ],
      features: [
        'Custom-trained card and chip detection model',
        'Real-time game state extraction from video',
        'LLM-powered strategy reasoning and advice',
        'Companion mobile app for silent coaching'
      ],
      gallery: [
        { type: 'video', src: 'assets/PokerGlasses/video.mp4', alt: 'Wearable Poker Assistant video' },
        { type: 'image', src: 'assets/PokerGlasses/Picture2.png', alt: 'Wearable Poker Assistant app interface' },
        { type: 'image', src: 'assets/PokerGlasses/Picture1.jpg', alt: 'Wearable Poker Assistant device setup' }
      ]
    },
    ultrasound: {
      id: 'ultrasound',
      title: 'Ultrasound Denoising AI',
      desc: 'Deep learning model to reduce noise in medical ultrasound images, improving diagnostic clarity while preserving critical biological structures.',
      tags: ['Deep Learning', 'Medical Imaging', 'Python'],
      links: [{ label: 'Source', url: 'https://github.com/NikHerdt/ImageResolutionEnhancement' }],
      color: '#06b6d4',
      coverImage: 'assets/Ultrasound/Picture1.png',
      role: 'ML Researcher',
      timeline: '2024',
      summary: 'A deep learning approach to reducing noise in medical ultrasound images while preserving diagnostic detail.',
      sections: [
        {
          heading: 'The Challenge',
          text: 'Ultrasound imaging is noisy by nature — speckle noise from tissue interference, hardware variability between machines, and patient-specific factors all degrade image quality. This noise can obscure critical structures and reduce diagnostic confidence.'
        },
        {
          heading: 'The Approach',
          text: 'I trained a deep learning denoising model on paired noisy/clean ultrasound data, using a modified U-Net architecture with perceptual loss to preserve biological structures while removing noise. The model generalizes across different ultrasound machines and body regions.'
        },
        {
          heading: 'Results',
          text: 'The model significantly improves diagnostic clarity — reducing speckle noise while preserving edges, boundaries, and tissue texture that clinicians rely on. Inference runs fast enough for near-real-time clinical use.'
        }
      ],
      features: [
        'Modified U-Net with perceptual loss',
        'Generalizes across machines and body regions',
        'Preserves diagnostic structures while denoising',
        'Near-real-time inference speed'
      ],
      gallery: [
        { type: 'image', src: 'assets/Ultrasound/Picture1.png', alt: 'Ultrasound imaging denoising result' },
        { type: 'image', src: 'assets/Ultrasound/Picture2.png', alt: 'Ultrasound imaging denoising comparison' }
      ]
    },
    shards: {
      id: 'shards',
      title: 'Shards of the Grids',
      desc: 'Multiplayer grid-based adventure game built with Ruby on Rails. Full Agile lifecycle with sprint planning and collaborative development across an 8-person team.',
      tags: ['Ruby on Rails', 'Agile', 'Full-Stack'],
      links: [{ label: 'Source', url: 'https://github.com/NikHerdt/projectdirectory-selt_2024_team_002' }],
      color: '#ef4444',
      coverImage: 'assets/SELT/Screenshot 2026-03-02 at 2.06.59 PM.png',
      role: 'Full-Stack Developer',
      timeline: 'Fall 2024',
      summary: 'A collaborative multiplayer adventure game built to practice Agile development at scale.',
      sections: [
        {
          heading: 'The Project',
          text: 'Shards of the Grids is a multiplayer, grid-based adventure game built as a large-team software engineering project. The game features real-time multiplayer, inventory systems, combat mechanics, and procedurally generated environments.'
        },
        {
          heading: 'Process',
          text: 'The team operated in two-week Agile sprints with full ceremonies — standups, retrospectives, sprint planning, and code review. We used GitHub Projects for tracking, maintained CI/CD pipelines, and practiced trunk-based development.'
        },
        {
          heading: 'My Contribution',
          text: 'I worked across the stack — Rails backend for game state and multiplayer sync, frontend rendering for the grid system, and gameplay logic. I also helped establish team workflows and mentored newer developers on Git and Rails patterns.'
        }
      ],
      features: [
        'Real-time multiplayer via WebSockets',
        'Procedurally generated grid environments',
        'Full Agile lifecycle with 8-person team',
        'CI/CD with automated testing'
      ],
      gallery: [
        { type: 'video', src: 'assets/SELT/demovideo.mp4', alt: 'Shards of the Grids gameplay demo' },
        { type: 'image', src: 'assets/SELT/Screenshot 2026-03-02 at 2.06.59 PM.png', alt: 'Shards of the Grids game interface' }
      ]
    }
  };

  // --- Mobile Navigation Menu ---
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Navbar Scroll Effect ---
  const navbar = document.getElementById('navbar');
  const hero = document.getElementById('home');
  if (navbar && hero) {
    const handleScroll = () => {
      const heroHeight = hero.offsetHeight;
      if (window.scrollY > heroHeight - 80) {
        navbar.classList.add('visible');
      } else {
        navbar.classList.remove('visible');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Run initially
  }

  // --- Intersection Observer for Active Nav Links ---
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  if (navLinks.length && sections.length) {
    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, { threshold: 0.3, rootMargin: '-64px 0px 0px 0px' });

    sections.forEach(section => activeObserver.observe(section));
  }

  // --- Intersection Observer for Scroll Reveal ---
  const revealElements = document.querySelectorAll('.about-section, .skills-section, .experience-section, .projects-section, .contact-section');
  if (revealElements.length) {
    revealElements.forEach(el => el.classList.add('reveal-on-scroll'));

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // --- Experience Accordion ---
  const accordionItems = document.querySelectorAll('.accordion-item');
  if (accordionItems.length) {
    accordionItems.forEach(item => {
      const trigger = item.querySelector('.accordion-trigger');
      trigger.addEventListener('click', () => {
        const isExpanded = item.classList.contains('expanded');
        
        // Collapse all items
        accordionItems.forEach(i => i.classList.remove('expanded'));
        
        // If it wasn't expanded, expand it
        if (!isExpanded) {
          item.classList.add('expanded');
        }
      });
    });
  }

  // --- Project Detail Overlay Logic ---
  const overlay = document.getElementById('project-detail-overlay');
  const closeBtn = document.getElementById('overlay-close');
  const backdrop = document.getElementById('overlay-backdrop');

  const overlayBadgeDot = document.getElementById('overlay-badge-dot');
  const overlayBadgeId = document.getElementById('overlay-badge-id');
  const overlayHero = document.getElementById('overlay-hero');
  const overlayTitle = document.getElementById('overlay-title');
  const overlaySummary = document.getElementById('overlay-summary');
  const overlayRole = document.getElementById('overlay-role');
  const overlayTimeline = document.getElementById('overlay-timeline');
  const overlaySections = document.getElementById('overlay-sections');
  const overlayFeatures = document.getElementById('overlay-features');
  const overlayGallery = document.getElementById('overlay-gallery');
  const overlayGallerySection = document.getElementById('overlay-gallery-section');
  const overlayLinksSection = document.getElementById('overlay-links-section');

  // --- Lightbox Modal Elements ---
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxContent = document.getElementById('lightbox-content');
  const lightboxCaption = document.getElementById('lightbox-caption');

  let currentProjectMedia = []; // Array of media items for the active project
  let currentMediaIndex = 0;    // Index of the currently zoomed media item

  const openProjectDetail = (projectId) => {
    const project = PROJECTS[projectId];
    if (!project) return;

    // Set project data attribute on overlay for styling
    overlay.setAttribute('data-project', projectId);

    // Set badge color and text
    overlayBadgeDot.style.backgroundColor = project.color;
    overlayBadgeId.textContent = project.id.toUpperCase();

    // Set title and summary
    overlayTitle.textContent = project.title;
    overlaySummary.textContent = project.summary;

    // Set role and timeline
    overlayRole.textContent = project.role;
    overlayTimeline.textContent = project.timeline;

    // Build the list of media items for the lightbox
    currentProjectMedia = [];
    
    // Add cover image if it exists
    if (project.coverImage) {
      currentProjectMedia.push({
        type: 'image',
        src: project.coverImage,
        alt: `${project.title} Cover`
      });
    }

    // Add gallery items
    if (project.gallery && project.gallery.length > 0) {
      project.gallery.forEach(item => {
        // Avoid duplicating the cover image if it's already in the gallery
        if (item.src !== project.coverImage) {
          currentProjectMedia.push(item);
        }
      });
    }

    // Set hero media (use first gallery video if exists, otherwise cover image)
    overlayHero.innerHTML = '';
    const firstVideo = project.gallery.find(item => item.type === 'video');
    let heroMediaItem = null;

    if (firstVideo) {
      heroMediaItem = firstVideo;
      const video = document.createElement('video');
      video.className = 'overlay-hero-media';
      video.src = firstVideo.src;
      video.controls = true;
      video.autoplay = false;
      video.preload = 'metadata';
      overlayHero.appendChild(video);
    } else if (project.coverImage) {
      heroMediaItem = { type: 'image', src: project.coverImage, alt: project.title };
      const img = document.createElement('img');
      img.className = 'overlay-hero-media';
      img.src = project.coverImage;
      img.alt = project.title;
      overlayHero.appendChild(img);
    }

    // Make the hero media clickable to open in lightbox
    if (heroMediaItem) {
      overlayHero.style.cursor = 'zoom-in';
      overlayHero.addEventListener('click', () => {
        // Find the index of this media item in our media list
        const index = currentProjectMedia.findIndex(item => item.src === heroMediaItem.src);
        openLightbox(index >= 0 ? index : 0, projectId);
      });
    }

    // Set dynamic sections (Problem, Solution, Role, etc.)
    overlaySections.innerHTML = '';
    project.sections.forEach(sec => {
      const secDiv = document.createElement('div');
      
      const heading = document.createElement('h3');
      heading.className = 'overlay-section-heading';
      heading.textContent = sec.heading;
      
      const text = document.createElement('p');
      text.className = 'overlay-section-text';
      text.innerHTML = sec.text;
      
      secDiv.appendChild(heading);
      secDiv.appendChild(text);
      overlaySections.appendChild(secDiv);
    });

    // Set key features
    overlayFeatures.innerHTML = '';
    project.features.forEach(feat => {
      const li = document.createElement('li');
      li.textContent = feat;
      overlayFeatures.appendChild(li);
    });

    // Set gallery
    overlayGallery.innerHTML = '';
    if (project.gallery && project.gallery.length > 0) {
      overlayGallerySection.style.display = 'block';
      project.gallery.forEach((item, index) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'gallery-item-wrapper';
        wrapper.style.cursor = 'zoom-in';

        if (item.type === 'video') {
          const video = document.createElement('video');
          video.className = 'gallery-item';
          video.src = item.src;
          video.controls = false; // Disable controls in grid to make it clickable
          video.preload = 'metadata';
          wrapper.appendChild(video);
        } else {
          const img = document.createElement('img');
          img.className = 'gallery-item';
          img.src = item.src;
          img.alt = item.alt || project.title;
          wrapper.appendChild(img);
        }

        // Clicking a gallery item opens it in the lightbox
        wrapper.addEventListener('click', (e) => {
          e.preventDefault();
          const mediaIndex = currentProjectMedia.findIndex(m => m.src === item.src);
          openLightbox(mediaIndex >= 0 ? mediaIndex : 0, projectId);
        });

        overlayGallery.appendChild(wrapper);
      });
    } else {
      overlayGallerySection.style.display = 'none';
    }

    // Set links
    overlayLinksSection.innerHTML = '';
    if (project.links && project.links.length > 0) {
      project.links.forEach(link => {
        const a = document.createElement('a');
        a.className = 'btn btn-secondary';
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = link.label;
        overlayLinksSection.appendChild(a);
      });
    }

    // Open overlay
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overlay-open');

    // Update URL hash without jumping
    history.pushState(null, null, `#${projectId}`);
  };

  // --- Lightbox Functions ---
  const openLightbox = (index, projectId) => {
    if (currentProjectMedia.length === 0) return;
    currentMediaIndex = index;

    lightbox.setAttribute('data-project', projectId);
    renderLightboxMedia();

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    
    // Pause any playing videos inside lightbox
    const videos = lightboxContent.querySelectorAll('video');
    videos.forEach(v => v.pause());
    lightboxContent.innerHTML = '';
  };

  const renderLightboxMedia = () => {
    const item = currentProjectMedia[currentMediaIndex];
    if (!item) return;

    lightboxContent.innerHTML = '';

    if (item.type === 'video') {
      const video = document.createElement('video');
      video.src = item.src;
      video.controls = true;
      video.autoplay = true;
      video.preload = 'metadata';
      lightboxContent.appendChild(video);
    } else {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt || 'Project Media';
      lightboxContent.appendChild(img);
    }

    // Set caption and index counter
    const altText = item.alt || 'Project Media';
    lightboxCaption.textContent = `${altText} (${currentMediaIndex + 1} / ${currentProjectMedia.length})`;

    // Toggle nav buttons visibility based on count
    if (currentProjectMedia.length <= 1) {
      lightboxPrev.style.display = 'none';
      lightboxNext.style.display = 'none';
    } else {
      lightboxPrev.style.display = 'flex';
      lightboxNext.style.display = 'flex';
    }
  };

  const navigateLightbox = (direction) => {
    if (currentProjectMedia.length <= 1) return;

    // Pause current video if navigating away
    const videos = lightboxContent.querySelectorAll('video');
    videos.forEach(v => v.pause());

    currentMediaIndex += direction;

    // Loop around
    if (currentMediaIndex < 0) {
      currentMediaIndex = currentProjectMedia.length - 1;
    } else if (currentMediaIndex >= currentProjectMedia.length) {
      currentMediaIndex = 0;
    }

    renderLightboxMedia();
  };

  // Lightbox Event Listeners
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => navigateLightbox(1));

  // Close project details
  const closeProjectDetail = () => {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overlay-open');

    // Pause any playing videos in the overlay
    const videos = overlay.querySelectorAll('video');
    videos.forEach(v => v.pause());

    // Clear URL hash
    history.pushState(null, null, ' ');
  };

  // --- Attach Click Listeners to Bento Cards ---
  const bentoCards = document.querySelectorAll('.bento-card');
  bentoCards.forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-project');
      if (projectId) {
        openProjectDetail(projectId);
      }
    });
  });

  // --- Attach Click Listeners to "View Project Details" Buttons ---
  const viewProjectBtns = document.querySelectorAll('.view-project-btn');
  viewProjectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // Prevent accordion trigger
      const projectId = btn.getAttribute('data-project');
      if (projectId) {
        openProjectDetail(projectId);
      }
    });
  });

  // --- Close Listeners ---
  if (closeBtn) {
    closeBtn.addEventListener('click', closeProjectDetail);
  }
  if (backdrop) {
    backdrop.addEventListener('click', closeProjectDetail);
  }

  // Close on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('open')) {
        closeLightbox();
      } else if (overlay.classList.contains('open')) {
        closeProjectDetail();
      }
    } else if (lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') {
        navigateLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        navigateLightbox(1);
      }
    }
  });

  // --- Handle URL Hash on Load and Change ---
  const handleHash = () => {
    const hash = window.location.hash;
    if (hash) {
      const projectId = hash.substring(1);
      if (PROJECTS[projectId]) {
        openProjectDetail(projectId);
      }
    }
  };

  window.addEventListener('DOMContentLoaded', handleHash);
  window.addEventListener('hashchange', handleHash);

})();
