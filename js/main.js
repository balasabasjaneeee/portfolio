// ==========================================================================
// KIM. — Independent Video Editor & Visual Storyteller
// Controls:
// 1. Interactive 3D C-Curve Scrollable Video Arc (12 Live Playing Videos)
// 2. Interactive 45-Second Showreel Multi-Chapter Player
// 3. Interactive Single-Viewport Selected Projects Studio (6 Clients × 2 Cuts)
// 4. Unified Interactive 4-Phase Process & Collaboration Explorer
// 5. Fullscreen Video Lightbox & One-Click Copy
// ==========================================================================

// Master Data for All 6 Clients (2 Videos Per Client from 1port)
const CLIENT_PROJECTS = [
  {
    num: '01',
    client: 'Dragon Property',
    displayTitle: 'THE ART OF FINDING HOME',
    description:
      'Real estate investment breakdown featuring circular spotlight masking on financial numbers, paired with an aerial neighborhood showcase using smooth sky transitions and clean caption pacing.',
    cuts: [
      {
        label: 'Property Deal Breakdown',
        cutTag: 'Cut 01 of 02',
        poster: 'images/posters/card_1.png',
        previewSrc: 'videos/previews/preview_1.mp4',
        fullSrc: 'videos/dragon property/P1_V1.mp4'
      },
      {
        label: 'Aerial Neighborhood Showcase',
        cutTag: 'Cut 02 of 02',
        poster: 'images/posters/card_2.png',
        previewSrc: 'videos/previews/preview_2.mp4',
        fullSrc: 'videos/dragon property/P3_V2.mp4'
      }
    ]
  },
  {
    num: '02',
    client: 'Woodsman',
    displayTitle: 'THE WARMTH OF HOME',
    description:
      'Atmospheric interior edits showcasing bespoke log burner installations through tactile close-up brickwork shots, warm fire color grading, and high-contrast kinetic typography.',
    cuts: [
      {
        label: 'Hearth & Craft Detail Hook',
        cutTag: 'Cut 01 of 02',
        poster: 'images/posters/card_11.png',
        previewSrc: 'videos/previews/preview_11.mp4',
        fullSrc: 'videos/woodsman/Hook1_House2.mp4'
      },
      {
        label: 'Live Fire Reveal Story',
        cutTag: 'Cut 02 of 02',
        poster: 'images/posters/card_12.png',
        previewSrc: 'videos/previews/preview_12.mp4',
        fullSrc: 'videos/woodsman/Hook1_House3.mp4'
      }
    ]
  },
  {
    num: '03',
    client: 'Dyno Rod',
    displayTitle: 'BEHIND THE WORK',
    description:
      'Commercial service edits combining top-down industrial drone footage and bold orange kinetic titles with a custom animated two-chamber drainage diagram overlay explaining technical service steps.',
    cuts: [
      {
        label: 'Industrial Aerial Hook',
        cutTag: 'Cut 01 of 02',
        poster: 'images/posters/card_3.png',
        previewSrc: 'videos/previews/preview_3.mp4',
        fullSrc: 'videos/dyno rod/H1_Interceptor (3).mp4'
      },
      {
        label: 'Animated Diagram Explainer',
        cutTag: 'Cut 02 of 02',
        poster: 'images/posters/card_4.png',
        previewSrc: 'videos/previews/preview_4.mp4',
        fullSrc: 'videos/dyno rod/Video2.mp4'
      }
    ]
  },
  {
    num: '04',
    client: 'Paradigm',
    displayTitle: 'A DIFFERENT PERSPECTIVE',
    description:
      'Visual storytelling edits featuring a regional drone opener with Picture-in-Picture roof inspection cutaways, alongside an interior loft showcase with tracked 3D wireframe furniture graphics.',
    cuts: [
      {
        label: 'South Wales Drone & PiP',
        cutTag: 'Cut 01 of 02',
        poster: 'images/posters/card_7.png',
        previewSrc: 'videos/previews/preview_7.mp4',
        fullSrc: 'videos/paradigm/H1_Video1.mp4'
      },
      {
        label: '3D Room Wireframe Edit',
        cutTag: 'Cut 02 of 02',
        poster: 'images/posters/card_8.png',
        previewSrc: 'videos/previews/preview_8.mp4',
        fullSrc: 'videos/paradigm/H4_Video2.mp4'
      }
    ]
  },
  {
    num: '05',
    client: 'Next Generation Electrical',
    displayTitle: 'POWERING POSSIBILITIES',
    description:
      'Promotional edits for renewable electrical installations combining close-up dashboard B-roll, glowing green kinetic captions, and rhythmic hardware detail cuts synced to sound accents.',
    cuts: [
      {
        label: 'EV Charge Hook & Motion',
        cutTag: 'Cut 01 of 02',
        poster: 'images/posters/card_5.png',
        previewSrc: 'videos/previews/preview_5.mp4',
        fullSrc: 'videos/next generation electrical/H1_Video1.mp4'
      },
      {
        label: 'Zappi Charger Install Cut',
        cutTag: 'Cut 02 of 02',
        poster: 'images/posters/card_6.png',
        previewSrc: 'videos/previews/preview_6.mp4',
        fullSrc: 'videos/next generation electrical/Video11_1.mp4'
      }
    ]
  },
  {
    num: '06',
    client: 'Phase Contractor',
    displayTitle: 'BUILT FROM THE GROUND UP',
    description:
      'On-site construction edits featuring an energetic outdoor demolition walkthrough hook and a direct-to-camera builder call-to-action with outdoor noise reduction and bold condensed captions.',
    cuts: [
      {
        label: 'Site Demolition Walkthrough',
        cutTag: 'Cut 01 of 02',
        poster: 'images/posters/card_9.png',
        previewSrc: 'videos/previews/preview_9.mp4',
        fullSrc: 'videos/phase contractor/Walkthrough_3.mp4'
      },
      {
        label: 'Builder Authority & CTA',
        cutTag: 'Cut 02 of 02',
        poster: 'images/posters/card_10.png',
        previewSrc: 'videos/previews/preview_10.mp4',
        fullSrc: 'videos/phase contractor/CTA.mp4'
      }
    ]
  }
];

