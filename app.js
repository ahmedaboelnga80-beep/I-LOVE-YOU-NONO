/* ==========================================================================
   I LOVE YOU NONO — Interactive Engine
   Heartbeat Veil, Rose-Petal Canvas, Soft Romantic Piano, Infinite Love Meter,
   Open-When Envelopes, 12 Confessions Deck, 45-Photo Filmstrip/Lightbox,
   Sealable Promises & Direct WhatsApp Reply
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.LOVE_DATA;
  const PROMISES_KEY = 'nono_love_promises_v1';
  const OPENED_KEY = 'nono_opened_letters_v1';

  const veil = document.getElementById('heart-veil');
  const app = document.getElementById('love-app');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  // ========================================================================
  // REAL SONG PLAYER (AHMED BATSHAN - YA ROUHY) + GENTLE INTERACTION TONES
  // ========================================================================
  const SongPlayer = (() => {
    const audio = document.getElementById('bg-song');
    const bar = document.getElementById('song-player');
    const navBtn = document.getElementById('piano-toggle');
    const playBtn = document.getElementById('sp-play-btn');
    const seek = document.getElementById('sp-seek');
    const curEl = document.getElementById('sp-cur');
    const durEl = document.getElementById('sp-dur');
    let fadeTimer = null;

    function fmt(sec) {
      if (!isFinite(sec) || sec < 0) return '0:00';
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${String(s).padStart(2, '0')}`;
    }

    function syncUI() {
      const playing = !audio.paused;
      bar.classList.toggle('playing', playing);
      if (navBtn) navBtn.classList.toggle('playing', playing);
      playBtn.textContent = playing ? '⏸' : '▶';
    }

    function fadeInPlay() {
      clearInterval(fadeTimer);
      audio.volume = 0.05;
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          syncUI();
          let v = 0.05;
          fadeTimer = setInterval(() => {
            v = Math.min(0.92, v + 0.06);
            audio.volume = v;
            if (v >= 0.92) clearInterval(fadeTimer);
          }, 80);
        }).catch(() => {
          syncUI();
        });
      }
    }

    function toggle() {
      if (audio.paused) {
        fadeInPlay();
        showToast('🎵 شغّال دلوقتي: أحمد بتشان — يا روحي ❤️');
      } else {
        clearInterval(fadeTimer);
        audio.pause();
        syncUI();
        showToast('تم إيقاف الأغنية مؤقتًا ⏸');
      }
    }

    function show() {
      bar.hidden = false;
    }

    audio.addEventListener('loadedmetadata', () => {
      durEl.textContent = fmt(audio.duration);
    });

    audio.addEventListener('timeupdate', () => {
      curEl.textContent = fmt(audio.currentTime);
      if (audio.duration > 0) {
        seek.value = String((audio.currentTime / audio.duration) * 100);
      }
    });

    audio.addEventListener('play', syncUI);
    audio.addEventListener('pause', syncUI);

    seek.addEventListener('input', () => {
      if (audio.duration > 0) {
        audio.currentTime = (Number(seek.value) / 100) * audio.duration;
      }
    });

    playBtn.addEventListener('click', toggle);

    return { start: fadeInPlay, toggle, show, playHeartChord: () => {}, playNote: () => {} };
  })();

  const PianoEngine = SongPlayer;

  // ========================================================================
  // FLOATING ROSE PETALS & HEARTS CANVAS
  // ========================================================================
  const Petals = (() => {
    const canvas = document.getElementById('petals-canvas');
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    let items = [];
    let active = false;

    const COLORS = ['#9e2148', '#d95b82', '#e8a4b8', '#c68b67', '#731634'];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }

    function shower(count = 36) {
      for (let i = 0; i < count; i++) {
        items.push({
          x: Math.random() * w,
          y: -20 - Math.random() * 140,
          vx: (Math.random() - 0.5) * 1.6,
          vy: 1.4 + Math.random() * 2.2,
          size: 8 + Math.random() * 10,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.06,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          isHeart: Math.random() > 0.42,
          alpha: 0.9
        });
      }
      if (!active) {
        active = true;
        requestAnimationFrame(draw);
      }
    }

    function drawHeart(x, y, s) {
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.3);
      ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
      ctx.bezierCurveTo(x - s * 0.5, y + s * 0.65, x, y + s * 0.85, x, y + s);
      ctx.bezierCurveTo(x, y + s * 0.85, x + s * 0.5, y + s * 0.65, x + s * 0.5, y + s * 0.3);
      ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
      ctx.fill();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = items.length - 1; i >= 0; i--) {
        const p = items[i];
        p.x += p.vx + Math.sin(p.y * 0.015) * 0.6;
        p.y += p.vy;
        p.rot += p.vrot;

        if (p.y > h + 30) {
          items.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        if (p.isHeart) {
          drawHeart(0, -p.size * 0.5, p.size);
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.6, p.size * 0.32, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      if (items.length > 0) requestAnimationFrame(draw);
      else active = false;
    }

    resize();
    window.addEventListener('resize', resize);
    return { shower };
  })();

  // ========================================================================
  // OPENING HEARTBEAT VEIL & LIVE HEARTBEAT COUNTER
  // ========================================================================
  let beats = 0;
  let beatInterval = null;

  function startHeartbeatCounter() {
    const el = document.getElementById('heartbeat-count');
    beats = 1;
    el.textContent = '1';
    clearInterval(beatInterval);
    beatInterval = setInterval(() => {
      beats += 1;
      el.textContent = beats.toLocaleString('en-US');
    }, 820);
  }

  document.getElementById('enter-heart-btn').addEventListener('click', () => {
    app.hidden = false;
    document.body.classList.remove('veil-open');
    veil.classList.add('leaving');
    SongPlayer.show();
    SongPlayer.start();
    Petals.shower(44);
    startHeartbeatCounter();
    setTimeout(() => {
      veil.hidden = true;
      setupRevealObserver();
    }, 820);
  });

  document.getElementById('piano-toggle').addEventListener('click', () => PianoEngine.toggle());
  document.getElementById('shower-hearts-btn').addEventListener('click', () => {
    Petals.shower(42);
    PianoEngine.playHeartChord();
    showToast('بحبك أوي يا نونو ❤️🌹');
  });
  document.getElementById('footer-petals-btn').addEventListener('click', () => {
    Petals.shower(52);
    PianoEngine.playHeartChord();
  });

  // ========================================================================
  // CHAPTER I: INFINITE LOVE METER (BREAKS PAST 100%!)
  // ========================================================================
  const meterCard = document.getElementById('meter-card');
  const meterPercent = document.getElementById('meter-percent');
  const meterBadge = document.getElementById('meter-badge');
  const meterFill = document.getElementById('meter-bar-fill');
  const meterMessage = document.getElementById('meter-message');
  const loveSlider = document.getElementById('love-slider');
  const boostBtn = document.getElementById('boost-love-btn');
  const resetBtn = document.getElementById('reset-love-btn');
  const infinityReveal = document.getElementById('infinity-reveal');
  let meterBroken = false;

  function updateLoveMeter(val) {
    const v = Math.max(0, Math.min(100, Number(val)));
    loveSlider.value = String(v);
    meterFill.style.width = `${v}%`;

    if (v >= 100) {
      if (!meterBroken) {
        meterBroken = true;
        meterCard.classList.add('broken');
        Petals.shower(60);
        PianoEngine.playHeartChord();
      }
      meterPercent.textContent = '∞ %';
      meterBadge.textContent = 'عدّى كل المقاييس!';
      meterMessage.textContent = 'بحبك أوي فوق أي رقم وأي حدود في الدنيا يا نونو ❤️';
      infinityReveal.hidden = false;
      boostBtn.hidden = true;
      resetBtn.hidden = false;
      return;
    }

    meterBroken = false;
    meterCard.classList.remove('broken');
    infinityReveal.hidden = true;
    boostBtn.hidden = false;
    resetBtn.hidden = true;
    meterPercent.textContent = `${v}%`;

    if (v < 25) {
      meterBadge.textContent = 'لسه في البداية... زوّدي!';
      meterMessage.textContent = 'بحبك قد عدد النجوم اللي بتنور السما كل ليلة ✨';
    } else if (v < 55) {
      meterBadge.textContent = 'أكتر من كده بكتير!';
      meterMessage.textContent = 'بحبك قد كل ضحكة ضحكتيها ونورتي بيها يومي ☀️';
    } else if (v < 85) {
      meterBadge.textContent = 'قرّبنا نكسر المقياس!';
      meterMessage.textContent = 'بحبك أكتر من الدنيا وما فيها يا أحلى نونو 🌹';
    } else {
      meterBadge.textContent = 'المقياس بيترعش من كتر الحب!';
      meterMessage.textContent = 'استني... كمان شوية صغيرة وهتشوفي الحقيقة ❤️';
    }
  }

  loveSlider.addEventListener('input', (e) => updateLoveMeter(e.target.value));
  boostBtn.addEventListener('click', () => {
    const next = Math.min(100, Number(loveSlider.value) + 22);
    PianoEngine.playNote(261.63 + next * 3, 0.8, 0.045);
    updateLoveMeter(next);
  });
  resetBtn.addEventListener('click', () => updateLoveMeter(15));

  // ========================================================================
  // CHAPTER II: "OPEN WHEN..." ENVELOPES + MODAL
  // ========================================================================
  const openedSet = new Set(JSON.parse(localStorage.getItem(OPENED_KEY) || '[]'));
  const envelopesGrid = document.getElementById('envelopes-grid');
  const envModal = document.getElementById('env-modal');

  function renderEnvelopes() {
    envelopesGrid.innerHTML = '';
    DATA.openWhen.forEach((item) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'open-card reveal' + (openedSet.has(item.id) ? ' opened' : '');
      card.innerHTML = `
        <div class="open-icon">${item.icon}</div>
        <span class="open-label">${item.label}</span>
        <h3>${item.title}</h3>
        <span class="open-cta">${openedSet.has(item.id) ? 'اقرئيها تاني 💌' : 'افتحي الجواب ✨'}</span>
      `;
      card.addEventListener('click', () => openEnvelopeModal(item));
      envelopesGrid.appendChild(card);
    });
  }

  function openEnvelopeModal(item) {
    openedSet.add(item.id);
    localStorage.setItem(OPENED_KEY, JSON.stringify([...openedSet]));
    document.getElementById('modal-img').src = item.photo;
    document.getElementById('modal-img').alt = item.title;
    document.getElementById('modal-tag').textContent = `${item.label} ${item.title}`;
    document.getElementById('modal-heading').textContent = item.heading;
    document.getElementById('modal-body').textContent = item.body;
    envModal.hidden = false;
    document.body.classList.add('modal-open');
    PianoEngine.playHeartChord();
    renderEnvelopes();
    document.querySelectorAll('.open-card').forEach((c) => c.classList.add('visible'));
  }

  function closeEnvelopeModal() {
    envModal.hidden = true;
    document.body.classList.remove('modal-open');
  }

  document.getElementById('env-modal-close').addEventListener('click', closeEnvelopeModal);
  document.getElementById('env-modal-backdrop').addEventListener('click', closeEnvelopeModal);
  renderEnvelopes();

  // ========================================================================
  // CHAPTER III: 12 STACKED POLAROID CONFESSIONS DECK
  // ========================================================================
  let deckIdx = 0;
  const deckCard = document.getElementById('deck-active-card');
  const deckImg = document.getElementById('deck-img');
  const deckTag = document.getElementById('deck-tag');
  const deckTitle = document.getElementById('deck-title');
  const deckText = document.getElementById('deck-text');
  const deckCounter = document.getElementById('deck-counter');

  function renderDeck(animate = true) {
    const item = DATA.deckConfessions[deckIdx];
    const apply = () => {
      deckImg.src = item.photo;
      deckImg.alt = item.title;
      deckTag.textContent = item.tag;
      deckTitle.textContent = item.title;
      deckText.textContent = item.text;
      deckCounter.textContent = `${deckIdx + 1} / ${DATA.deckConfessions.length}`;
    };

    if (!animate) {
      apply();
      return;
    }

    deckCard.classList.add('swapping');
    PianoEngine.playNote(329.63 + (deckIdx % 6) * 35, 0.7, 0.04);
    setTimeout(() => {
      apply();
      deckCard.classList.remove('swapping');
    }, 180);
  }

  function nextDeck() {
    deckIdx = (deckIdx + 1) % DATA.deckConfessions.length;
    renderDeck(true);
  }

  function prevDeck() {
    deckIdx = (deckIdx - 1 + DATA.deckConfessions.length) % DATA.deckConfessions.length;
    renderDeck(true);
  }

  deckCard.addEventListener('click', nextDeck);
  deckCard.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nextDeck(); }
  });
  document.getElementById('deck-next').addEventListener('click', nextDeck);
  document.getElementById('deck-prev').addEventListener('click', prevDeck);
  renderDeck(false);

  // ========================================================================
  // CHAPTER IV: ALL 45 PHOTOS FILMSTRIP + FULL GRID + LIGHTBOX
  // ========================================================================
  const row1El = document.getElementById('marquee-row-1');
  const row2El = document.getElementById('marquee-row-2');
  const gridEl = document.getElementById('love-gallery-grid');
  const marqueeShell = document.getElementById('marquee-shell');
  const fullGridWrap = document.getElementById('full-grid-wrap');
  const modeStripBtn = document.getElementById('mode-strip-btn');
  const modeGridBtn = document.getElementById('mode-grid-btn');

  function buildStripCard(photo, globalIdx) {
    const fig = document.createElement('figure');
    fig.className = 'strip-frame';
    fig.innerHTML = `
      <img src="${photo.src}" alt="${photo.caption}" loading="lazy" style="object-position: ${photo.pos};" />
      <p>${photo.caption}</p>
    `;
    fig.addEventListener('click', () => openLightbox(globalIdx));
    return fig;
  }

  const firstHalf = DATA.allPhotos.slice(0, 23);
  const secondHalf = DATA.allPhotos.slice(23);

  // Duplicate each row once for seamless infinite CSS marquee loop
  [...firstHalf, ...firstHalf].forEach((p, i) => {
    row1El.appendChild(buildStripCard(p, i % firstHalf.length));
  });
  [...secondHalf, ...secondHalf].forEach((p, i) => {
    row2El.appendChild(buildStripCard(p, 23 + (i % secondHalf.length)));
  });

  // Full 45-Photo Grid
  DATA.allPhotos.forEach((photo, idx) => {
    const card = document.createElement('figure');
    card.className = 'love-grid-card';
    card.innerHTML = `
      <img src="${photo.src}" alt="${photo.caption}" loading="lazy" style="object-position: ${photo.pos};" />
      <p>${photo.caption}</p>
    `;
    card.addEventListener('click', () => openLightbox(idx));
    gridEl.appendChild(card);
  });

  modeStripBtn.addEventListener('click', () => {
    modeStripBtn.classList.add('active');
    modeGridBtn.classList.remove('active');
    marqueeShell.hidden = false;
    fullGridWrap.hidden = true;
  });

  modeGridBtn.addEventListener('click', () => {
    modeGridBtn.classList.add('active');
    modeStripBtn.classList.remove('active');
    marqueeShell.hidden = true;
    fullGridWrap.hidden = false;
  });

  // Hero portrait clicks also open Lightbox
  document.querySelectorAll('[data-photo-idx]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(Number(el.dataset.photoIdx)));
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCaption = document.getElementById('lb-caption');
  const lbCounter = document.getElementById('lb-counter');
  let lbIdx = 0;
  let touchX = 0;

  function renderLightbox() {
    const p = DATA.allPhotos[lbIdx];
    lbImg.src = p.src;
    lbImg.alt = p.caption;
    lbCaption.textContent = p.caption;
    lbCounter.textContent = `${lbIdx + 1} / ${DATA.allPhotos.length}`;
  }

  function openLightbox(idx) {
    lbIdx = idx;
    renderLightbox();
    lightbox.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove('modal-open');
  }

  function lbNext() {
    lbIdx = (lbIdx + 1) % DATA.allPhotos.length;
    renderLightbox();
  }

  function lbPrev() {
    lbIdx = (lbIdx - 1 + DATA.allPhotos.length) % DATA.allPhotos.length;
    renderLightbox();
  }

  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-backdrop').addEventListener('click', closeLightbox);
  document.getElementById('lb-next').addEventListener('click', lbNext);
  document.getElementById('lb-prev').addEventListener('click', lbPrev);

  const lbContent = document.getElementById('lb-content');
  lbContent.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].screenX; }, { passive: true });
  lbContent.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchX;
    if (Math.abs(dx) > 45) (dx > 0 ? lbPrev() : lbNext());
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    if (!envModal.hidden && e.key === 'Escape') closeEnvelopeModal();
    if (!lightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') lbNext();
      else if (e.key === 'ArrowRight') lbPrev();
    }
  });

  // ========================================================================
  // CHAPTER V: SEALABLE LIFELONG PROMISES
  // ========================================================================
  const sealedPromises = new Set(JSON.parse(localStorage.getItem(PROMISES_KEY) || '[]'));
  const promisesList = document.getElementById('promises-list');
  const promisesComplete = document.getElementById('promises-complete');

  function renderPromises() {
    promisesList.innerHTML = '';
    DATA.promises.forEach((pr, idx) => {
      const li = document.createElement('li');
      const isSealed = sealedPromises.has(pr.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'promise-item' + (isSealed ? ' sealed' : '');
      btn.innerHTML = `
        <span>${pr.text}</span>
        <span class="promise-seal" aria-hidden="true">♥</span>
      `;
      btn.addEventListener('click', () => {
        if (sealedPromises.has(pr.id)) {
          sealedPromises.delete(pr.id);
        } else {
          sealedPromises.add(pr.id);
          PianoEngine.playNote(349.23 + idx * 45, 0.9, 0.05);
          if (sealedPromises.size === DATA.promises.length) {
            Petals.shower(55);
            PianoEngine.playHeartChord();
            showToast('💍❤️ تم ختم كل الوعود لـ نونو طول العمر!');
          }
        }
        localStorage.setItem(PROMISES_KEY, JSON.stringify([...sealedPromises]));
        renderPromises();
      });
      li.appendChild(btn);
      promisesList.appendChild(li);
    });
    promisesComplete.hidden = sealedPromises.size < DATA.promises.length;
  }

  renderPromises();

  // ========================================================================
  // CHAPTER VI: WHATSAPP REPLY TO 01050292410
  // ========================================================================
  const replyTextarea = document.getElementById('reply-textarea');
  document.getElementById('quick-replies').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip-reply');
    if (!chip) return;
    document.querySelectorAll('.chip-reply').forEach((c) => c.classList.remove('selected'));
    chip.classList.add('selected');
    replyTextarea.value = chip.textContent.trim();
    replyTextarea.focus();
  });

  document.getElementById('reply-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = replyTextarea.value.trim();
    if (!msg) {
      showToast('اختاري رد سريع أو اكتبيلي كلمة من قلبك الأول ❤️');
      replyTextarea.focus();
      return;
    }
    const fullText = `💌 رد نونو من موقع "بحبك أوي يا نونو" ❤️\n\n"${msg}"`;
    const url = `https://wa.me/${DATA.whatsappNumber}?text=${encodeURIComponent(fullText)}`;
    const win = window.open(url, '_blank');
    if (!win) window.location.href = url;
    Petals.shower(32);
    showToast('اضغطي إرسال في الواتساب عشان ردك يوصلني فورًا 💚');
  });

  // ========================================================================
  // SCROLL REVEAL OBSERVER
  // ========================================================================
  function setupRevealObserver() {
    const targets = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    targets.forEach((el) => io.observe(el));
  }
})();
