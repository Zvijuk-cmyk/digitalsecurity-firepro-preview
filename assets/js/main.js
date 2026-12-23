/* FirePro® Crna Gora — Digital Security d.o.o. Podgorica
   Interactive behavior (Vanilla JS, zero dependencies) */
(function () {
  'use strict';

  /* 1. Mobile Navigation Drawer */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.hidden = !open;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    });
  }

  /* 2. Active Navigation Scroll Spy (single active item, none at hero top) */
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  function updateActiveNav() {
    const scrollMarker = window.scrollY + 140;
    let activeId = '';
    for (const sec of observedSections) {
      if (scrollMarker >= sec.offsetTop) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', Boolean(activeId) && link.getAttribute('href') === '#' + activeId);
    });
  }

  if (observedSections.length) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          updateActiveNav();
          ticking = false;
        });
      },
      { passive: true }
    );
    updateActiveNav();
  }

  /* 3. Interactive Technical Comparison Tabs (FirePro FPC vs CO2 / Voda / FM-200) */
  const comparisonData = {
    co2: {
      label: 'CO₂ sistemi',
      pressure: 'Boce pod visokim pritiskom',
      oxygen: 'Smanjuje O₂ ispod 15%',
      equipment: 'Rizik termalnog šoka',
      install: 'Teška infrastruktura i atesti',
      eco: 'Gas staklene bašte',
    },
    voda: {
      label: 'Vodeni / Sprinkler',
      pressure: 'Pumpe, rezervoari i cjevovod',
      oxygen: 'Očuvan nivo kiseonika',
      equipment: 'Trajno oštećuje elektroniku',
      install: 'Zahtjevna montaža i odvodnja',
      eco: 'Otpadna zagađena voda',
    },
    halokarboni: {
      label: 'Halokarboni (FM-200)',
      pressure: 'Boce pod pritiskom i razvod',
      oxygen: 'Ograničena izloženost',
      equipment: 'Termički produkti raspadanja',
      install: 'Visoki troškovi punjenja',
      eco: 'Zabranjeno u EU od 2010.',
    },
  };

  const tabs = document.querySelectorAll('.comp-tab');
  const colLabel = document.getElementById('compare-col-label');
  const compTable = document.getElementById('comparison-table');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-compare');
      const data = comparisonData[key];
      if (!data || !compTable) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (colLabel) colLabel.textContent = data.label;
      Object.entries(data).forEach(([field, text]) => {
        if (field === 'label') return;
        const cell = compTable.querySelector('[data-field="' + field + '"]');
        if (cell) cell.textContent = text;
      });
    });
  });

  /* 4. Interactive 4-Phase Chemical Extinguishing Stepper */
  const phaseCards = Array.from(document.querySelectorAll('.phase-card'));
  const progressFill = document.getElementById('phase-progress-fill');
  const phaseCounter = document.getElementById('phase-counter');
  const prevBtn = document.getElementById('phase-prev');
  const nextBtn = document.getElementById('phase-next');
  let activePhase = 1;

  function setActivePhase(step) {
    const clamped = ((step - 1 + phaseCards.length) % phaseCards.length) + 1;
    activePhase = clamped;
    phaseCards.forEach((card) => {
      const idx = Number(card.getAttribute('data-phase'));
      card.classList.toggle('is-active', idx === activePhase);
    });
    if (progressFill) {
      progressFill.style.width = (activePhase / phaseCards.length) * 100 + '%';
    }
    if (phaseCounter) {
      phaseCounter.textContent = 'Faza ' + activePhase + ' / ' + phaseCards.length;
    }
  }

  phaseCards.forEach((card) => {
    const activate = () => setActivePhase(Number(card.getAttribute('data-phase')));
    card.addEventListener('click', activate);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => setActivePhase(activePhase - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => setActivePhase(activePhase + 1));

  /* 5. Sector "Zatražite procjenu" Quick Prefill */
  const firmaInput = document.getElementById('firma');
  document.querySelectorAll('.sector-link[data-sector]').forEach((link) => {
    link.addEventListener('click', () => {
      const sector = link.getAttribute('data-sector');
      if (firmaInput && sector && !firmaInput.value.trim()) {
        firmaInput.value = sector;
      }
    });
  });

  /* 6. Contact Form Submission (HostGator contact.php + graceful static fallback) */
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const statusBox = document.getElementById('form-status');

  function showStatus(type, htmlMessage) {
    if (!statusBox) return;
    statusBox.className = 'form-status is-' + type;
    statusBox.innerHTML = htmlMessage;
    statusBox.hidden = false;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const ime = (contactForm.ime?.value || '').trim();
      const firma = (contactForm.firma?.value || '').trim();
      const email = (contactForm.email?.value || '').trim();
      const poruka = (contactForm.poruka?.value || '').trim();

      if (!ime || !firma || !email || !poruka) {
        showStatus('error', 'Molimo popunite sva obavezna polja označena zvjezdicom (*).');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus('error', 'Molimo unesite ispravnu e-mail adresu.');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Slanje upita...';
      }

      const mailtoSubject = encodeURIComponent('FirePro upit — ' + firma + ' (' + ime + ')');
      const mailtoBody = encodeURIComponent(
        'Ime i prezime: ' + ime + '\n' +
        'Firma / Sektor: ' + firma + '\n' +
        'Email: ' + email + '\n\n' +
        'Poruka:\n' + poruka
      );
      const mailtoHref = 'mailto:info@digitalsecurity.me?subject=' + mailtoSubject + '&body=' + mailtoBody;

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(contactForm),
        });

        const contentType = response.headers.get('content-type') || '';
        if (response.ok && contentType.includes('application/json')) {
          const result = await response.json();
          if (result.ok) {
            showStatus('success', 'Hvala! Vaš upit je uspješno poslat timu Digital Security d.o.o. Javićemo vam se u najkraćem roku.');
            contactForm.reset();
          } else {
            showStatus('error', result.error || 'Došlo je do greške pri slanju. Pokušajte ponovo ili pišite direktno na <a href="' + mailtoHref + '">info@digitalsecurity.me</a>.');
          }
        } else {
          // Static preview host (e.g., GitHub Pages or local file without PHP)
          showStatus(
            'info',
            'Upit je spreman za slanje. Na statičkom preview linku možete poslati poruku direktno putem e-mail klijenta: <a href="' +
              mailtoHref +
              '">Pošalji na info@digitalsecurity.me</a> ili pozvati <a href="tel:+38220601460">+382 20 601 460</a>.'
          );
        }
      } catch (_err) {
        showStatus(
          'info',
          'Pošaljite upit direktno putem e-maila: <a href="' +
            mailtoHref +
            '">info@digitalsecurity.me</a> ili nas pozovite na <a href="tel:+38220601460">+382 20 601 460</a>.'
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Pošaljite upit';
        }
      }
    });
  }

  /* 7. Video Showcase Cinema Lightbox */
  const videoModal = document.getElementById('video-modal');
  const videoPlayer = document.getElementById('video-modal-player');
  const videoStage = document.getElementById('video-modal-stage');
  const videoModalTitle = document.getElementById('video-modal-title');
  const videoModalTag = document.getElementById('video-modal-tag');
  const videoCloseBtn = document.getElementById('video-modal-close');
  let lastVideoTrigger = null;

  function openVideoModal(trigger) {
    if (!videoModal || !videoPlayer || !videoStage) return;
    const src = trigger.getAttribute('data-video-src');
    const poster = trigger.getAttribute('data-video-poster') || '';
    const title = trigger.getAttribute('data-video-title') || 'FirePro Video';
    const tag = trigger.getAttribute('data-video-tag') || '';
    const aspect = trigger.getAttribute('data-video-aspect') || '16-9';
    if (!src) return;

    lastVideoTrigger = trigger;
    videoStage.className = 'video-modal-stage video-stage--' + aspect;
    if (videoModalTitle) videoModalTitle.textContent = title;
    if (videoModalTag) videoModalTag.textContent = tag;

    videoPlayer.pause();
    videoPlayer.poster = poster;
    videoPlayer.src = src;
    videoPlayer.load();

    videoModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (videoCloseBtn) videoCloseBtn.focus();

    const playPromise = videoPlayer.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }

  function closeVideoModal() {
    if (!videoModal || videoModal.hidden) return;
    if (videoPlayer) {
      videoPlayer.pause();
      videoPlayer.removeAttribute('src');
      videoPlayer.load();
    }
    videoModal.hidden = true;
    document.body.style.overflow = '';
    if (lastVideoTrigger && typeof lastVideoTrigger.focus === 'function') {
      lastVideoTrigger.focus();
    }
  }

  document.querySelectorAll('[data-video-src]').forEach((btn) => {
    btn.addEventListener('click', () => openVideoModal(btn));
  });

  if (videoCloseBtn) {
    videoCloseBtn.addEventListener('click', closeVideoModal);
  }

  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal && !videoModal.hidden) {
      closeVideoModal();
    }
  });
})();