// Flatten all 12 videos for seamless Prev/Next navigation inside the Lightbox
const ALL_REELS = [];
CLIENT_PROJECTS.forEach((proj, cIdx) => {
  proj.cuts.forEach((cut, cutIdx) => {
    ALL_REELS.push({
      clientIdx: cIdx,
      cutIdx: cutIdx,
      client: proj.client,
      displayTitle: proj.displayTitle,
      label: cut.label,
      cutTag: cut.cutTag,
      poster: cut.poster,
      previewSrc: cut.previewSrc,
      fullSrc: cut.fullSrc
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  initFixedNavScrollSpy();
  initScrollableVideoArc();
  initShowreelChapterPlayer();
  initAiTransformShowcases();
  initInteractiveProjectsStudio();
  initUnifiedProcessExplorer();
  initVideoLightbox();
  initCopyButtons();
  initScrollAudioGuard();
});

// --------------------------------------------------------------------------
// 0. Fixed Always-Visible Top Navigation & Scroll-Spy Active Link Highlighting
// --------------------------------------------------------------------------
function initFixedNavScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.center-nav .nav-link'));
  const sectionMap = [
    { id: 'home', href: '#top' },
    { id: 'showreel', href: '#showreel' },
    { id: 'ai-showcase', href: '#ai-showcase' },
    { id: 'work', href: '#work' },
    { id: 'services', href: '#services' },
    { id: 'process', href: '#process' }
  ];

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 180;
    let activeHref = '#top';

    sectionMap.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el && el.offsetTop <= scrollPos) {
        activeHref = sec.href;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === activeHref);
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
}

// --------------------------------------------------------------------------
// 1. Interactive 3D C-Curve Scrollable Video Arc
// --------------------------------------------------------------------------
function initScrollableVideoArc() {
  const viewport = document.getElementById('arc-viewport');
  const cards = Array.from(document.querySelectorAll('.arc-card'));
  const prevBtn = document.getElementById('arc-prev-btn');
  const nextBtn = document.getElementById('arc-next-btn');
  const activeLabel = document.getElementById('arc-active-label');

  if (!viewport || !cards.length) return;

  const total = cards.length;
  let currentOffset = 0;
  let targetOffset = 0;
  let isHovering = false;
  let isDragging = false;
  let dragStartY = 0;
  let dragStartX = 0;
  let dragMoved = false;

  let isHeroVisible = true;

  const heroBgVideo = document.querySelector('.hero-bg-video');

  const playVisibleArcVideos = () => {
    if (heroBgVideo) {
      heroBgVideo.muted = true;
      heroBgVideo.playsInline = true;
      if (isHeroVisible) {
        heroBgVideo.play().catch(() => {});
      } else {
        heroBgVideo.pause();
      }
    }
    cards.forEach((card) => {
      const vid = card.querySelector('video');
      if (!vid) return;
      vid.muted = true;
      vid.playsInline = true;
      if (isHeroVisible) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  };

  playVisibleArcVideos();

  // Pause hero arc videos when scrolled off-screen to prevent mobile/browser lag
  if ('IntersectionObserver' in window) {
    const heroObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isHeroVisible = entry.isIntersecting;
          playVisibleArcVideos();
        });
      },
      { threshold: 0.05 }
    );
    heroObs.observe(viewport);
  }

  function renderArc() {
    if (!isHeroVisible) {
      requestAnimationFrame(renderArc);
      return;
    }
    if (!isHovering && !isDragging) {
      targetOffset += 0.0022;
    }
    currentOffset += (targetOffset - currentOffset) * 0.085;

    const rect = viewport.getBoundingClientRect();
    const isCompact = rect.width < 520;
    const radiusX = Math.min(isCompact ? 145 : 235, rect.width * 0.36);
    const radiusY = Math.min(isCompact ? 150 : 225, rect.height * 0.38);
    const centerX = rect.width * (isCompact ? 0.08 : 0.12);
    const centerY = -8;

    let frontCard = null;
    let maxScale = -1;

    cards.forEach((card, i) => {
      let t = (((i + currentOffset) % total) + total) % total / total;

      const startAngle = -0.22 * Math.PI;
      const endAngle = -1.72 * Math.PI;
      const angle = startAngle + t * (endAngle - startAngle);

      const x = centerX + Math.cos(angle) * radiusX;
      const y = centerY - Math.sin(angle) * radiusY;

      const distFromApex = Math.abs(t - 0.46);
      let scale = 1.08 - Math.pow(distFromApex * 1.75, 1.35);
      scale = Math.max(0.14, Math.min(1.08, scale));

      let opacity = 1;
      if (t < 0.08) opacity = t / 0.08;
      if (t > 0.92) opacity = (1 - t) / 0.08;
      opacity = Math.max(0.15, Math.min(1, opacity));

      const zIndex = Math.round(scale * 100);

      card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(2);
      card.style.zIndex = String(zIndex);

      if (scale > maxScale) {
        maxScale = scale;
        frontCard = card;
      }
    });

    cards.forEach((c) => c.classList.remove('is-front'));
    if (frontCard) {
      frontCard.classList.add('is-front');
      if (activeLabel && isHovering) {
        const client = frontCard.getAttribute('data-client') || '';
        const title = frontCard.getAttribute('data-title') || '';
        activeLabel.textContent = `${client} — ${title}`;
      }
    }

    requestAnimationFrame(renderArc);
  }

  requestAnimationFrame(renderArc);

  viewport.addEventListener(
    'wheel',
    (e) => {
      const onCard = e.target.closest('.arc-card');
      if (window.innerWidth > 1080 && onCard) {
        e.preventDefault();
      }
      const delta = Math.sign(e.deltaY || e.deltaX) * 0.38;
      targetOffset += delta;
    },
    { passive: false }
  );

  viewport.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.arc-controls-bar')) return;
    isDragging = true;
    dragMoved = false;
    dragStartY = e.clientY;
    dragStartX = e.clientX;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dy = e.clientY - dragStartY;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dy) > 4 || Math.abs(dx) > 4) {
      dragMoved = true;
    }
    targetOffset += (dy - dx * 0.5) * 0.008;
    dragStartY = e.clientY;
    dragStartX = e.clientX;
  });

  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  viewport.addEventListener('mouseenter', () => {
    isHovering = true;
  });

  viewport.addEventListener('mouseleave', () => {
    isHovering = false;
    if (activeLabel) {
      activeLabel.textContent = 'Scroll or drag wheel · Click any video to play';
    }
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      targetOffset -= 1;
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      targetOffset += 1;
    });
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      if (dragMoved) return;
      const cIdx = parseInt(card.getAttribute('data-client-idx') || '0', 10);
      const cutIdx = parseInt(card.getAttribute('data-cut-idx') || '0', 10);
      if (typeof window.openReelModal === 'function') {
        window.openReelModal(cIdx * 2 + cutIdx);
      }
    });
  });
}

