/* ==========================================================================
   24. URODZINY KASI — Staged Animations & Silent Visual Fanfare Engine
   ========================================================================== */

(() => {
  /* ------------------------------------------------------------------------
     1. AMBIENT SNOWFLAKES & TWINKLING STARS
     ------------------------------------------------------------------------ */
  const snowLayer = document.getElementById("snow-layer");
  const starsLayer = document.getElementById("stars-layer");

  for (let i = 0; i < 34; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    const size = 3 + (i % 5) * 1.6;
    flake.style.left = `${(i * 3.1 + (i % 7) * 2.5) % 100}%`;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.animationDuration = `${9 + (i % 8) * 2.3}s`;
    flake.style.animationDelay = `${-(i * 1.1)}s`;
    snowLayer.appendChild(flake);
  }

  for (let i = 0; i < 24; i++) {
    const star = document.createElement("span");
    star.className = "twinkle-star";
    const size = 2 + (i % 3);
    star.style.left = `${(i * 4.3 + 2) % 98}%`;
    star.style.top = `${(i * 2.1 + 3) % 36}%`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.animationDuration = `${2.2 + (i % 5) * 0.8}s`;
    star.style.animationDelay = `${-(i * 0.6)}s`;
    starsLayer.appendChild(star);
  }

  /* ------------------------------------------------------------------------
     2. SILENT CONFETTI & GOLDEN SPARKLE CANVAS ENGINE
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("fx-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function spawnConfetti({ count = 120, originX = 0.5, originY = 0.45, palette = null, spread = 12 } = {}) {
    const colors = palette || ["#ffe299", "#eab65c", "#f472b6", "#38bdf8", "#34d399", "#fb7185", "#ffffff"];
    const cx = window.innerWidth * originX;
    const cy = window.innerHeight * originY;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * spread;
      const isStar = Math.random() < 0.32;
      particles.push({
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 30,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (3.5 + Math.random() * 4.5),
        size: isStar ? 5 + Math.random() * 5 : 6 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 12,
        gravity: 0.14 + Math.random() * 0.08,
        drag: 0.986,
        life: 1,
        decay: 0.0065 + Math.random() * 0.004,
        isStar
      });
    }
    if (!rafId) tickParticles();
  }

  function drawStar(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      ctx.lineTo(x + Math.cos(a + Math.PI / 4) * (r * 0.35), y + Math.sin(a + Math.PI / 4) * (r * 0.35));
    }
    ctx.closePath();
    ctx.fill();
  }

  function tickParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.life > 0.02 && p.y < canvas.height + 50);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= p.drag;
      p.rot += p.vrot;
      p.life -= p.decay;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      if (p.isStar) {
        drawStar(ctx, 0, 0, p.size);
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.58);
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tickParticles);
    } else {
      rafId = null;
    }
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE ANIMATED DOGGOS (click to hop & emit sparkles!)
     ------------------------------------------------------------------------ */
  function hopDog(el) {
    el.classList.remove("is-hopping");
    void el.offsetWidth;
    el.classList.add("is-hopping");

    const rect = el.getBoundingClientRect();
    const icons = ["🐾", "✨", "💛", "⭐"];
    for (let i = 0; i < 5; i++) {
      const sp = document.createElement("span");
      sp.className = "mini-spark";
      sp.textContent = icons[i % icons.length];
      sp.style.left = `${rect.left + rect.width * (0.25 + Math.random() * 0.5)}px`;
      sp.style.top = `${rect.top + rect.height * 0.25}px`;
      sp.style.setProperty("--dx", `${(Math.random() - 0.5) * 90}px`);
      sp.style.setProperty("--dy", `${-45 - Math.random() * 55}px`);
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 980);
    }
  }

  document.querySelectorAll("[data-dog]").forEach(dog => {
    dog.addEventListener("click", ev => {
      ev.stopPropagation();
      hopDog(dog);
    });
  });

  /* ------------------------------------------------------------------------
     4. STAGE 1: 3D BIRTHDAY CARD OPENING & GRADUAL WISHES REVEAL
     ------------------------------------------------------------------------ */
  const card = document.getElementById("bday-card");
  const cardSection = document.getElementById("card-section");
  const wishLines = Array.from(document.querySelectorAll("[data-wish-line]"));
  const unlockBtn = document.getElementById("unlock-gifts-btn");
  const giftsSection = document.getElementById("gifts-section");

  let cardOpened = false;

  function openBirthdayCard() {
    if (cardOpened) return;
    cardOpened = true;
    card.classList.add("is-open");
    card.setAttribute("aria-expanded", "true");

    // Soft golden confetti celebration as the card unfolds
    setTimeout(() => {
      spawnConfetti({
        count: 85,
        originX: 0.5,
        originY: 0.42,
        palette: ["#ffe299", "#eab65c", "#fffaf0", "#f9a8d4", "#7dd3fc"],
        spread: 10
      });
    }, 320);

    // Reveal each wish line gradually and naturally
    wishLines.forEach((line, idx) => {
      setTimeout(() => {
        line.classList.add("revealed");
      }, 750 + idx * 850);
    });

    // Gently fade in the "Odkryj prezenty" button once wishes finish
    setTimeout(() => {
      unlockBtn.classList.add("visible");
    }, 750 + wishLines.length * 850 + 350);
  }

  card.addEventListener("click", () => openBirthdayCard());
  card.addEventListener("keydown", ev => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      openBirthdayCard();
    }
  });

  unlockBtn.addEventListener("click", ev => {
    ev.stopPropagation();
    cardSection.classList.add("gifts-unlocked");
    giftsSection.classList.add("visible");
    giftsSection.setAttribute("aria-hidden", "false");
    unlockBtn.style.display = "none";

    setTimeout(() => {
      giftsSection.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 180);
  });

  /* ------------------------------------------------------------------------
     5. STAGE 2: SILENT SUSPENSEFUL REVEAL THEATER FOR BOTH PRESENTS
     ------------------------------------------------------------------------ */
  const overlay = document.getElementById("reveal-overlay");
  const backdrop = document.getElementById("reveal-backdrop");
  const rays = document.getElementById("fanfare-rays");
  const sparklesContainer = document.getElementById("fanfare-sparkles");
  const suspenseWrap = document.getElementById("suspense-box-wrap");
  const suspenseGbox = document.getElementById("suspense-gbox");
  const cluePayload = document.getElementById("reveal-clue");
  const voucherPayload = document.getElementById("reveal-voucher");
  const kissPayload = document.getElementById("reveal-kiss");
  const closeBtn = document.getElementById("reveal-close-btn");

  const openedGifts = new Set();
  let revealTimers = [];
  let canClose = false;

  function clearRevealTimers() {
    revealTimers.forEach(t => clearTimeout(t));
    revealTimers = [];
  }

  function populateFanfareOrnaments() {
    sparklesContainer.innerHTML = "";
    const glyphs = ["✦", "✧", "★", "✨"];
    for (let i = 0; i < 18; i++) {
      const el = document.createElement("span");
      el.className = "orbit-ornament";
      el.textContent = glyphs[i % glyphs.length];
      el.style.left = `${8 + Math.random() * 84}%`;
      el.style.top = `${10 + Math.random() * 80}%`;
      el.style.fontSize = `${14 + (i % 4) * 5}px`;
      el.style.animationDuration = `${2.4 + (i % 5) * 0.65}s`;
      el.style.animationDelay = `${-(i * 0.35)}s`;
      sparklesContainer.appendChild(el);
    }
  }

  function openGiftWithSuspense(giftId) {
    clearRevealTimers();
    const alreadyOpened = openedGifts.has(giftId);

    // Reset theater state
    rays.classList.remove("active");
    sparklesContainer.innerHTML = "";
    closeBtn.classList.remove("visible");

    cluePayload.classList.remove("mounted", "shown");
    voucherPayload.classList.remove("mounted", "shown");
    kissPayload.classList.remove("mounted", "shown");

    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");

    const target = giftId === "1" ? cluePayload : giftId === "2" ? voucherPayload : kissPayload;

    // If already unwrapped once, zoom directly into full preview smoothly
    if (alreadyOpened) {
      canClose = true;
      suspenseWrap.classList.add("hidden");
      rays.classList.add("active");
      populateFanfareOrnaments();
      target.classList.add("mounted");
      void target.offsetWidth;
      target.classList.add("shown");
      closeBtn.classList.add("visible");
      return;
    }

    canClose = false;
    suspenseWrap.classList.remove("hidden", "building", "bursting");
    const boxTheme = giftId === "1" ? "gbox--emerald" : giftId === "2" ? "gbox--crimson" : "gbox--rose";
    suspenseGbox.className = `gbox gbox--large ${boxTheme}`;

    // Step A: Build suspense (trembling box + swelling golden aura)
    revealTimers.push(setTimeout(() => {
      suspenseWrap.classList.add("building");
    }, 120));

    // Step B: Golden fanfare burst (lid pops off + multi-wave confetti + radial rays)
    revealTimers.push(setTimeout(() => {
      suspenseWrap.classList.add("bursting");
      rays.classList.add("active");
      populateFanfareOrnaments();

      spawnConfetti({
        count: 140,
        originX: 0.5,
        originY: 0.5,
        palette: ["#ffe299", "#eab65c", "#ffffff", "#fb7185", "#34d399", "#60a5fa"],
        spread: 14
      });
    }, 1450));

    // Step C: Slow majestic rise of the revealed gift (clue OR pure voucher image OR kiss emoji)
    revealTimers.push(setTimeout(() => {
      suspenseWrap.classList.add("hidden");
      target.classList.add("mounted");
      void target.offsetWidth;
      target.classList.add("shown");

      // Second celebratory side-confetti fanfare wave
      const wavePalette = giftId === "3"
        ? ["#f43f5e", "#ec4899", "#fb7185", "#fda4af", "#ffe299", "#ffffff"]
        : null;
      spawnConfetti({ count: 65, originX: 0.22, originY: 0.58, palette: wavePalette, spread: 11 });
      spawnConfetti({ count: 65, originX: 0.78, originY: 0.58, palette: wavePalette, spread: 11 });

      // Mark gift card as opened (swaps wrapped box for the actual revealed content!)
      openedGifts.add(giftId);
      const cardBtn = document.querySelector(`[data-gift="${giftId}"]`);
      if (cardBtn) {
        cardBtn.classList.add("is-opened");
        const unwrapped = cardBtn.querySelector(".gift-unwrapped");
        if (unwrapped) unwrapped.setAttribute("aria-hidden", "false");
      }

      // Make all ambient doggos hop in celebration!
      document.querySelectorAll("[data-dog]").forEach((d, idx) => {
        setTimeout(() => hopDog(d), idx * 140);
      });
    }, 1950));

    // Allow closing after reveal settles
    revealTimers.push(setTimeout(() => {
      canClose = true;
      closeBtn.classList.add("visible");
    }, 2600));
  }

  function closeReveal() {
    if (!canClose) return;
    clearRevealTimers();
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    rays.classList.remove("active");
  }

  document.querySelectorAll("[data-gift]").forEach(btn => {
    btn.addEventListener("click", () => {
      openGiftWithSuspense(btn.dataset.gift);
    });
  });

  closeBtn.addEventListener("click", closeReveal);
  backdrop.addEventListener("click", closeReveal);
  window.addEventListener("keydown", ev => {
    if (ev.key === "Escape" && overlay.classList.contains("open")) {
      closeReveal();
    }
  });
})();
