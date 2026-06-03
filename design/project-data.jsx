// Extended project data with detail content
const PROJECT_DETAIL_DATA = {
  casmium: {
    role: 'Co-Founder & Lead Engineer',
    timeline: '2023 — Present',
    summary: 'A full-stack sports analytics platform that digitizes youth baseball data collection and delivers actionable coaching insights.',
    sections: [
      {
        heading: 'The Problem',
        text: 'Youth sports coaches rely on manual stat-keeping — clipboards, spreadsheets, memory. Data is lost, inconsistent, and impossible to trend over a season. Players miss development opportunities because coaches can\'t see patterns.',
      },
      {
        heading: 'The Solution',
        text: 'Casmium replaces the clipboard with a mobile-first platform. Coaches tap through at-bats in real time, and the system handles the rest — cloud sync, performance trends, team analytics, and parent-facing reports. We also shipped Velo Tracker, a standalone product that measures throw velocity using only the smartphone camera and on-device computer vision.',
      },
      {
        heading: 'My Role',
        text: 'I co-founded the company, designed the system architecture, and built the iOS app and computer vision pipeline from scratch. I led technical strategy, user research with coaches, and shipped both products to the App Store and Play Store.',
      },
    ],
    features: [
      'On-device CV for velocity measurement — no external sensors',
      'Real-time stat entry with offline-first sync',
      'Cloud analytics dashboard for coaches and parents',
      'Shipped to App Store and Play Store',
    ],
    gallery: ['casmium_app.png', 'casmium_dashboard.png', 'casmium_velo.png'],
  },
  sensoryscape: {
    role: 'Research Developer',
    timeline: '2024 — Present',
    summary: 'AI-powered assistive navigation for visually impaired patients, using LiDAR and computer vision to provide real-time spatial awareness.',
    sections: [
      {
        heading: 'The Problem',
        text: 'Visually impaired individuals face significant challenges navigating unfamiliar or dynamic spaces — hospital corridors, crowded lobbies, construction zones. Existing aids like canes and guide dogs have limited ability to communicate spatial context.',
      },
      {
        heading: 'The Solution',
        text: 'SensoryScape uses iPhone LiDAR and computer vision to build a real-time spatial model of the user\'s environment. The system delivers audio and haptic cues through AirPods and Apple Watch, guiding users around obstacles and through complex spaces without requiring line-of-sight or prior mapping.',
      },
      {
        heading: 'My Role',
        text: 'I designed and built the core sensing and guidance pipeline — LiDAR point cloud processing, obstacle detection, path planning, and the multi-device output system. I also led user testing sessions at UI Hospitals & Clinics.',
      },
    ],
    features: [
      'LiDAR point cloud processing at 30fps on-device',
      'Multi-modal feedback via AirPods + Apple Watch haptics',
      'Tested with visually impaired patients at UI Hospitals',
      'Published as Master\'s thesis',
    ],
    gallery: ['sensoryscape_lidar.png', 'sensoryscape_app.png', 'sensoryscape_testing.png'],
  },
  shards: {
    role: 'Full-Stack Developer',
    timeline: 'Fall 2024',
    summary: 'A collaborative multiplayer adventure game built to practice Agile development at scale.',
    sections: [
      {
        heading: 'The Project',
        text: 'Shards of the Grids is a multiplayer, grid-based adventure game built as a large-team software engineering project. The game features real-time multiplayer, inventory systems, combat mechanics, and procedurally generated environments.',
      },
      {
        heading: 'Process',
        text: 'The team operated in two-week Agile sprints with full ceremonies — standups, retrospectives, sprint planning, and code review. We used GitHub Projects for tracking, maintained CI/CD pipelines, and practiced trunk-based development.',
      },
      {
        heading: 'My Contribution',
        text: 'I worked across the stack — Rails backend for game state and multiplayer sync, frontend rendering for the grid system, and gameplay logic. I also helped establish team workflows and mentored newer developers on Git and Rails patterns.',
      },
    ],
    features: [
      'Real-time multiplayer via WebSockets',
      'Procedurally generated grid environments',
      'Full Agile lifecycle with 8-person team',
      'CI/CD with automated testing',
    ],
    gallery: ['shards_gameplay.png', 'shards_map.png'],
  },
  bikebuddy: {
    role: 'Lead Engineer — Senior Design',
    timeline: 'Spring 2025',
    summary: 'An embedded system combining Raspberry Pi, real-time CV, and LLM analysis to keep young cyclists safe.',
    sections: [
      {
        heading: 'The Problem',
        text: 'Child cyclists are among the most vulnerable road users, often unaware of approaching vehicles, changing road conditions, or blind spots. Parents have no way to provide real-time safety guidance when they\'re not riding alongside.',
      },
      {
        heading: 'The Solution',
        text: 'BikeBuddy mounts a Raspberry Pi with cameras on the bike and runs real-time object detection to identify nearby vehicles, pedestrians, and hazards. An LLM backend interprets the scene context and delivers clear, age-appropriate voice alerts to the rider.',
      },
      {
        heading: 'My Role',
        text: 'I led the team through design, prototyping, and testing. I built the CV detection pipeline, integrated the LLM for contextual alerts, and designed the embedded hardware mounting system. I managed sprint planning and stakeholder demos.',
      },
    ],
    features: [
      'Real-time object detection on Raspberry Pi',
      'LLM-powered contextual safety alerts',
      'Custom 3D-printed bike mount hardware',
      'Tested with child riders in controlled environments',
    ],
    gallery: ['bikebuddy_device.png', 'bikebuddy_detection.png'],
  },
  poker: {
    role: 'Lead Developer',
    timeline: 'Spring 2025',
    summary: 'A wearable AI system that teaches poker strategy in real time through camera-based card detection and LLM reasoning.',
    sections: [
      {
        heading: 'The Concept',
        text: 'New poker players struggle to learn strategy in live games — the pace is fast, the rules are complex, and there\'s no way to get advice without disrupting play. We built a wearable that watches the game and coaches the player silently.',
      },
      {
        heading: 'How It Works',
        text: 'A camera mounted on glasses detects cards and chips using a custom-trained object detection model. The system sends the game state to an LLM backend, which reasons about optimal strategy and delivers guidance through a companion mobile app in real time.',
      },
      {
        heading: 'My Contribution',
        text: 'I built the object detection pipeline, trained the card/chip recognition model, and designed the system architecture connecting the wearable camera to the LLM backend and mobile frontend.',
      },
    ],
    features: [
      'Custom-trained card and chip detection model',
      'Real-time game state extraction from video',
      'LLM-powered strategy reasoning and advice',
      'Companion mobile app for silent coaching',
    ],
    gallery: ['poker_glasses.png', 'poker_app.png'],
  },
  ultrasound: {
    role: 'ML Researcher',
    timeline: '2024',
    summary: 'A deep learning approach to reducing noise in medical ultrasound images while preserving diagnostic detail.',
    sections: [
      {
        heading: 'The Challenge',
        text: 'Ultrasound imaging is noisy by nature — speckle noise from tissue interference, hardware variability between machines, and patient-specific factors all degrade image quality. This noise can obscure critical structures and reduce diagnostic confidence.',
      },
      {
        heading: 'The Approach',
        text: 'I trained a deep learning denoising model on paired noisy/clean ultrasound data, using a modified U-Net architecture with perceptual loss to preserve biological structures while removing noise. The model generalizes across different ultrasound machines and body regions.',
      },
      {
        heading: 'Results',
        text: 'The model significantly improves diagnostic clarity — reducing speckle noise while preserving edges, boundaries, and tissue texture that clinicians rely on. Inference runs fast enough for near-real-time clinical use.',
      },
    ],
    features: [
      'Modified U-Net with perceptual loss',
      'Generalizes across machines and body regions',
      'Preserves diagnostic structures while denoising',
      'Near-real-time inference speed',
    ],
    gallery: ['ultrasound_before.png', 'ultrasound_after.png', 'ultrasound_model.png'],
  },
};

window.PROJECT_DETAIL_DATA = PROJECT_DETAIL_DATA;