// --------------------------------------------------------------------------
// 2. Interactive 45-Second Showreel Multi-Chapter Sequence Player
// --------------------------------------------------------------------------
function initShowreelChapterPlayer() {
  const mainVideo = document.getElementById('showreel-main-video');
  const chapterTitle = document.getElementById('reel-chapter-title');
  const timecodeEl = document.getElementById('reel-timecode');
  const playBtn = document.getElementById('showreel-play-btn');
  const rows = Array.from(document.querySelectorAll('.sequence-row'));

  if (!mainVideo || !rows.length) return;

  const formatSec = (s) => {
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  mainVideo.addEventListener('timeupdate', () => {
    if (!timecodeEl) return;
    const cur = formatSec(mainVideo.currentTime || 0);
    const dur = formatSec(mainVideo.duration || 45);
    timecodeEl.textContent = `${cur} / ${dur}`;
  });

  mainVideo.addEventListener('play', () => {
    if (playBtn) playBtn.textContent = '❚❚ Pause Chapter';
  });

  mainVideo.addEventListener('pause', () => {
    if (playBtn) playBtn.textContent = '▶ Play Chapter';
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (mainVideo.paused) {
        mainVideo.play().catch(() => {});
      } else {
        mainVideo.pause();
      }
    });
  }

  rows.forEach((row) => {
    row.addEventListener('click', () => {
      rows.forEach((r) => {
        r.classList.remove('active');
        const ind = r.querySelector('.seq-play-indicator');
        if (ind) ind.textContent = 'Preview →';
      });

      row.classList.add('active');
      const activeInd = row.querySelector('.seq-play-indicator');
      if (activeInd) activeInd.textContent = 'Playing ●';

      const src = row.getAttribute('data-src') || '';
      const poster = row.getAttribute('data-poster') || '';
      const label = row.getAttribute('data-label') || '';

      if (chapterTitle && label) chapterTitle.textContent = label;
      if (poster) mainVideo.poster = poster;
      if (src) {
        mainVideo.src = encodeURI(src);
        mainVideo.currentTime = 0;
        mainVideo.play().catch(() => {});
      }
    });
  });
}

// --------------------------------------------------------------------------
// 2b. AI Visual Transformations — Two Clickable AI Production Tracks:
//     Track 01: [1 Start Frame] -> [3 Best Animations Side-by-Side]
//     Track 02: AI Health & Biological Visual Edits (2 Videos from AI TEST TRIALS)
// --------------------------------------------------------------------------
function initAiTransformShowcases() {
  const aiVideos = document.querySelectorAll('.ai-loop-video');
  const healthVideos = document.querySelectorAll('.ai-health-video');
  const playableCards = document.querySelectorAll('.ai-playable-card');
  const trackCards = Array.from(document.querySelectorAll('.ai-track-card'));
  const panelSpatial = document.getElementById('ai-panel-spatial');
  const panelHealth = document.getElementById('ai-panel-health');
  const secRightTag = document.getElementById('ai-sec-right-tag');
  const mainHeading = document.getElementById('ai-main-heading');
  const mainSubcopy = document.getElementById('ai-main-subcopy');

  // Loop the active middle transformation phase (0.6s -> 4.6s) and stagger start times
  // so all 3 videos in a row never pause on the identical end bed frame!
  aiVideos.forEach((vid, idx) => {
    vid.muted = true;
    vid.playsInline = true;
    const startOffset = 0.6 + (idx % 3) * 0.9;

    vid.addEventListener(
      'loadedmetadata',
      () => {
        if (vid.duration > startOffset + 1) {
          vid.currentTime = startOffset;
        }
      },
      { once: true }
    );

    vid.addEventListener('timeupdate', () => {
      if (vid.duration > 5.2 && vid.currentTime > 4.6) {
        vid.currentTime = 0.6;
        vid.play().catch(() => {});
      }
    });

    vid.play().catch(() => {});
  });

  // Switch between Track 01 (Spatial Room Animations) and Track 02 (AI Health Visuals)
  trackCards.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTrack = btn.getAttribute('data-ai-track') || 'spatial';

      trackCards.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('active', isCurrent);
        b.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });

      if (targetTrack === 'health') {
        if (panelSpatial) panelSpatial.classList.remove('active');
        if (panelHealth) panelHealth.classList.add('active');
        if (secRightTag) secRightTag.textContent = 'AI HEALTH & BIOLOGICAL VISUALS';
        if (mainHeading) {
          mainHeading.innerHTML = 'AI HEALTH &amp; MEDICAL<br><em>VISUAL STORYTELLING.</em>';
        }
        if (mainSubcopy) {
          mainSubcopy.textContent =
            '3D anatomical and microscopic biological visualizations paired with medical authority hooks, kinetic captions, and direct-response storytelling.';
        }

        aiVideos.forEach((v) => v.pause());
        healthVideos.forEach((hv) => {
          hv.muted = true;
          hv.playsInline = true;
          hv.play().catch(() => {});
        });
      } else {
        if (panelHealth) panelHealth.classList.remove('active');
        if (panelSpatial) panelSpatial.classList.add('active');
        if (secRightTag) secRightTag.textContent = 'START FRAME → 3 BEST ANIMATIONS';
        if (mainHeading) {
          mainHeading.innerHTML = 'BRINGING STATIC SPACES<br><em>INTO MOTION.</em>';
        }
        if (mainSubcopy) {
          mainSubcopy.textContent =
            'Turning a single start frame into three distinct AI room-furnishing animations — from 3D wireframe sketching to full interior transformations.';
        }

        healthVideos.forEach((hv) => hv.pause());
        aiVideos.forEach((v) => v.play().catch(() => {}));
      }
    });
  });

  // Clicking any animation card or AI Health card opens it fullscreen with audio in the Lightbox
  playableCards.forEach((card) => {
    card.addEventListener('click', () => {
      const src = card.getAttribute('data-video-src') || '';
      const client = card.getAttribute('data-client') || 'AI Visual Editing';
      const title = card.getAttribute('data-title') || '';
      const modal = document.getElementById('video-modal');
      const modalVideo = document.getElementById('modal-video');
      const clientLabel = document.getElementById('modal-client');
      const countLabel = document.getElementById('modal-label');

      if (!modal || !modalVideo || !src) return;
      if (clientLabel) clientLabel.textContent = client;
      if (countLabel) countLabel.textContent = title;

      modalVideo.src = encodeURI(src);
      modalVideo.currentTime = 0;
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      modalVideo.play().catch(() => {});
    });
  });
}

// --------------------------------------------------------------------------
// 3. Interactive Single-Viewport Selected Projects Studio (6 Clients × 2 Cuts)
// --------------------------------------------------------------------------
function initInteractiveProjectsStudio() {
  const clientButtons = Array.from(document.querySelectorAll('.client-index-item'));
  const prevClientBtn = document.getElementById('proj-prev-client');
  const nextClientBtn = document.getElementById('proj-next-client');
  const counterEl = document.getElementById('proj-counter');

  const stageClientNum = document.getElementById('stage-client-num');
  const stageBrandName = document.getElementById('stage-brand-name');
  const stageDisplayTitle = document.getElementById('stage-display-title');
  const stageDescription = document.getElementById('stage-description');

  const video1 = document.getElementById('stage-video-1');
  const video2 = document.getElementById('stage-video-2');
  const cut1Label = document.getElementById('stage-cut1-label');
  const cut2Label = document.getElementById('stage-cut2-label');
  const reelCard1 = document.getElementById('stage-reel-1');
  const reelCard2 = document.getElementById('stage-reel-2');

  if (!clientButtons.length || !video1 || !video2) return;

  let activeClientIdx = 0;

  const selectClient = (idx) => {
    activeClientIdx = (idx + CLIENT_PROJECTS.length) % CLIENT_PROJECTS.length;
    const proj = CLIENT_PROJECTS[activeClientIdx];

    clientButtons.forEach((btn, i) => {
      btn.classList.toggle('active', i === activeClientIdx);
    });

    if (counterEl) counterEl.textContent = `${proj.num} / 06`;
    if (stageClientNum) stageClientNum.textContent = `CLIENT ${proj.num}`;
    if (stageBrandName) stageBrandName.textContent = proj.client;
    if (stageDisplayTitle) stageDisplayTitle.textContent = proj.displayTitle;
    if (stageDescription) stageDescription.textContent = proj.description;

    // Load Cut 01 & Cut 02
    const c1 = proj.cuts[0];
    const c2 = proj.cuts[1];

    if (c1) {
      video1.poster = c1.poster;
      video1.src = encodeURI(c1.fullSrc);
      video1.muted = true;
      video1.play().catch(() => {});
      if (cut1Label) cut1Label.textContent = c1.label;
    }

    if (c2) {
      video2.poster = c2.poster;
      video2.src = encodeURI(c2.fullSrc);
      video2.muted = true;
      video2.play().catch(() => {});
      if (cut2Label) cut2Label.textContent = c2.label;
    }
  };

  clientButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectClient(idx));
  });

  if (prevClientBtn) {
    prevClientBtn.addEventListener('click', () => selectClient(activeClientIdx - 1));
  }

  if (nextClientBtn) {
    nextClientBtn.addEventListener('click', () => selectClient(activeClientIdx + 1));
  }

  if (reelCard1) {
    reelCard1.addEventListener('click', () => {
      if (typeof window.openReelModal === 'function') {
        window.openReelModal(activeClientIdx * 2);
      }
    });
  }

  if (reelCard2) {
    reelCard2.addEventListener('click', () => {
      if (typeof window.openReelModal === 'function') {
        window.openReelModal(activeClientIdx * 2 + 1);
      }
    });
  }
}

// --------------------------------------------------------------------------
// 4. Unified Interactive 4-Phase Process & Collaboration Explorer
// --------------------------------------------------------------------------
const PROCESS_PHASES = [
  {
    progress: '25%',
    kicker: 'PHASE 01 / 04 · DISCOVERY',
    heading: 'THE IDEA — Understanding your footage, message and vision.',
    desc: 'You share your raw clips and project requirements. I review every piece of material carefully to find the strongest visual hooks and story moments.',
    checklist: [
      'Client provides raw footage and project requirements.',
      'Review of materials, target audience, and platform format.'
    ]
  },
  {
    progress: '50%',
    kicker: 'PHASE 02 / 04 · CREATIVE ALIGNMENT',
    heading: 'THE DIRECTION — Establishing the visual style and editing approach.',
    desc: 'Before cutting, we align on the pacing, typography style, visual callouts, and musical tone so the edit fits your brand naturally.',
    checklist: [
      'We agree on the editing direction and visual references.',
      'Selection of hook structure, caption style, and sound tone.'
    ]
  },
  {
    progress: '75%',
    kicker: 'PHASE 03 / 04 · PRODUCTION IN CAPCUT',
    heading: 'THE EDIT — Bringing the footage, music, graphics and details together.',
    desc: 'I assemble the timeline in CapCut—cutting dead air, building visual overlays or diagrams, timing kinetic captions, and balancing the audio mix.',
    checklist: [
      'I create and deliver the first complete edit.',
      'Precision pacing, motion callouts, and voice cleanup applied.'
    ]
  },
  {
    progress: '100%',
    kicker: 'PHASE 04 / 04 · REFINEMENT & DELIVERY',
    heading: 'THE FINAL CUT — Refining the edit and delivering the finished video.',
    desc: 'You review the draft and share feedback. With up to two agreed revision rounds included, we fine-tune every detail before final delivery.',
    checklist: [
      'Client provides feedback; includes up to two agreed revision rounds.',
      'Final high-resolution video is exported and delivered.'
    ]
  }
];

function initUnifiedProcessExplorer() {
  const tabs = Array.from(document.querySelectorAll('.phase-tab'));
  const progressFill = document.getElementById('phase-progress-fill');
  const kickerEl = document.getElementById('phase-kicker');
  const headingEl = document.getElementById('phase-heading');
  const descEl = document.getElementById('phase-desc');
  const checklistEl = document.getElementById('phase-checklist');

  if (!tabs.length) return;

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const data = PROCESS_PHASES[idx];
      if (!data) return;

      if (progressFill) progressFill.style.width = data.progress;
      if (kickerEl) kickerEl.textContent = data.kicker;
      if (headingEl) headingEl.textContent = data.heading;
      if (descEl) descEl.textContent = data.desc;
      if (checklistEl) {
        checklistEl.innerHTML = data.checklist.map((item) => `<li>${item}</li>`).join('');
      }
    });
  });
}

// --------------------------------------------------------------------------
// 5. Fullscreen Video Lightbox Modal with Audio & Prev/Next
// --------------------------------------------------------------------------
function initVideoLightbox() {
  const modal = document.getElementById('video-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');
  const modalVideo = document.getElementById('modal-video');
  const clientLabel = document.getElementById('modal-client');
  const countLabel = document.getElementById('modal-label');

  if (!modal || !modalVideo || !ALL_REELS.length) return;

  let currentIndex = 0;

  const openAt = (index) => {
    currentIndex = (index + ALL_REELS.length) % ALL_REELS.length;
    const item = ALL_REELS[currentIndex];

    if (clientLabel) clientLabel.textContent = item.client;
    if (countLabel) countLabel.textContent = `${item.displayTitle} · ${item.cutTag}`;

    modalVideo.onerror = () => {
      if (
        item.previewSrc &&
        modalVideo.src !== new URL(encodeURI(item.previewSrc), window.location.href).href
      ) {
        modalVideo.src = encodeURI(item.previewSrc);
        modalVideo.play().catch(() => {});
      }
    };

    modalVideo.src = encodeURI(item.fullSrc);
    modalVideo.currentTime = 0;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    modalVideo.play().catch(() => {});
  };

  window.openReelModal = openAt;

  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.load();
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openAt(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openAt(currentIndex + 1);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') openAt(currentIndex - 1);
    if (e.key === 'ArrowRight') openAt(currentIndex + 1);
  });
}

// --------------------------------------------------------------------------
// 6. Copy Buttons for WhatsApp & Email
// --------------------------------------------------------------------------
function initCopyButtons() {
  const buttons = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('copy-toast');
  const emailPill = document.getElementById('email-pill-label');
  let timer = null;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy') || '';
      const label = btn.getAttribute('data-label') || 'Text';
      if (!text) return;

      navigator.clipboard.writeText(text).then(() => {
        if (emailPill && btn.contains(emailPill)) {
          emailPill.textContent = 'Copied ✓';
          setTimeout(() => {
            emailPill.textContent = 'Copy Email';
          }, 2600);
        }
        if (toast) {
          toast.textContent = `Copied ${label}: ${text}`;
          toast.classList.add('show');
          if (timer) clearTimeout(timer);
          timer = setTimeout(() => toast.classList.remove('show'), 2800);
        }
      }).catch(() => {});
    });
  });
}

// --------------------------------------------------------------------------
// 7. Auto-Stop Audio on Scroll & Single-Audio Mutual Exclusion Guard
//    When a video with sound is playing and the user scrolls up or down past it
//    (or opens/plays another video), automatically stop its audio so it never
//    interferes with the next video!
// --------------------------------------------------------------------------
function initScrollAudioGuard() {
  const showreelVideo = document.getElementById('showreel-main-video');
  const modalVideo = document.getElementById('modal-video');
  const allPageVideos = Array.from(document.querySelectorAll('main video'));

  // 1. Whenever any video starts playing with sound (or when the lightbox video plays),
  //    pause/mute any other video that is currently playing audio.
  const silenceOtherAudioVideos = (activeVid) => {
    allPageVideos.forEach((v) => {
      if (v === activeVid) return;
      if (v === showreelVideo) {
        if (!v.paused) v.pause();
      } else if (!v.muted) {
        v.muted = true;
      }
    });
  };

  if (showreelVideo) {
    showreelVideo.addEventListener('play', () => {
      silenceOtherAudioVideos(showreelVideo);
    });
  }

  if (modalVideo) {
    modalVideo.addEventListener('play', () => {
      // Opening/playing a video in the Lightbox immediately pauses the Showreel audio
      if (showreelVideo && !showreelVideo.paused) {
        showreelVideo.pause();
      }
      silenceOtherAudioVideos(modalVideo);
    });
  }

  allPageVideos.forEach((vid) => {
    vid.addEventListener('volumechange', () => {
      if (!vid.muted && !vid.paused) {
        silenceOtherAudioVideos(vid);
      }
    });
  });

  // 2. When scrolling up or down past a video that is playing audio (like the Showreel player
  //    or any unmuted video), automatically pause/mute it as soon as it leaves the viewport!
  if ('IntersectionObserver' in window) {
    const audioScrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (!entry.isIntersecting) {
            if (vid === showreelVideo) {
              if (!vid.paused) {
                vid.pause();
              }
            } else if (!vid.muted) {
              vid.muted = true;
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    allPageVideos.forEach((vid) => {
      audioScrollObserver.observe(vid);
    });
  }
}
