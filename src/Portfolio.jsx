/* Generated from the Claude Design portfolio (Main.dc.html). */
import React from 'react';

export default class Portfolio extends React.Component {
  constructor(props) {
    super(props);
    let reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    this.state = { w: 1280, menuOpen: false, motion: !reduce, step: 0, sel: -1, showTop: false };
    this.anims = [];
    this.seen = new WeakSet();
    this.setRing = (el) => { this.ringEl = el; };
    this.setDot = (el) => { this.dotEl = el; };
    this.setPulse = (el) => { this.pulseEl = el; };
    this.setTicker = (el) => { this.tickerEl = el; };
    this.setWall = (el) => { this.wallEl = el; };
    this.setPipe = (el) => { this.pipeEl = el; };
    this.setPanel = (el) => { this.panelEl = el; };
    this.setAccPanel = (el) => { this.accPanelEl = el; };
    this.setOrbit = (el) => { this.orbitEl = el; };
    this.setLoopPanel = (el) => { this.loopPanelEl = el; };
    this.setEmailText = (el) => { this.emailEl = el; };
    this.setMailLine = (el) => { this.mailLineEl = el; };
    this.mailHover = () => { if (this.mailLineEl) { this.mailLineEl.style.transition = 'transform 500ms cubic-bezier(.22,1,.36,1)'; this.mailLineEl.style.transform = 'scaleX(1)'; } };
    this.setTelLine = (el) => { this.telLineEl = el; };
    this.telHover = () => { if (this.telLineEl) { this.telLineEl.style.transition = 'transform 500ms cubic-bezier(.22,1,.36,1)'; this.telLineEl.style.transform = 'scaleX(1)'; } };
    this.telLeave = () => { if (this.telLineEl) { this.telLineEl.style.transform = 'scaleX(0.18)'; } };
    this.mailLeave = () => { if (this.mailLineEl) { this.mailLineEl.style.transform = 'scaleX(0.18)'; } };
    this.toggleEmail = () => this.setState({ emailOpen: !this.state.emailOpen, copied: false });
    this.copyEmail = () => {
      const email = 'gorkarapetyan.info@gmail.com';
      const done = () => {
        this.setState({ copied: true });
        clearTimeout(this.copyTimer);
        this.copyTimer = setTimeout(() => this.setState({ copied: false }), 2200);
      };
      const fallback = () => {
        try {
          const r = document.createRange(); r.selectNodeContents(this.emailEl);
          const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
          const ok = document.execCommand('copy'); sel.removeAllRanges();
          if (ok) done();
        } catch (e) {}
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(email).then(done, fallback);
        else fallback();
      } catch (e) { fallback(); }
    };
    this.gHoverIn = (e) => {
      const c = e && e.currentTarget; if (!c || !c.animate || !this.state.motion || !(window.matchMedia && matchMedia('(hover: hover)').matches)) return;
      const E = 'cubic-bezier(.22,1,.36,1)';
      if (c.__h) c.__h.forEach((a) => a.cancel());
      const img = c.querySelector('[data-gimg]'), ar = c.querySelector('[data-garrow]');
      c.__h = [c.animate([{ transform: 'none' }, { transform: 'translateY(-6px)', boxShadow: '0 24px 48px rgba(0, 0, 0, 0.45)' }], { duration: 500, easing: E, fill: 'forwards' })];
      const sh = c.querySelector('[data-gsheen]');
      if (sh) { if (sh.__a) sh.__a.cancel(); sh.__a = sh.animate([{ left: '-40%' }, { left: '130%' }], { duration: 1100, easing: 'cubic-bezier(.45,0,.2,1)' }); }
      if (ar) c.__h.push(ar.animate([{ transform: 'none' }, { transform: 'translate(3px, -3px)' }], { duration: 400, easing: E, fill: 'forwards' }));
    };
    this.gHoverOut = (e) => {
      const c = e && e.currentTarget; if (!c || !c.__h) return;
      c.__h.forEach((a) => { try { a.reverse(); a.onfinish = () => a.cancel(); } catch (er) { a.cancel(); } });
      c.__h = null;
    };
    this.pauseTicker = () => { this.tickHover = true; };
    this.playTicker = () => { this.tickHover = false; };
    this.toggleMotion = () => this.setState({ motion: !this.state.motion });
    this.toTop = () => { try { window.scrollTo({ top: 0, behavior: this.state.motion ? 'smooth' : 'auto' }); } catch (e) { window.scrollTo(0, 0); } };
    this.lastY = 0; this.vel = 0; this.tickX = 0;
    this.onScroll = () => {
      const y = window.scrollY || 0;
      this.vel = y - this.lastY; this.lastY = y;
      const d = document.documentElement;
      const p = Math.min(1, Math.max(0, y / Math.max(1, d.scrollHeight - window.innerHeight)));
      if (this.ringEl) this.ringEl.style.strokeDashoffset = String(120.95 * (1 - p));
      const show = y > 480;
      if (show !== this.state.showTop) this.setState({ showTop: show });
      this.dockTop();
    };
    this.dockTop = () => {
      if (!this.rootEl) return;
      const b = this.topBtn || (this.topBtn = this.rootEl.querySelector('[data-totop]'));
      const m = this.footMark || (this.footMark = this.rootEl.querySelector('[data-footmark]'));
      if (!b || !m) return;
      const r = m.getBoundingClientRect(), mid = r.top + r.height / 2;
      const bottom = Math.max(48, Math.round(window.innerHeight - mid - 20));
      b.style.bottom = bottom + 'px';
    };
    this.setRoot = (el) => {
      this.rootEl = el;
      if (this.ro) { this.ro.disconnect(); this.ro = null; }
      if (el && typeof ResizeObserver !== 'undefined') {
        this.ro = new ResizeObserver((entries) => {
          const w = Math.round(entries[0].contentRect.width);
          if (w && w !== this.state.w) this.setState({ w, menuOpen: w < 720 ? this.state.menuOpen : false });
        });
        this.ro.observe(el);
      }
    };
    this.setMenu = (el) => { this.menuEl = el; };
    this.toggleMenu = () => { if (this.state.menuOpen) this.hideMenu(); else this.setState({ menuOpen: true }); };
    this.closeMenu = (e) => { this.hideMenu(true); this.goHome(e); };
    this.setCasePanel = (el) => { this.casePanelEl = el; };
    this.setTrack = (el) => { this.trackEl = el; if (el) requestAnimationFrame(() => this.workScroll()); };
    this.setTrackBar = (el) => { this.trackBarEl = el; };
    this.workScroll = () => {
      const tr = this.trackEl, bar = this.trackBarEl;
      if (!tr || !bar) return;
      const max = tr.scrollWidth - tr.clientWidth, vis = tr.scrollWidth ? tr.clientWidth / tr.scrollWidth : 1;
      const p = max > 0 ? tr.scrollLeft / max : 0;
      bar.style.width = (vis * 100).toFixed(2) + '%';
      bar.style.left = (p * (1 - vis) * 100).toFixed(2) + '%';
    };
    this.workStep = (dir) => {
      const tr = this.trackEl; if (!tr) return;
      const card = tr.querySelector('article');
      const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(tr).columnGap || getComputedStyle(tr).gap || 0) : tr.clientWidth * 0.8;
      const max = tr.scrollWidth - tr.clientWidth;
      let to = tr.scrollLeft + dir * step;
      if (dir > 0 && tr.scrollLeft >= max - 4) to = 0;
      else if (dir < 0 && tr.scrollLeft <= 4) to = max;
      tr.scrollTo({ left: to, behavior: this.state.motion ? 'smooth' : 'auto' });
    };
    this.workPrev = () => this.workStep(-1);
    this.workNext = () => this.workStep(1);
    this.setJourneyPanel = (el) => { this.journeyPanelEl = el; };
    this.openCase = (e) => { if (e && e.preventDefault) e.preventDefault(); this.setState({ cs: true, csP: 0, csJ: 0, menuOpen: false }); setTimeout(() => { try { window.scrollTo(0, 0); } catch (er) {} }, 30); };
    this.closeCase = () => { this.setState({ cs: false }); setTimeout(() => this.jumpTo('#work'), 40); };
    this.goHome = (e) => {
      if (!this.state.cs) return;
      const h = e && e.currentTarget && e.currentTarget.getAttribute ? e.currentTarget.getAttribute('href') : null;
      if (e && e.preventDefault) e.preventDefault();
      this.setState({ cs: false });
      setTimeout(() => this.jumpTo(h || '#top'), 40);
    };
  }
  componentDidMount() {
    this._prevState = { ...this.state };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll);
    this.onScroll();
    this.fitGameDescs(); setTimeout(() => this.fitGameDescs(), 600);
    this.gWatch();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.fitGameDescs());
    this.startMotion();
  }
  componentDidUpdate(prev, ps0) {
    const prevState = ps0 || this._prevState || {};
    if (this.workScroll) this.workScroll();
    this._prevState = { ...this.state };
    this.fitGameDescs();
    if (!prevState.menuOpen && this.state.menuOpen) this.showMenuAnim();
    if ((prevState.gTab || 'mobile') !== (this.state.gTab || 'mobile') || !!prevState.gAll !== !!this.state.gAll) {
      if (this.rootEl) {
        const cards = [...this.rootEl.querySelectorAll('[data-game]')];
        const from = (prevState.gTab || 'mobile') === (this.state.gTab || 'mobile') && this.state.gAll ? 4 : 0;
        this.gReveal(cards.slice(from), 0);
      }
    }

    if (!!prevState.menuOpen !== !!this.state.menuOpen) this.lockScroll(!!this.state.menuOpen);
    if (!prevState.copied && this.state.copied && this.state.motion && this.rootEl) {
      const b = this.rootEl.querySelector('[data-email-action]');
      if (b && b.animate) b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'ease-out' });
      const n = this.rootEl.querySelector('[data-copy-note]');
      if (n && n.animate) n.animate([{ opacity: 0, transform: 'translateY(6px) scale(0.92)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out', fill: 'backwards' });
    }
    if ((prevState.pr || 0) !== (this.state.pr || 0) && this.state.motion && this.panelEl && this.panelEl.animate) {
      [...this.panelEl.children].forEach((el, i) => el.animate([{ opacity: 0, filter: 'blur(8px)', transform: 'translateY(8px)' }, { opacity: 1, filter: 'blur(0px)', transform: 'none' }], { duration: 520, delay: i * 50, easing: this.ease(), fill: 'backwards' }));
    }
    if (this.prAnchor && this.rootEl) {
      const a = this.prAnchor; this.prAnchor = null;
      const it = this.rootEl.querySelectorAll('[data-pr-item]')[a.i];
      if (it) { const d = it.getBoundingClientRect().top - a.top; if (Math.abs(d) > 0.5) window.scrollBy({ top: d, behavior: 'instant' }); }
    }
    if (((prevState.pr || 0) !== (this.state.pr || 0) || prevState.prOpen !== this.state.prOpen) && this.state.prOpen !== false && this.accPanelEl && this.accPanelEl.isConnected) {
      const el = this.accPanelEl;
      if (this.state.motion && el.animate) {
        const h = el.scrollHeight;
        el.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 420, easing: this.ease() });
        [...el.children].forEach((c, i) => c.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 80 + i * 50, easing: this.ease(), fill: 'backwards' }));
      }
    }
    if ((prevState.ps || 0) !== (this.state.ps || 0)) {
      if (this.state.motion && this.loopPanelEl && this.loopPanelEl.animate) [...this.loopPanelEl.children].forEach((el, i) => el.animate([{ opacity: 0, filter: 'blur(8px)', transform: 'translateY(10px)' }, { opacity: 1, filter: 'blur(0px)', transform: 'none' }], { duration: 560, delay: i * 70, easing: this.ease(), fill: 'backwards' }));
      this.runLoopBar();
    }
    const fade = (root) => { if (this.state.motion && root && root.animate) [...root.children].forEach((el, i) => el.animate([{ opacity: 0, filter: 'blur(8px)', transform: 'translateY(10px)' }, { opacity: 1, filter: 'blur(0px)', transform: 'none' }], { duration: 520, delay: i * 50, easing: this.ease(), fill: 'backwards' })); };
    if ((prevState.csP || 0) !== (this.state.csP || 0)) fade(this.casePanelEl);
    if ((prevState.csJ || 0) !== (this.state.csJ || 0)) fade(this.journeyPanelEl);
    if (prevState.motion !== this.state.motion) { this.stopMotion(); this.startMotion(); return; }
    this.observeReveals();
  }
  componentWillUnmount() {
    if (this.wallRaf) cancelAnimationFrame(this.wallRaf); if (this.wallIO) this.wallIO.disconnect();
    if (this.gIO) { this.gIO.disconnect(); this.gIO = null; }
    if (this.gRO) { this.gRO.disconnect(); this.gRO = null; }
    this.lockScroll(false);
    if (this.ro) this.ro.disconnect();
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    this.stopMotion();
  }
  wallLoad(cb) {
    if (this.wallImg) { cb(); return; }
    if (this.wallPic) { this.wallCbs.push(cb); return; }
    this.wallCbs = [cb];
    const pic = new Image();
    pic.onload = () => { this.wallImg = pic; const l = this.wallCbs; this.wallCbs = []; l.forEach((f) => f()); };
    pic.src = 'assets/hero-sheet.jpg';
    this.wallPic = pic;
  }
  wallRun() {
    const cv = this.wallEl; if (!cv) return;
    this.wallLoad(() => {
      if (!this.wallEl) return;
      this.wallPaint(this.wallT || 0);
      if (this.wallEl.style.opacity !== '1') { this.wallEl.style.opacity = '1'; if (this.state.motion && this.wallEl.animate) this.wallEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: 'ease-out' }); }
      if (!this.state.motion || this.wallRaf) return;
      if (!this.wallIO && typeof IntersectionObserver !== 'undefined') { this.wallVis = true; this.wallIO = new IntersectionObserver((en) => { this.wallVis = en[0].isIntersecting; }); this.wallIO.observe(this.wallEl); }
      let last = performance.now();
      const tick = (now) => {
        const dt = Math.min(64, now - last); last = now;
        if (this.wallVis !== false) { this.wallT = (this.wallT || 0) + dt; this.wallPaint(this.wallT); }
        this.wallRaf = requestAnimationFrame(tick);
      };
      this.wallRaf = requestAnimationFrame(tick);
    });
  }
  wallPaint(t) {
    const cv = this.wallEl, img = this.wallImg; if (!cv || !img) return;
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    const phone = w < 760, tw = phone ? 112 : 196, th = tw * 318 / 440, gap = phone ? 10 : 16, rh = th + gap, pitch = tw + gap, rad = phone ? 8 : 12;
    ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(-10 * Math.PI / 180);
    const half = Math.hypot(w, h) / 2 + pitch, nr = Math.ceil(half / rh) + 1, nc = Math.ceil(half / pitch) + 1;
    const speeds = [17, 23, 19, 26, 21, 15, 24, 18];
    for (let r = -nr; r <= nr; r++) {
      const ri = ((r % 8) + 8) % 8, dir = ri % 2 ? 1 : -1;
      const pos = dir * speeds[ri] * t / 1000 + ri * 97;
      const k0 = Math.floor(pos / pitch), fx = pos - k0 * pitch, y = r * rh - th / 2;
      for (let c = -nc; c <= nc; c++) {
        const x = c * pitch - fx, idx = ((((k0 + c) * 3 + ri * 7) % 38) + 38) % 38;
        ctx.save(); ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, tw, th, rad); else ctx.rect(x, y, tw, th);
        ctx.clip();
        ctx.drawImage(img, (idx % 8) * 440, Math.floor(idx / 8) * 318, 440, 318, x, y, tw, th);
        ctx.restore();
      }
    }
    ctx.restore();
  }
  gReveal(cards, delay) {
    if (!this.state.motion || !cards.length || !cards[0].animate) return;
    const E = this.ease();
    cards.forEach((c, i) => {
      const d = delay + Math.min(i, 7) * 90;
      c.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: d, easing: E, fill: 'backwards' });
      const img = c.querySelector('[data-gimg]'), sh = c.querySelector('[data-gsheen]');
      if (img) img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: d + 80, easing: 'ease-out', fill: 'backwards' });
      if (sh) sh.animate([{ left: '-40%' }, { left: '130%' }], { duration: 1100, delay: d + 430, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'backwards' });
      const body = c.querySelector('[data-gbody]');
      if (body) [...body.children].forEach((el, k) => el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: d + 380 + k * 70, easing: E, fill: 'backwards' }));
    });
  }
  gWatch() {
    if (!this.rootEl || this.gSeen) return;
    const grid = this.rootEl.querySelector('[data-games-grid]');
    if (!grid) return;
    const go = () => { if (this.gSeen) return; this.gSeen = true; this.gReveal([...grid.querySelectorAll('[data-game]')], 60); };
    if (!this.state.motion || innerHeight > 2400 || typeof IntersectionObserver === 'undefined') { this.gSeen = true; return; }
    // hide until revealed
    grid.querySelectorAll('[data-game]').forEach((c) => { c.style.opacity = '0'; });
    const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { io.disconnect(); grid.querySelectorAll('[data-game]').forEach((c) => { c.style.opacity = ''; }); go(); } }, { threshold: 0.15 });
    io.observe(grid);
    this.gIO = io;
  }
  ease() { return 'cubic-bezier(.22,1,.36,1)'; }
  jumpTo(h) {
    try {
      const el = this.rootEl && h && h.charAt(0) === '#' ? this.rootEl.querySelector(h) : null;
      if (!el) { window.scrollTo(0, 0); return; }
      window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72));
    } catch (er) {}
  }
  showMenuAnim() {
    const nav = this.menuEl;
    if (!nav || !this.state.motion || !nav.animate) return;
    nav.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], { duration: 650, easing: 'cubic-bezier(.65,0,.35,1)' });
    const sc = this.rootEl && this.rootEl.querySelector('[data-menu-scrim]'); if (sc) sc.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: 'ease-out' });
    nav.querySelectorAll('[data-menu-item]').forEach((el, i) => {
      el.animate([{ opacity: 0, transform: 'translateY(28px) skewY(4deg)' }, { opacity: 1, transform: 'none' }],
        { duration: 700, delay: 140 + i * 70, easing: this.ease(), fill: 'backwards' });
    });
  }
  lockScroll(on) {
    const de = document.documentElement;
    if (on) {
      if (this.scrollLocked) return;
      this.scrollLocked = true;
      // lock only <html>: hiding overflow on <body> too makes body its own scroll box, and the sticky header then jumps to the top of the page
      this.lockPrev = { h: de.style.overflow, ob: de.style.overscrollBehavior };
      de.style.overflow = 'hidden'; de.style.overscrollBehavior = 'none';
      this.blockTouch = (e) => { const t0 = e.target; if (this.menuEl && t0 && this.menuEl.contains(t0) && this.menuEl.scrollHeight > this.menuEl.clientHeight) return; if (e.cancelable) e.preventDefault(); };
      document.addEventListener('touchmove', this.blockTouch, { passive: false });
      document.addEventListener('wheel', this.blockTouch, { passive: false });
    } else {
      if (!this.scrollLocked) return;
      this.scrollLocked = false;
      const p = this.lockPrev || {};
      de.style.overflow = p.h || ''; de.style.overscrollBehavior = p.ob || '';
      document.removeEventListener('touchmove', this.blockTouch);
      document.removeEventListener('wheel', this.blockTouch);
    }
  }
  hideMenu(fast) {
    const nav = this.menuEl;
    if (this.closing) return;
    if (!nav || !this.state.motion || !nav.animate) { this.setState({ menuOpen: false }); return; }
    this.closing = true;
    const items = [...nav.querySelectorAll('[data-menu-item]')].reverse();
    items.forEach((el, i) => el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-14px)' }], { duration: 260, delay: i * 35, easing: 'ease-in', fill: 'forwards' }));
    const sc = this.rootEl && this.rootEl.querySelector('[data-menu-scrim]'); if (sc) sc.animate([{ opacity: 1 }, { opacity: 0 }], { duration: fast ? 360 : 560, delay: 80, easing: 'ease-in', fill: 'forwards' });
    const a = nav.animate([{ clipPath: 'inset(0 0 0% 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: fast ? 320 : 480, delay: fast ? 60 : 160, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
    const done = () => { this.closing = false; this.setState({ menuOpen: false }); };
    a.onfinish = done; a.oncancel = done;
  }
  startMotion() {
    if (!this.state.motion || typeof Element === 'undefined' || !Element.prototype.animate) { this.wallRun(); this.showAll(); this.setState({ step: 4 }); return; }
    // scroll-reactive ribbon: drifts slowly, speeds up and follows the direction of scrolling
    const loop = () => {
      if (this.tickerEl) {
        const half = this.tickerEl.scrollWidth / 2 || 1;
        const boost = Math.max(-40, Math.min(40, this.vel)) * 0.35;
        this.dir = this.vel < -1 ? -1 : this.vel > 1 ? 1 : (this.dir || 1);
        this.tickX -= (this.tickHover ? 0.12 : 0.45) * this.dir + boost;
        if (this.tickX <= -half) this.tickX += half;
        if (this.tickX > 0) this.tickX -= half;
        this.tickerEl.style.transform = 'translate3d(' + this.tickX.toFixed(1) + 'px, 0, 0)';
        this.vel *= 0.9;
      }
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
    this.wallRun();
    if (this.orbitEl) this.anims.push(this.orbitEl.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 6000, iterations: Infinity }));
    this.loopLocked = false;
    this.runLoopBar();
    if (this.pulseEl) this.anims.push(this.pulseEl.animate([{ transform: 'scale(1)', opacity: 0.55 }, { transform: 'scale(2.8)', opacity: 0 }], { duration: 2000, iterations: Infinity, easing: 'ease-out' }));
    this.seen = new WeakSet();
    this.setState({ step: 0, sel: -1 });
    this.observeReveals();
  }
  runLoopBar() {
    if (this.loopAnim) { this.loopAnim.onfinish = null; try { this.loopAnim.cancel(); } catch (e) {} this.loopAnim = null; }
    if (!this.state.motion || this.loopLocked || !this.rootEl) return;
    const bar = this.rootEl.querySelector('[data-ps-bar]');
    if (!bar || !bar.animate) return;
    const a = bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 6000, easing: 'linear' });
    a.onfinish = () => { if (!this.loopLocked && this.state.motion) this.setState({ ps: ((this.state.ps || 0) + 1) % 5 }); };
    this.loopAnim = a;
  }
  stopMotion() {
    this.anims.forEach((a) => { try { a.cancel(); } catch (e) {} });
    this.anims = [];
    if (this.raf) { cancelAnimationFrame(this.raf); this.raf = null; }
    if (this.tickerEl) this.tickerEl.style.transform = '';
    if (this.wallRaf) { cancelAnimationFrame(this.wallRaf); this.wallRaf = null; }
    this.wallPaint(0); if (this.wallEl && this.wallImg) this.wallEl.style.opacity = '1';
    if (this.loopAnim) { this.loopAnim.onfinish = null; try { this.loopAnim.cancel(); } catch (e) {} this.loopAnim = null; }
    if (this.io) { this.io.disconnect(); this.io = null; }
    if (this.ioWipe) { this.ioWipe.disconnect(); this.ioWipe = null; }
    if (this.ioW) { this.ioW.disconnect(); this.ioW = null; }
    this.pipeRun = false;
    this.showAll();
  }
  showAll() {
    if (!this.rootEl) return;
    this.rootEl.querySelectorAll('[data-reveal]').forEach((el) => { el.style.opacity = ''; el.style.clipPath = ''; });
    this.rootEl.querySelectorAll('[data-wi]').forEach((w) => { w.style.transform = ''; w.style.opacity = ''; });
  }
  play(el) {
    const kind = el.getAttribute('data-anim') || 'blur';
    const delay = Number(el.getAttribute('data-delay') || 0);
    let a;
    if (kind === 'wipe') {
      a = el.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], { duration: 1100, delay, easing: this.ease(), fill: 'backwards' });
      const img = el.querySelector('img');
      if (img) this.anims.push(img.animate([{ transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 1500, delay, easing: this.ease(), fill: 'backwards' }));
    } else if (kind === 'words') {
      const ws = [...el.querySelectorAll('[data-wi]')];
      ws.forEach((w, k) => {
        w.style.transform = ''; w.style.opacity = '';
        this.anims.push(w.animate([
          { transform: 'translateY(0.45em)', opacity: 0, filter: 'blur(10px)' },
          { transform: 'none', opacity: 1, filter: 'blur(0px)' }
        ], { duration: 900, delay: delay + k * 70, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
      });
      return;
    } else if (kind === 'pipe') {
      this.runPipe();
      return;
    } else {
      a = el.animate([{ opacity: 0, filter: 'blur(12px)', transform: 'translateY(10px) scale(0.985)' }, { opacity: 1, filter: 'blur(0px)', transform: 'none' }], { duration: 1000, delay, easing: this.ease(), fill: 'backwards' });
    }
    el.style.opacity = ''; el.style.clipPath = '';
    el.querySelectorAll('[data-slot]').forEach((strip, k) => {
      const fin = 'translateY(' + strip.getAttribute('data-final') + ')';
      this.anims.push(strip.animate([{ transform: 'translateY(0)' }, { transform: fin }], { duration: 1700 + k * 260, delay: delay + 150, easing: 'cubic-bezier(.12,.9,.22,1)', fill: 'backwards' }));
    });
    this.anims.push(a);
  }
  observeReveals() {
    if (!this.state.motion || !this.rootEl || typeof IntersectionObserver === 'undefined') return;
    if (!this.io) {
      this.io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { this.io.unobserve(en.target); this.play(en.target); } });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
    }
    this.rootEl.querySelectorAll('[data-reveal]').forEach((el) => {
      if (this.seen.has(el)) return;
      this.seen.add(el);
      const kind = el.getAttribute('data-anim');
      if (kind === 'wipe') el.style.clipPath = 'inset(0 0 100% 0)';
      else if (kind === 'words') el.querySelectorAll('[data-wi]').forEach((w) => { w.style.transform = 'translateY(0.45em)'; w.style.opacity = '0'; });
      else if (kind !== 'pipe') el.style.opacity = '0';
      if (kind === 'words' && innerHeight > 2400) { this.play(el); return; }
      if (kind === 'wipe' && el.parentElement) {
        // Newer Chromium counts clip-path in IntersectionObserver, so watch the parent instead.
        if (!this.ioWipe) this.ioWipe = new IntersectionObserver((entries) => { entries.forEach((en) => { if (en.isIntersecting && en.target.__wipe) { const w = en.target.__wipe; this.ioWipe.unobserve(en.target); en.target.__wipe = null; this.play(w); } }); }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
        el.parentElement.__wipe = el;
        this.ioWipe.observe(el.parentElement);
        return;
      }
      if (kind === 'words') {
        if (!this.ioW) this.ioW = new IntersectionObserver((entries) => { entries.forEach((en) => { if (en.isIntersecting) { this.ioW.unobserve(en.target); this.play(en.target); } }); }, { rootMargin: '0px', threshold: 0.2 });
        this.ioW.observe(el);
      } else this.io.observe(el);
    });
  }
  async runPipe() {
    if (this.pipeRun || !this.rootEl) return;
    this.pipeRun = true;
    const bars = this.rootEl.querySelectorAll('[data-pipe-bar]');
    for (let i = 0; i < bars.length; i++) {
      if (!this.pipeRun) return;
      const a = bars[i].animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 700, easing: this.ease(), fill: 'forwards' });
      this.anims.push(a);
      try { await a.finished; } catch (e) { return; }
      this.setState({ step: i + 1 });
    }
  }
  tilt(e, el, on, accent, border) {
    if (!el) return;
    if (!this.state.motion) return;
    el.style.transition = 'transform 400ms cubic-bezier(.22,1,.36,1)';
    el.style.transform = on ? 'scale(1.02)' : '';
  }
  gamesData() {
    return [
      { tab: "mobile", title: "Heads Up", studio: "WB / Ellen Ventures", link: "https://play.google.com/store/apps/details?id=com.wb.headsup", desc: "Android version of the hit party game where friends guess words.", thumb: 'assets/games/game-01.jpg', bgTint: '#28679E' },
      { tab: "mobile", title: "Deal or No Deal", studio: "iWin", link: "https://iwin.com/games/deal-or-no-deal", desc: "Rebuilt mobile edition, with sleek visuals and real-prize perks.", thumb: 'assets/games/game-02.jpg', bgTint: '#5B3F9E' },
      { tab: "mobile", title: "Parallyzed", studio: "Double Coconut + Koreez", link: "https://store.steampowered.com/app/545670/Parallyzed/", desc: "Tough platformer where you guide two sisters at the same moment.", thumb: 'assets/games/game-03.jpg', bgTint: '#4F9E32' },
      { tab: "mobile", title: "Milky Way Miner", studio: "Double Coconut", link: "https://doublecoconut.com/milkywayminer/", desc: "Idle space mining for an ageless tycoon or against him for gold.", thumb: 'assets/games/game-04.jpg', bgTint: '#9E6233' },
      { tab: "mobile", title: "Escape Disaster: Skyscraper", studio: "AppHoldings & Double Coconut", link: "https://apps.apple.com/us/app/escape-the-sky-scraper-tower/id1418805050", desc: "Race the clock to escape a skyscraper that's engulfed in flames.", thumb: 'assets/games/game-05.jpg', bgTint: '#9E4A28' },
      { tab: "mobile", title: "Muhammad Ali: Puzzle King", studio: "Cosi Productions", link: "https://www.youtube.com/watch?v=hbduR8K73MU", desc: "Swipe-to-match puzzle battler starring the late boxing champion.", thumb: 'assets/games/game-06.jpg', bgTint: '#29319E' },
      { tab: "mobile", title: "Shoutrageous!", studio: "WB Games / Telepictures", link: "https://apps.apple.com/us/app/shoutrageous/id1163925890", desc: "Android edition of the loud and witty social party guessing hit.", thumb: 'assets/games/game-07.jpg', bgTint: '#289E86' },
      { tab: "mobile", title: "Roofbot", studio: "Double Coconut + Koreez", link: "https://store.steampowered.com/app/545660/Roofbot/", desc: "Calm yet clever puzzle game built around tricky robot movements.", thumb: 'assets/games/game-08.jpg', bgTint: '#32709E' },
      { tab: "mobile", title: "Word Matrix", studio: "Double Coconut", link: "https://www.doublecoconut.com/games/mobile/#:~:text=Word%20Matrix", desc: "A word puzzle where you dig through grids of letters to advance.", thumb: 'assets/games/game-09.jpg', bgTint: '#288A9E' },
      { tab: "mobile", title: "Hidden Quest", studio: "Double Coconut", link: "https://apps.apple.com/ca/app/hidden-quest/id817559231?ls=1", desc: "Free-to-play hidden object game with richly illustrated scenery.", thumb: 'assets/games/game-10.jpg', bgTint: '#287B9E' },
      { tab: "mobile", title: "Jewel Quest Cross Platform", studio: "iWin", link: "https://www.jewelquest.com/", desc: "A match-3 adventure that syncs across iOS, Android and Facebook.", thumb: 'assets/games/game-11.jpg', bgTint: '#9E773F' },
      { tab: "mobile", title: "8-Ball Pool", studio: "Bunch Live", link: "https://bunch.live/", desc: "Multiplayer pool with team matches and live video chat built in.", thumb: 'assets/games/game-12.jpg', bgTint: '#4C289E' },
      { tab: "mobile", title: "Moral Quandary", studio: "Telepictures", link: "https://moralquandarygame.com/", desc: "Party game about guessing how your friends handle awkward calls.", thumb: 'assets/games/game-13.jpg', bgTint: '#9E8128' },
      { tab: "mobile", title: "Curiosity Cube", studio: "MilliporeSigma", link: "https://thecuriositycube.com/", desc: "Interactive science experience making learning fun for students.", thumb: 'assets/games/game-14.jpg', bgTint: '#50369E' },
      { tab: "mobile", title: "Emergents TCG", studio: "Interpop", link: "https://www.youtube.com/watch?v=0AffdduWoKs", desc: "Collectible trading card game with premium art and rarer prints.", thumb: 'assets/games/game-15.jpg', bgTint: '#7A3F9E' },
      { tab: "mobile", title: "DATGame", studio: "Kasper Games", link: "https://apps.apple.com/us/app/dat-game-family-do-ask-tell/id6793465587", desc: "Social party game built on Do, Ask or Tell challenges and dares.", thumb: 'assets/games/game-16.jpg', bgTint: '#2F5F9E' },
      { tab: "html5", title: "Ultimate Word Games", studio: "Microsoft Studios", link: "https://zone.msn.com/en/msultimateword/default.htm?intgid=hp_populargames_7", desc: "Crosswords, Wordament and Jumble in one with hundreds of levels.", thumb: 'assets/games/game-17.jpg', bgTint: '#2F739E' },
      { tab: "html5", title: "Deal or No Deal", studio: "iWin", link: "https://iwin.com/games/deal-or-no-deal", desc: "Browser edition: pick your case and decide on the banker's deal.", thumb: 'assets/games/game-18.jpg', bgTint: '#9E9032' },
      { tab: "html5", title: "Viewer's Choice Award", studio: "BET Networks", link: "https://www.bet.com/", desc: "Voting app, admin dashboard and mini-game that adds bonus votes.", thumb: 'assets/games/game-19.jpg', bgTint: '#9E8433' },
      { tab: "html5", title: "Soulkeep: Tower Defense", studio: "Double Coconut", link: "https://werefox.itch.io/soulkeep-tower-defense", desc: "Eerie, atmospheric tower defense game with a deeply spooky tone.", thumb: 'assets/games/game-20.jpg', bgTint: '#38319E' },
      { tab: "html5", title: "Youth Pride Your Vibe", studio: "Target & NYC Pride", link: "https://www.facebook.com/youthprideyourvibe/", desc: "Avatar builder for styling outfits and showing off dance skills.", thumb: 'assets/games/game-21.jpg', bgTint: '#9E3F7A' },
      { tab: "html5", title: "Guessit!", studio: "iWin", link: "https://www.iwin.com/online-games/game/play/guess-it", desc: "A survey-style guessing game that topped major web game portals.", thumb: 'assets/games/game-22.jpg', bgTint: '#3C9E97' },
      { tab: "html5", title: "Bubble Town Quest", studio: "iWin", link: "https://iwin.com/games/bubble-town-quest", desc: "Physics-based bubble shooter with lots of levels, played online.", thumb: 'assets/games/game-23.jpg', bgTint: '#3F869E' },
      { tab: "html5", title: "Ultimate Mahjong", studio: "Microsoft Studios", link: "https://zone.msn.com/en/msmahjong/default.htm", desc: "Tile matching with a wide range of modes, themes and challenges.", thumb: 'assets/games/game-24.jpg', bgTint: '#3C9E57' },
      { tab: "html5", title: "Dominion", studio: "Making Fun", link: "https://www.doublecoconut.com/games/html5/#:~:text=Dominion", desc: "Ported the classic deck-building card game to Making Fun's site.", thumb: 'assets/games/game-25.jpg', bgTint: '#6B7F3A' },
      { tab: "html5", title: "Play With Brio", studio: "Interpop", link: "https://www.doublecoconut.com/games/html5/#:~:text=Play%20With%20Brio", desc: "Gamified platform for Solitaire, 21 and other quick skill games.", thumb: 'assets/games/game-26.jpg', bgTint: '#3B4E9E' },
      { tab: "html5", title: "An Infinite Story", studio: "An Infinite Story", link: "https://www.aninfinitestory.io/", desc: "Platform for infinitely zoomable hidden object scenes and games.", thumb: 'assets/games/game-27.jpg', bgTint: '#2A6D9E' },
      { tab: "html5", title: "Rollcraft", studio: "Rollcraft", link: "https://rollcraft.gg/", desc: "Dice-driven battles with loot to collect and gear to craft, too.", thumb: 'assets/games/game-28.jpg', bgTint: '#6A2F9E' },
      { tab: "casino", title: "iLottery Games", studio: "EQL Games", link: "https://www.michiganlottery.com/games/14409-detroit-tigers-grand-slam", desc: "A run of hit iLottery scratchers plus slot-style Tumbler titles.", thumb: 'assets/games/game-29.jpg', bgTint: '#29509E' },
      { tab: "casino", title: "Race Champ Slots", studio: "Gold Games", link: "https://www.doublecoconut.com/games/casino/#:~:text=Race%20Champ%20Slots", desc: "Social slots with a bonus round built on real horse-race videos.", thumb: 'assets/games/game-30.jpg', bgTint: '#9E582A' },
      { tab: "casino", title: "Multi-Bet Blackjack!", studio: "Rush Street Interactive", link: "https://www.sugarhousecasino.com/casino4fun/?page=all-games&lvar=1", desc: "Real-money blackjack with side bets and a full voice-over track.", thumb: 'assets/games/game-31.jpg', bgTint: '#3C9E57' },
      { tab: "casino", title: "Crown Crashers", studio: "Double Coconut", link: "https://stake.us/casino/games/doublecoconut-crown-crashers", desc: "Playful mash-up of slot machine spins and tower defense battles.", thumb: 'assets/games/game-32.jpg', bgTint: '#9E5028' },
      { tab: "casino", title: "Blackjack Blitz", studio: "Joyride", link: "https://www.doublecoconut.com/games/casino/#:~:text=Blackjack%20Blitz", desc: "Skill game where you build stacks totaling 21 for fun or tokens.", thumb: 'assets/games/game-33.jpg', bgTint: '#2F8F5A' },
      { tab: "casino", title: "Spin to Win Slots and Casino", studio: "LTV Games", link: "http://ltvgames.com/", desc: "Slots and scratcher games with real sweepstakes prizes on offer.", thumb: 'assets/games/game-34.jpg', bgTint: '#28579E' },
      { tab: "casino", title: "Axie Golden Road", studio: "Sky Mavis", link: "https://www.doublecoconut.com/games/casino/#:~:text=Axie%20Golden%20Road", desc: "Colorful casino battler: spin the Golden Slot to earn and build.", thumb: 'assets/games/game-35.jpg', bgTint: '#2A86A8' },
      { tab: "casino", title: "Monkey Crash!", studio: "Monkey Tilt", link: "https://www.doublecoconut.com/games/casino/#:~:text=Monkey%20Crash%21", desc: "Wild, banana-themed take on the crash-style betting game format.", thumb: 'assets/games/game-36.jpg', bgTint: '#653D9E' },
      { tab: "casino", title: "Billionaire Blvd", studio: "C6 Labs", link: "https://www.doublecoconut.com/games/casino/#:~:text=Billionaire%20Blvd", desc: "Skill-based board game on Telegram that runs a casino core loop.", thumb: 'assets/games/game-37.jpg', bgTint: '#5A9E28' },
      { tab: "casino", title: "Spinnr", studio: "Double Coconut", link: "https://www.doublecoconut.com/games/casino/#:~:text=Spinnr", desc: "Spin the wheel and race your friends to solve the hidden phrase.", thumb: 'assets/games/game-38.jpg', bgTint: '#5C2F9E' }
    ];
  }
  fitGameDescs() {
    if (!this.rootEl) return;
    if (typeof ResizeObserver !== 'undefined') {
      if (!this.gRO) this.gRO = new ResizeObserver(() => { if (this.gRaf) return; this.gRaf = requestAnimationFrame(() => { this.gRaf = 0; this.fitGameDescs(); }); });
      this.rootEl.querySelectorAll('[data-gtitle], [data-game]').forEach((el) => { if (!el.__gObs) { el.__gObs = true; this.gRO.observe(el); } });
    }
    this.rootEl.querySelectorAll('[data-game]').forEach((card) => {
      const ti = card.querySelector('[data-gtitle]'), d = card.querySelector('[data-gdesc]'), body = card.querySelector('[data-gbody]');
      if (!ti || !d || !body) return;
      const dlh = parseFloat(getComputedStyle(d).lineHeight) || 19;
      let n;
      if (card.style.height && card.style.height !== 'auto') {
        // fixed-height card: show as many description lines as fit, then truncate
        d.style.webkitLineClamp = '99';
        const pb = parseFloat(getComputedStyle(body).paddingBottom) || 0;
        const avail = card.getBoundingClientRect().bottom - pb - d.getBoundingClientRect().top;
        n = String(Math.max(1, Math.floor((avail + 3) / dlh)));
      } else {
        const tlh = parseFloat(getComputedStyle(ti).lineHeight) || parseFloat(getComputedStyle(ti).fontSize) * 1.15;
        n = Math.round(ti.getBoundingClientRect().height / tlh) >= 2 ? '2' : '3';
      }
      if (d.style.webkitLineClamp !== n) { d.style.webkitLineClamp = n; d.style.lineClamp = n; }
    });
  }
  renderVals() {
    const themes = {
      'Cinematic Ruby': { bg: '#050507', surf: '#0B0B0F', border: 'rgba(240, 237, 231, 0.15)', band: '#0B0B0F', bandBorder: 'rgba(240, 237, 231, 0.15)', txt: '#F0EDE7', sec: '#A3A8B2', muted: '#A3A8B2', sub: '#A3A8B2', placeholder: '#111116', line: '#282829', lineStrong: 'rgba(240, 237, 231, 0.3)', accent: '#FF355F', quietCta: true },
      'Lime': { bg: '#0A0A0C', surf: '#141419', border: '#26262E', band: '#0F0F13', bandBorder: '#1E1E25', txt: '#F2F1EE', sec: '#B4B4BD', muted: '#8E8E99', sub: '#C8C8CF', placeholder: '#1B1B22', line: '#2A2A33', accent: '#D4FF3F', lineStrong: 'rgba(255, 255, 255, 0.3)' },
      'Violet Night': { bg: '#0D0B14', surf: '#17131F', border: '#2A2438', band: '#120F1B', bandBorder: '#221C30', txt: '#F3F0FA', sec: '#BAB3CA', muted: '#958DA7', sub: '#D0CADD', placeholder: '#1F1A2B', line: '#2F2841', accent: '#A78BFA', lineStrong: 'rgba(255, 255, 255, 0.3)' },
      'Amethyst': { bg: '#140E21', surf: '#1E1630', border: '#35294C', band: '#1A1229', bandBorder: '#2C2142', txt: '#F7F2FF', sec: '#C6BBDB', muted: '#A396BA', sub: '#DACFEC', placeholder: '#281E3C', line: '#3B2F55', accent: '#C4A1FF', lineStrong: 'rgba(255, 255, 255, 0.3)' },
      'Neon Orchid': { bg: '#0B0A10', surf: '#16131C', border: '#2B2433', band: '#110E16', bandBorder: '#231D2A', txt: '#F6F1F8', sec: '#BDB3C2', muted: '#998F9F', sub: '#D3CAD8', placeholder: '#1F1A25', line: '#30283A', accent: '#E879F9', lineStrong: 'rgba(255, 255, 255, 0.3)' }
    };
    const t = themes[this.props.theme] || themes['Cinematic Ruby'];
    const acc = this.props.accent ?? t.accent;
    const tints = ['#6B2A63', '#2A35A8', '#0D5BC4', '#4B3A9E', '#12606B', '#6E35B5', '#9A4A16', '#1689B0', '#1E8C9A'];
    const hb = (hex, a) => { const h = hex.replace('#', ''); return 'rgba(' + parseInt(h.slice(0, 2), 16) + ', ' + parseInt(h.slice(2, 4), 16) + ', ' + parseInt(h.slice(4, 6), 16) + ', ' + a + ')'; };
    // tinted card background shared by Selected work and the games grid
    const tintBg = (c) => 'linear-gradient(165deg, ' + hb(c, 0.62) + ' 0%, ' + hb(c, 0.28) + ' 48%, ' + t.surf + ' 100%)';
    const motion = this.state.motion, step = this.state.step, sel = this.state.sel;
    const pr = this.state.pr || 0;
    const prOpen = this.state.prOpen !== false;
    const prs = [
      { title: 'Clarity over cleverness', lead: 'If a first-time user needs a tutorial, the design isn’t finished yet.',
        trade: 'I cut steps and features before adding new ones, even when a busier screen would look more impressive in a demo.',
        practice: 'On Swob, job seekers can apply to restaurant roles in minutes, with no resume, because every extra step was questioned.',
        projects: ['Swob', 'Flipped on Dogs'],
        ai: 'Generating layouts and copy variations so I can compare directions quickly.',
        me: 'Choosing the option a new visitor understands in seconds; cutting the rest.' },
      { title: 'Validate before you polish', lead: 'Rough and tested beats beautiful and assumed.',
        trade: 'I put clickable prototypes in front of users and stakeholders before investing in high-fidelity visuals.',
        practice: 'At Double Coconut I build interactive Figma prototypes and run usability tests, so teams agree on direction before development starts.',
        projects: ['Usability testing', 'Figma prototypes'],
        ai: 'Speeding up prototypes and summarising usability notes into clear patterns.',
        me: 'Deciding what the evidence really means and what must change because of it.' },
      { title: 'Systems that scale people', lead: 'One good component saves a hundred small decisions.',
        trade: 'I invest in reusable components and clear rules, even when a one-off screen would be faster today.',
        practice: 'Scalable design systems keep 20+ products consistent and help the designers I mentor work to the same quality bar.',
        projects: ['Design systems', 'Team of designers'],
        ai: 'Handling repetitive work: variants, layer names and the consistency checks.',
        me: 'Setting the rules, reviewing the quality and growing the people on my team.' },
      { title: 'Design for the player', lead: 'In games, how it feels matters as much as what it does.',
        trade: 'I prioritise speed, clear feedback and rules players can trust over decoration.',
        practice: 'From the Madden NFL 27 Companion to SoulKeep and EQL’s iLottery games, players need to act fast and trust what they see.',
        projects: ['Madden NFL 27 Companion', 'SoulKeep', 'EQL Games'],
        ai: 'Exploring concepts, themes and microcopy at speed across varied directions.',
        me: 'Protecting the feel, readability and the trust of the game for each player.' },
      { title: 'Ship, then keep learning', lead: 'Launch is where real feedback starts, not where design ends.',
        trade: 'I’d rather release a focused version and improve it with evidence than hold out for a perfect one.',
        practice: 'On products like Swob and the EA College Football Team Builder, I watch how people use key flows after release and refine them in small, measured steps.',
        projects: ['Swob', 'EA College Football'],
        ai: 'Summarising feedback, reviews and analytics notes into clear shared themes.',
        me: 'Deciding which signals matter the most and what we should change next time.' }
    ];
    const footBgVal = 'radial-gradient(70% 120% at 50% 0%, ' + hb(acc, 0.10) + ', transparent 70%), ' + t.surf;
    const c = t.quietCta ? { panel: t.surf, text: t.txt, border: t.border, btnBg: acc, btnTxt: t.bg, line: t.lineStrong } : { panel: acc, text: t.bg, border: acc, btnBg: t.bg, btnTxt: t.txt, line: t.bg };
    const w = this.state.w;
    const phone = w < 720, tablet = w >= 720 && w < 1024;
    // below this width the hero buttons stack and the work cards peek; from here up the buttons have a fixed size and the cards follow the games grid
    const smallPhone = w < 464;
    const allGames = this.gamesData(), tabGames = allGames.filter((x) => x.tab === (this.state.gTab || 'mobile'));
    const gShow = tabGames.length;
    const statColsN = phone ? 2 : 4;
    // all dividers share one weight and color; the lines above section titles use the primary color
    const divider = '1px solid ' + t.line, titleDivider = '1px solid ' + acc;
    return {
      t, c, divider, titleDivider, accent: acc, headerBg: hb(t.bg, 0.78),
      setRing: this.setRing, toTop: this.toTop, topOpacity: this.state.showTop ? 1 : 0, topShift: this.state.showTop ? '0' : '16px', topPointer: this.state.showTop ? 'auto' : 'none', topTab: this.state.showTop ? 0 : -1,
      setDot: this.setDot, setPulse: this.setPulse, setTicker: this.setTicker, setWall: this.setWall,
      // side by side: two equal columns, each as wide as the longer label; stacked on small phones: each button fills the row
      heroBtns: smallPhone ? { display: 'flex', flexDirection: 'column' } : { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', width: 'max-content' },
      heroBtnPad: smallPhone ? '0 16px' : '0 24px',
      heroBtnGap: smallPhone ? '16px' : '8px', heroShade: phone ? 'linear-gradient(rgba(5, 5, 7, 0.1), rgba(5, 5, 7, 0.1)), radial-gradient(ellipse 95% 60% at 50% 50%, rgba(5, 5, 7, 0.55) 0%, rgba(5, 5, 7, 0) 100%), linear-gradient(90deg, rgba(5, 5, 7, 0.66) 0%, rgba(5, 5, 7, 0.5) 100%)' : 'linear-gradient(rgba(5, 5, 7, 0.1), rgba(5, 5, 7, 0.1)), radial-gradient(ellipse 52% 62% at 26% 54%, rgba(5, 5, 7, 0.6) 0%, rgba(5, 5, 7, 0) 100%), linear-gradient(90deg, rgba(5, 5, 7, 0.84) 0%, rgba(5, 5, 7, 0.6) 45%, rgba(5, 5, 7, 0.3) 100%)', heroMinH: phone ? '600px' : 'clamp(640px, 56vw, 800px)',
      pauseTicker: this.pauseTicker, playTicker: this.playTicker, toggleMotion: this.toggleMotion,
      motion, motionLabel: motion ? 'Motion on' : 'Motion off', motionWord: motion ? 'on' : 'off', motionDot: motion ? acc : t.muted,
      ticker: [0, 1].flatMap(() => ['UX research', 'UI design', 'AI-assisted design', 'Prototyping', 'Design systems', 'Usability testing']).map((text, i) => ({ text, color: i % 2 ? 'transparent' : t.txt, stroke: i % 2 ? '1.5px ' + t.muted : '0' })),
      setRoot: this.setRoot, toggleMenu: this.toggleMenu, closeMenu: this.closeMenu, setMenu: this.setMenu,
      menuLabel: this.state.menuOpen ? 'Close menu' : 'Open menu',
      barTop: this.state.menuOpen ? 'translateY(3.5px) rotate(45deg)' : 'none',
      barBot: this.state.menuOpen ? 'translateY(-3.5px) rotate(-45deg)' : 'none',
      burgerBg: this.state.menuOpen ? t.txt : 'transparent', burgerBorder: t.txt, burgerInk: this.state.menuOpen ? t.bg : t.txt,
      isWide: !phone, isNarrow: phone, menuOpen: this.state.menuOpen, showMenu: phone && this.state.menuOpen,
      padX: phone ? '24px' : tablet ? '32px' : '40px',
      padY: phone ? '16px' : '28px',
      // home page section gap; the hero and the case study chapters keep caseY
      secY: phone || tablet ? '80px' : '160px', caseY: '80px',
      // section titles and their intro text share one 800px width on tablet; phone and desktop keep their own width
      headW: own => tablet ? '800px' : own,
      // gap between blocks inside one section: 80px on desktop (24px flex gap + 56px), 24px below that
      isDesk: !phone && !tablet, subGap: phone || tablet ? '0' : '56px',
      btnMax: phone ? '100%' : 'none',
      mailMax: phone ? '100%' : 'max-content',
      workCols: phone ? 1 : tablet ? 2 : 3,
      // from 464px up: same columns (2, 3 and 4) and gap as the games grid (gCols), so the two sections line up
      cardW: smallPhone ? '68.8%' : phone ? 'calc((100% - 16px) / 2)' : tablet ? 'calc((100% - 48px) / 3)' : 'calc((100% - 72px) / 4)', workGap: phone ? '16px' : tablet ? '24px' : '24px', arrowSize: '40px',
      setTrack: this.setTrack, setTrackBar: this.setTrackBar, workScroll: this.workScroll, workPrev: this.workPrev, workNext: this.workNext,
      stepCols: phone ? 1 : tablet ? 2 : 4,
      btnFlex: phone || tablet ? '1 1 200px' : '0 0 auto', btnW: phone || tablet ? 'auto' : '264px',
      skillCols: w < 420 ? 1 : 2,
      aboutDir: phone ? 'column' : 'row',
      projects: [
        { bgTint: '#653F9E', tags: 'Product design · UI/UX · Web', title: 'EA College Football Team Builder', desc: 'A web tool for building custom college football teams, from logos to full rosters.', tint: '#F6DCCF', cover: '[EA College Football cover image]', url: 'https://www.behance.net/gallery/259407573/EA-College-Football-Team-Builder', hasLive: true, live: 'https://www.ea.com/games/ea-sports-college-football/team-builder/landing', isSwob: false, isEA: true, isMadden: false, isSoul: false, isTea: false, isSkill: false, isEQL: false, isDogs: false, isToek: false, isFSG: false, coverLink: 'https://www.ea.com/games/ea-sports-college-football/team-builder/landing', coverLabel: 'EA College Football Team Builder — open the official page', hasCase: true, liveLabel: 'View live product ↗' },
        { bgTint: '#29319E', tags: 'iOS app · Mobile UX/UI · EA Sports', title: 'Madden NFL 27 Companion', desc: 'The official companion app for running Ultimate Team and Franchise leagues on the go.', tint: '#151A4A', cover: '', url: '', hasCase: false, hasLive: true, live: 'https://apps.apple.com/us/app/madden-nfl-27-companion/id1422882838', liveLabel: 'View on the App Store ↗', isSwob: false, isEA: false, isMadden: true, isSoul: false, isTea: false, isSkill: false, isEQL: false, isDogs: false, isToek: false, isFSG: false, coverLink: 'https://apps.apple.com/us/app/madden-nfl-27-companion/id1422882838', coverLabel: 'Madden NFL 27 Companion — open on the App Store' },
        { bgTint: '#288A9E', tags: 'Digital collectibles · Kids · Mobile', title: 'Toekenz × Baby Shark — Daily collectibles', desc: 'A kid-safe app where children collect and mint a new Baby Shark collectible every day.', tint: '#35DDFF', cover: '', url: '', hasCase: false, hasLive: true, live: 'https://www.pinkfong.com/en/', liveLabel: 'View official page ↗', isSwob: false, isEA: false, isMadden: false, isSoul: false, isTea: false, isSkill: false, isEQL: false, isDogs: false, isToek: true, isFSG: false, coverLink: 'https://www.pinkfong.com/en/', coverLabel: 'Toekenz × Baby Shark — open the official Baby Shark page' },
        { bgTint: '#9E8028', tags: 'Social deduction game · UI/UX · Mobile', title: 'Full Squad Gaming — Imposters & Frauds', desc: 'A social deduction game based on the hit show, where players unmask hidden Imposters and Frauds.', tint: '#111111', cover: '', url: '', hasCase: false, hasLive: true, live: 'https://www.fullsquadgaming.com/', liveLabel: 'Visit official site ↗', isSwob: false, isEA: false, isMadden: false, isSoul: false, isTea: false, isSkill: false, isEQL: false, isDogs: false, isToek: false, isFSG: true, coverLink: 'https://www.fullsquadgaming.com/', coverLabel: 'Full Squad Gaming — open the official site' },
        { bgTint: '#287B9E', tags: 'Interactive story · Web · Responsive', title: 'Tea Party — An Infinite Story', desc: 'An interactive storytelling experience that invites players into an endless adventure.', tint: '#2A1F3D', cover: '', url: '', hasCase: false, hasLive: true, live: 'https://tea-party.aninfinitestory.io/', liveLabel: 'Visit site ↗', isSwob: false, isEA: false, isMadden: false, isSoul: false, isTea: true, isSkill: false, isEQL: false, isDogs: false, isToek: false, isFSG: false, coverLink: 'https://tea-party.aninfinitestory.io/', coverLabel: 'Tea Party — An Infinite Story, open the website' },
        { bgTint: '#286D9E', tags: 'UX case study · Web · Figma', title: 'Swob — Job search website', desc: 'A restaurant hiring website that helps job seekers apply to top brands in minutes.', tint: '#DCE2FF', cover: '[Swob cover image]', url: 'https://www.behance.net/gallery/259203399/Swob', inSite: false, hasLive: true, live: 'https://swobapp.com/', isSwob: true, isEA: false, isMadden: false, isSoul: false, isTea: false, isSkill: false, isEQL: false, isDogs: false, isToek: false, isFSG: false, coverLink: 'https://www.behance.net/gallery/259203399/Swob', coverLabel: 'Swob — open the UX case study on Behance', hasCase: true, liveLabel: 'View live product ↗' },
        { bgTint: '#38319E', tags: 'Web game · Game UI/UX · Web3', title: 'Soulkeep — Tower defense game', desc: 'A Web3 tower defense game where every tower, spell and hero is a collectible NFT.', tint: '#1C1330', cover: '', url: '', hasCase: false, hasLive: true, live: 'https://splinterlands.com/soulkeep/play-now', liveLabel: 'Play now ↗', isSwob: false, isEA: false, isMadden: false, isSoul: true, isTea: false, isSkill: false, isEQL: false, isDogs: false, isToek: false, isFSG: false, coverLink: 'https://splinterlands.com/soulkeep/play-now', coverLabel: 'Soulkeep — play now on Splinterlands' },
        { bgTint: '#623F9E', tags: 'Gaming platform · Web app · UI/UX', title: 'SkillDukez — Skill-based gaming platform', desc: 'A competitive gaming platform with player wallets, chat, match results and history.', tint: '#1E1650', cover: '', url: '', hasCase: false, hasLive: true, live: 'https://qa.skilldukez.com/auth/login/', liveLabel: 'View live product ↗', isSwob: false, isEA: false, isMadden: false, isSoul: false, isTea: false, isSkill: true, isEQL: false, isDogs: false, isToek: false, isFSG: false, coverLink: 'https://qa.skilldukez.com/auth/login/', coverLabel: 'SkillDukez — open the website' },
        { bgTint: '#9E5928', tags: 'iLottery games · Mobile & web · Game UI', title: 'EQL Games — iLottery games', desc: 'Instant-win iLottery games for state lotteries, like the holiday hit Season’s Winnings.', tint: '#151A45', cover: '', url: '', hasCase: false, hasLive: true, live: 'https://www.eqlgames.com/games/', liveLabel: 'View the games ↗', isSwob: false, isEA: false, isMadden: false, isSoul: false, isTea: false, isSkill: false, isEQL: true, isDogs: false, isToek: false, isFSG: false, coverLink: 'https://www.eqlgames.com/games/', coverLabel: 'EQL Games — open the games page' },
        { bgTint: '#3F869E', tags: 'Learning game · Web · UI/UX', title: 'Flipped on Dogs — Daily dog-learning game', desc: 'A daily learning game that helps dog owners understand their dogs in quick lessons.', tint: '#1A1410', cover: '', url: '', hasCase: false, hasLive: true, live: 'https://flippedondogs.com/', liveLabel: 'View live product ↗', isSwob: false, isEA: false, isMadden: false, isSoul: false, isTea: false, isSkill: false, isEQL: false, isDogs: true, isToek: false, isFSG: false, coverLink: 'https://flippedondogs.com/', coverLabel: 'Flipped on Dogs — open the website' }
      ].map((p, i, a) => ({ ...p, cardBg: tintBg(p.bgTint), cardBorder: hb(p.bgTint, 0.5), target: p.inSite ? '_self' : '_blank', open: p.inSite ? this.openCase : (p.coverLink ? () => {} : (e) => e.preventDefault()), n: String(i + 1).padStart(2, '0'), delay: (i % (phone ? 1 : tablet ? 2 : 3)) * 110, move: (e) => this.tilt(e, e.currentTarget, true, acc, t.border), leave: (e) => this.tilt(e, e.currentTarget, false, acc, t.border), span: (tablet && i === a.length - 1 && a.length % 2 === 1) ? '1 / -1' : 'auto' })),
      expBandY: phone ? '24px' : '40px', expInX: phone ? '24px' : '40px', expHeadGap: phone ? '32px' : '40px', expRowPad: phone ? '24px' : '32px', expRowCols: phone ? 'minmax(0, 1fr)' : tablet ? '150px minmax(0, 1fr) auto' : '220px minmax(0, 1fr) auto', expTagAlign: phone ? 'flex-start' : 'flex-end', expChevMl: phone ? 'auto' : '8px', expIndent: phone ? '0' : tablet ? '182px' : '252px', expCols: phone ? 'minmax(0, 1fr)' : tablet ? '170px minmax(0, 1fr)' : '220px minmax(0, 1fr)',
      bulletCols: phone || tablet ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))',
      experience: [
        { when: 'Jul 2023 — Dec 2026', kind: 'Full-time', current: false, role: 'Senior UX/UI Designer', org: 'Double Coconut', bullets: [
          'Led the design of 20+ digital products, from early research to developer-ready interfaces.',
          'Managed and mentored a team of designers, ran design critiques and set quality standards.',
          'Conducted user research and translated the findings into personas, user flows and design decisions.',
          'Created wireframes and interactive Figma prototypes to validate ideas and align stakeholders early.',
          'Planned and ran usability tests, then refined the designs based on user behavior.',
          'Built and maintained scalable design systems to keep products consistent.',
          'Partnered with developers and product managers to balance product goals, constraints and deadlines.'
        ], aiTools: [], ai: [
          { k: 'Research', v: 'Organized interview, survey and usability findings into clear patterns and personas.' },
          { k: 'Concepts and prototypes', v: 'Explored ideas and built prototypes faster to get earlier feedback.' },
          { k: 'UX writing', v: 'Drafted interface copy, then edited every line for clarity, tone and accessibility.' },
          { k: 'Design systems', v: 'Created component variants, cleaned up files and kept components consistent.' },
          { k: 'Team adoption', v: 'Led AI adoption in the team with shared prompts and review steps to protect quality.' }
        ] },
        { when: 'Aug 2022 — Jul 2023', kind: 'Full-time', current: false, role: 'Mid-Level UX/UI Designer', org: 'Double Coconut', bullets: [
          'Owned the design of web and mobile products, from user research to developer-ready interfaces.',
          'Planned and ran usability tests and used the results to improve the designs.',
          'Built and maintained design systems with reusable components and shared patterns.',
          'Worked with product managers and developers to balance user needs and technical constraints.'
        ], aiTools: [], ai: [] },
        { when: 'Apr 2021 — Aug 2022', kind: 'Full-time', current: false, role: 'Junior UX/UI Designer', org: 'Double Coconut', bullets: [
          'Designed user flows and interfaces for mobile, web and game products.',
          'Turned requirements and research findings into wireframes and interactive Figma prototypes.',
          'Created UI components and applied shared design patterns to keep products consistent.',
          'Prepared design files for handoff and supported developers during implementation.'
        ], aiTools: [], ai: [] },
        { when: 'Aug 2020 — Nov 2021', kind: 'Freelance', current: false, role: 'UX/UI Designer', org: 'Upwork', bullets: [
          'Designed websites, landing pages and mobile app screens for clients in a range of industries.',
          'Turned client briefs into wireframes, prototypes and polished interfaces, refined through feedback.',
          'Managed projects from scope and timeline through to the final handoff of design files.'
        ], aiTools: [], ai: [] }
      ].map((x, i, a) => ({ ...x, hasBullets: x.bullets.length > 0, canOpen: x.bullets.length > 0 || x.ai.length > 0, hasAi: !!(x.ai && x.ai.length), delay: i * 90, dividerLight: i ? '1px solid rgba(5, 5, 7, 0.14)' : '0', rowPad: (i ? (phone ? '24px' : '32px') : '0') + ' 0 ' + (i < a.length - 1 ? (phone ? '24px' : '32px') : '0'),
        pid: 'exp-detail-' + i, openStr: (this.state.expOpen || {})[i] ? 'true' : 'false', rows: (this.state.expOpen || {})[i] ? '1fr' : '0fr', op: (this.state.expOpen || {})[i] ? 1 : 0, vis: (this.state.expOpen || {})[i] ? 'visible' : 'hidden', visDelay: (this.state.expOpen || {})[i] ? '0s' : '450ms',
        chevRot: (this.state.expOpen || {})[i] ? '180deg' : '0deg', chevBg: (this.state.expOpen || {})[i] ? '#050507' : 'rgba(5, 5, 7, 0.08)', chevFg: (this.state.expOpen || {})[i] ? '#F0EDE7' : '#050507',
        toggle: () => { const o = { ...(this.state.expOpen || {}) }; o[i] = !o[i]; this.setState({ expOpen: o }); } })),
      aiBg: hb(acc, 0.07), aiBorder: hb(acc, 0.35),
      education: [
        { when: 'May — Aug 2021', kind: 'Course', current: false, role: 'UX/UI Course (3 months)', org: 'Armenian Code Academy', bullets: [] },
        { when: 'Feb — May 2021', kind: 'Course', current: false, role: 'UX/UI Design Fundamentals', org: 'Armenian Code Academy', bullets: [] },
        { when: '2010 — 2014', kind: 'Degree', current: false, role: 'Bachelor’s Degree, Faculty of Cybernetics', org: 'National Polytechnic University of Armenia', bullets: [] }
      ].map((x, i) => ({ ...x, hasBullets: x.bullets.length > 0, delay: i * 90, divider: i ? divider : '0' })),
      statCols: phone ? 2 : 4,
      prAcc: phone, prTabs: !phone, setAccPanel: this.setAccPanel,
      prCols: phone ? 'minmax(0, 1fr)' : 'minmax(0, 5fr) minmax(0, 7fr)',
      rowCols: phone ? 'minmax(0, 1fr)' : '130px minmax(0, 1fr)',
      duoCols: phone || tablet ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))',
      gTabs: [['mobile', 'Mobile'], ['html5', 'Web / HTML5'], ['casino', 'Casino']].map(([k, label]) => { const on = (this.state.gTab || 'mobile') === k; return { label, count: allGames.filter((x) => x.tab === k).length, selected: on, pick: () => this.setState({ gTab: k }), bg: on ? t.txt : 'transparent', ink: on ? t.bg : t.txt, border: on ? t.txt : t.lineStrong }; }),
      gCols: `repeat(${phone ? 2 : tablet ? 3 : 4}, minmax(0, 1fr))`, gGap: phone ? '16px' : '24px', gPad: phone ? '12px' : '16px', gTitle: '16px', gCardH: phone ? '272px' : 'auto', gPh: '14px',
      games: tabGames.slice(0, gShow).map((p, i) => ({ ...p, href: p.link || '#games', hasLink: !!p.link, showArrow: !!p.link && !phone, cursor: p.link ? 'pointer' : 'default',
        click: p.link ? () => {} : (e) => { if (e && e.preventDefault) e.preventDefault(); },
        aria: p.title + ' by ' + p.studio + (p.link ? ' (opens in a new tab)' : ''),
        cardBg: tintBg(p.bgTint), hasThumb: !!p.thumb, noThumb: !p.thumb,
        ph: 'linear-gradient(160deg, #17181D 0%, #111216 60%, #0D0E12 100%)' })),
      gHoverIn: this.gHoverIn, gHoverOut: this.gHoverOut,
      footBg: footBgVal, setPanel: this.setPanel, setOrbit: this.setOrbit, setLoopPanel: this.setLoopPanel, setCasePanel: this.setCasePanel, setJourneyPanel: this.setJourneyPanel, setEmailText: this.setEmailText, setMailLine: this.setMailLine, mailHover: this.mailHover, mailLeave: this.mailLeave, telHover: this.telHover, telLeave: this.telLeave, setTelLine: this.setTelLine, toggleEmail: this.toggleEmail, copyEmail: this.copyEmail,
      emailOpen: !!this.state.emailOpen, copied: !!this.state.copied, notCopied: !this.state.copied,
      emailBg: this.state.emailOpen ? hb(t.txt, 0.06) : 'transparent',
      copyBg: this.state.copied ? t.txt : 'transparent', copyBorder: this.state.copied ? t.txt : t.lineStrong, copyInk: this.state.copied ? t.bg : c.text,
      copyLabel: this.state.copied ? 'Email address copied' : 'Copy email address',
      copyNote: this.state.copied ? 'Copied to clipboard' : 'Copy or write an email',
      copyNoteColor: this.state.copied ? acc : t.muted,
      copyLive: this.state.copied ? 'Email address copied to clipboard' : '',
      statBg: 'radial-gradient(80% 140% at 0% 0%, ' + hb(acc, 0.10) + ', transparent 60%), ' + t.surf,
      stats: [
        { v: '5+', l: 'Years of hands-on UX/UI work' },
        { v: '20+', l: 'Products designed end to end' }
      ].map((x, i, a) => ({ ...x, delay: i * 90, sep: i ? divider : '0', divider: (a.length > statColsN && i < a.length - statColsN) ? divider : '0', pb: (a.length > statColsN && i < a.length - statColsN) ? '16px' : '0', chars: x.v.split('').map((ch) => {
        const digit = /[0-9]/.test(ch), n = digit ? Number(ch) : 0, strip = [];
        if (digit) { for (let k = 0; k < 20 + n + 1; k++) strip.push(String(k % 10)); }
        return { ch, digit, plain: !digit, strip, final: digit ? '-' + ((20 + n) * 1.1).toFixed(2) + 'em' : '0' };
      }) })),
      principles: prs.map((p, i) => { const on = i === pr && (!phone || prOpen); return { ...p, n: '0' + (i + 1), selected: on,
        bg: on ? t.surf : 'transparent', border: on ? t.txt : t.border,
        numColor: on ? acc : t.muted, titleColor: t.txt, arrowOp: on ? 1 : 0,
        chev: (phone && i === pr && prOpen) ? '180deg' : '0deg',
        chevColor: on ? t.txt : t.muted,
        pick: (e) => { if (phone) { const it = e && e.currentTarget && e.currentTarget.closest ? e.currentTarget.closest('[data-pr-item]') : null; this.prAnchor = it ? { i, top: it.getBoundingClientRect().top } : null; if (i === pr) this.setState({ prOpen: !prOpen }); else this.setState({ pr: i, prOpen: true }); } else this.setState({ pr: i }); } }; }),
      cur: { ...prs[pr], n: '0' + (pr + 1) },
      caseOpen: !!this.state.cs, home: !this.state.cs, closeCase: this.closeCase, goHome: this.goHome,
      cs: (() => {
        const pi = this.state.csP || 0, ji = this.state.csJ || 0;
        const green = '#1E9E5A', amber = '#F5B83D';
        const tab = (labels, cur, key) => labels.map((label, i) => ({ label, on: i === cur, bg: i === cur ? acc : 'transparent', ink: i === cur ? t.bg : t.sec, pick: () => this.setState({ [key]: i }) }));
        const personas = [
          { ini: 'MR', name: 'Michael Read', role: 'Local restaurant manager · Employer', quote: 'I need an easy way to quickly find and hire the best candidates.',
            bio: ['38 years old', 'Lives in Nashville, TN', '10+ years in hospitality', 'Manages hiring and scheduling', 'Uses mobile during work', 'Values efficient hiring tools'],
            goals: 'Quickly find qualified restaurant staff while cutting hiring time and building a dependable team.',
            needs: 'Post jobs in minutes, find qualified candidates fast, schedule interviews with less effort and track every hiring stage in one place.',
            pains: 'Unqualified applications, delayed responses and slow scheduling hold hiring back, and staff shortages add pressure to daily operations.',
            apps: 'Poached Jobs, Gmail, Google Calendar, Google Maps, Slack',
            emp: ['I need dependable staff with relevant experience, flexible availability and the ability to start quickly.', 'Hiring should connect me with qualified candidates, so I can focus on running the restaurant.', 'Creates job listings, reviews applications, schedules interviews and talks to candidates throughout hiring.', 'Confident when hiring runs smoothly, but stressed when shortages and unqualified applicants disrupt the day.'] },
          { ini: 'EC', name: 'Emily Carter', role: 'Server at a local café · Job seeker', quote: 'I need a way to discover great jobs and hear back from real people.',
            bio: ['24 years old', 'Lives in Austin, TX', '2 years of restaurant experience', 'iPhone user, mobile first', 'Searches for jobs during breaks', 'Prefers quick, one-tap applications'],
            goals: 'Find better restaurant jobs with a faster and simpler hiring experience.',
            needs: 'Find nearby jobs quickly, apply in a few taps, track progress in real time and connect directly with hiring managers.',
            pains: 'Long applications, delayed replies and irrelevant listings complicate her search, so she often misses good opportunities.',
            apps: 'Indeed, Google Maps, Gmail, Calendar, Spotify, Uber',
            emp: ['I’m looking for restaurant jobs with good pay, flexible hours and an application I can finish on my phone in minutes.', 'Finding the right job should be easy and transparent, with all the details I need before I apply.', 'Searches nearby jobs daily, compares listings, applies on mobile and checks for updates regularly.', 'Eager to find a better-paying, more flexible job, but frustrated by slow replies and incomplete job details.'] }
        ];
        const p = personas[pi];
        const jr = [
          { stages: ['Discover', 'Explore', 'Hire', 'Manage', 'Onboarding'], emo: ['🙂 Motivated', '🤔 Interested', '😌 Confident', '🎯 Focused', '🥳 Satisfied'],
            goal: ['Faster hiring of quality candidates.', 'Review and identify suitable candidates.', 'Connect with and hire the right talent quickly.', 'Track candidates and the hiring pipeline.', 'Onboard new employees successfully.'],
            act: ['Signs up, sets up a profile, posts a job.', 'Explores and reviews candidates.', 'Shortlists and hires candidates.', 'Tracks applications, replies to messages.', 'Completes hiring and onboarding steps.'],
            th: ['“We need faster, more efficient hiring.”', '“These candidates match our needs.”', '“This looks promising. Move forward.”', '“I need better candidate visibility.”', '“Hope onboarding goes well.”'],
            pain: ['Slow hiring and low-quality applicants.', 'Time-consuming résumé screening.', 'Slow responses and scheduling friction.', 'Poor pipeline visibility.', 'Poor onboarding handoff.'],
            opp: ['Easy onboarding and job posting.', 'AI matching and filtering tools.', 'Automated interview scheduling.', 'Real-time dashboard and monitoring.', 'Onboarding and handoff tools.'] },
          { stages: ['Discover', 'Explore', 'Apply', 'Track', 'Get hired'], emo: ['🤔 Curious', '😊 Hopeful', '😌 Confident', '😃 Reassured', '🥳 Excited'],
            goal: ['Find a better way to search for jobs.', 'Evaluate relevant opportunities.', 'Submit an application quickly.', 'Stay updated on application progress.', 'Land an offer and start the new role.'],
            act: ['Signs up and onboards.', 'Browses and saves relevant jobs.', 'Applies and follows up.', 'Tracks applications, replies to messages.', 'Accepts the offer, starts the job.'],
            th: ['“I hope it’s easier than other job boards.”', '“These jobs match what I’m looking for.”', '“That was faster than expected.”', '“I like knowing my application status.”', '“Smooth and transparent process.”'],
            pain: ['Unsure about opportunity quality.', 'Too many irrelevant listings.', 'Re-entering the same info.', 'No updates after applying.', 'Employer response delays.'],
            opp: ['Personalized job recommendations.', 'Better matching, filters and details.', 'Fast applications and employer chat.', 'Application tracking and notifications.', 'Offer management and onboarding.'] }
        ][ji];
        const A = { icon: '✓', label: 'Available', color: green }, N = { icon: '✕', label: 'Not available', color: t.muted }, L = { icon: '◐', label: 'Limited', color: amber };
        const compRows = [['Mobile-first experience', A, A, A, A], ['Restaurant-focused platform', A, N, N, L], ['Quick apply', A, A, A, A], ['Application tracking', A, A, A, L], ['Applicant pre-screening', A, A, A, L], ['Interview scheduling', A, A, N, N], ['Direct employer messaging', A, A, L, N], ['QR code recruiting', A, N, N, N]];
        const gantt = [['Research', '8 weeks', 0.19, 1.68], ['Empathy mapping', '8 weeks', 0.49, 1.98], ['Ideation', '5 weeks', 1.44, 2.85], ['Wireframes & prototyping', '4 weeks', 1.99, 3.7], ['Usability testing', '4 weeks', 3.0, 4.41], ['Prototype & testing', '8 weeks', 3.0, 4.81], ['Final UI & presentation', '6 weeks', 4.0, 5.81]];
        const pct = (v) => (v / 6 * 100).toFixed(2) + '%';
        const quad = (name, axis, color, items, i) => ({ name, axis, items, ink: color, border: hb(color, 0.45), chip: hb(color, 0.4), chipBg: hb(color, 0.08), delay: i * 90 });
        return {
          heroCols: phone || tablet ? 'minmax(0, 1fr)' : 'minmax(0, 5fr) minmax(0, 6fr)',
          metaCols: phone ? 'repeat(2, minmax(0, 1fr))' : 'repeat(4, minmax(0, 1fr))',
          statCols: phone ? 'repeat(2, minmax(0, 1fr))' : 'repeat(4, minmax(0, 1fr))',
          twoCols: phone ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))',
          threeCols: phone ? 'minmax(0, 1fr)' : 'repeat(3, minmax(0, 1fr))',
          sixCols: phone ? 'repeat(2, minmax(0, 1fr))' : tablet ? 'repeat(3, minmax(0, 1fr))' : 'repeat(6, minmax(0, 1fr))',
          researchCols: phone || tablet ? 'minmax(0, 1fr)' : 'minmax(0, 7fr) minmax(0, 4fr)',
          personaCols: phone || tablet ? 'minmax(0, 1fr)' : 'minmax(0, 4fr) minmax(0, 7fr)',
          empCols: phone ? 'minmax(0, 1fr)' : tablet ? 'repeat(2, minmax(0, 1fr))' : 'repeat(4, minmax(0, 1fr))',
          iaCols: phone ? 'repeat(2, minmax(0, 1fr))' : tablet ? 'repeat(3, minmax(0, 1fr))' : 'repeat(5, minmax(0, 1fr))',
          dsCols: phone ? 'minmax(0, 1fr)' : 'minmax(0, 4fr) minmax(0, 7fr)',
          journeyDisplay: phone || tablet ? 'flex' : 'grid',
          hmwBg: 'radial-gradient(90% 120% at 100% 0%, ' + hb(acc, 0.12) + ', transparent 60%), ' + t.surf,
          track: hb(t.txt, 0.1), chipBg: hb(t.txt, 0.07),
          grid: 'repeating-linear-gradient(90deg, ' + t.border + ' 0 1px, transparent 1px calc(100% / 6))',
          meta: [{ k: 'My role', v: 'UX/UI Designer' }, { k: 'Timeline', v: '6 months' }, { k: 'Platform', v: 'Mobile-first responsive web' }, { k: 'Tools', v: 'Figma, Claude, Photoshop, Illustrator, Miro' }],
          stats: [['2 min', 'Average time to apply'], ['24 hr', 'Average time to first hire'], ['86%', 'More applicants than Indeed'], ['$0', 'For job seekers to get started']].map(([v, l], i) => ({ v, l, delay: i * 90, color: i === 0 ? acc : t.txt })),
          pains: [
            { who: 'Job seekers', tagBg: hb(acc, 0.14), tagInk: acc, items: ['A résumé is required before you can even start.', 'Long, clunky forms that are hard to finish on mobile.', 'No clear sign that a real person will ever reply.', 'Hard to find good restaurant jobs close to home.'], delay: 0 },
            { who: 'Employers', tagBg: hb(t.txt, 0.1), tagInk: t.txt, items: ['Constant turnover means hiring takes up valuable time.', 'Hours wasted screening applicants who aren’t a fit.', 'Costly job boards that take too long to deliver.', 'Little spare time to hire while running a busy floor.'], delay: 120 }
          ],
          hmw: ['Let anyone apply in minutes, without needing a résumé?', 'Make sure every applicant hears back from a real person?', 'Give managers access to pre-screened, qualified candidates?'].map((tx, i) => ({ n: '0' + (i + 1), t: tx })),
          flows: [
            { who: 'For job seekers', lead: 'No résumé needed. Apply in 2 minutes and hear back from real managers, not bots.', delay: 0, steps: [['Browse jobs', 'Find restaurant jobs nearby and filter by position, pay and schedule, with no account needed to browse.'], ['Apply in 2 minutes', 'No résumé required. Answer a few quick questions about experience and availability.'], ['Get hired', 'Hear back from real managers, schedule interviews and start the new job sooner.']].map(([tt, d], i) => ({ n: '0' + (i + 1), t: tt, d })) },
            { who: 'For employers', lead: 'Post jobs in minutes, reach local candidates and hire qualified workers.', delay: 120, steps: [['Post your job', 'Describe the role and let the AI assistant write a strong listing in under 2 minutes.'], ['Get your QR code', 'Place it in the window or on receipts to turn foot traffic into applicants automatically.'], ['Review & hire', 'Applicants are pre-screened with custom questions. Review them and schedule interviews instantly.']].map(([tt, d], i) => ({ n: '0' + (i + 1), t: tt, d })) }
          ],
          months: ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'],
          gantt: gantt.map(([name, w, a, b], i) => ({ name, w, left: pct(a), width: pct(b - a), delay: i * 80, bg: hb(acc, 0.12), border: hb(acc, 0.4) })),
          stages: [['Empathize', 'Understand user needs and pain points.'], ['Define', 'Identify the core problem to solve.'], ['Ideate', 'Generate and explore creative concepts.'], ['Prototype', 'Build interactive concepts to test ideas.'], ['Test', 'Validate ideas with real user feedback.'], ['Implement', 'Deliver the final design for development.']].map(([tt, d], i) => ({ n: '0' + (i + 1), t: tt, d, delay: i * 70 })),
          findings: [[72, 'of employers struggled to find candidates with the right skills and experience.'], [68, 'received applications that didn’t match the job requirements.'], [61, 'wanted a faster hiring process with fewer delays and clearer communication.'], [76, 'of job seekers expected quicker replies and regular updates on their application.'], [69, 'felt applications took too long and wanted a simpler process.'], [64, 'preferred applying for jobs on mobile.']].map(([v, tx], i) => ({ v: v + '%', w: v + '%', t: tx, divider: i ? divider : '0' })),
          pTabs: tab(['Employer · Michael', 'Job seeker · Emily'], pi, 'csP'),
          p: { ...p, blocks: [{ k: 'Goals', v: p.goals, color: acc }, { k: 'Needs', v: p.needs, color: t.muted }, { k: 'Pains', v: p.pains, color: t.muted }, { k: 'Apps used', v: p.apps, color: t.muted }],
            emp: ['Says', 'Thinks', 'Does', 'Feels'].map((k, i) => ({ k, v: p.emp[i], icon: ['❝', '◎', '▸', '♥'][i] })) },
          comp: { heads: ['Swob', 'Paradox', 'Indeed', 'Snagajob'].map((name, i) => ({ name, ink: i ? t.sec : acc })),
            rows: compRows.map((r, i) => ({ f: r[0], cells: r.slice(1), divider: i < compRows.length - 1 ? divider : '0', bg: 'linear-gradient(90deg, transparent 0 calc(1.4 / 5.4 * 100%), ' + hb(acc, 0.06) + ' calc(1.4 / 5.4 * 100%) calc(2.4 / 5.4 * 100%), transparent calc(2.4 / 5.4 * 100%))' })) },
          matrix: [
            quad('Quick wins', 'High impact · Low effort', green, ['Smart job search', 'Advanced search filters', 'One-tap applications', 'Saved job listings', 'Personalized job alerts', 'Verified employer profiles', 'Résumé upload support', 'Application status tracking', 'Favorite job listings'], 0),
            quad('Big bets', 'High impact · High effort', acc, ['AI-powered job matching', 'AI résumé analysis', 'Auto interview scheduling', 'Built-in video interviews', 'Employer dashboard', 'AI candidate recommendations', 'Multi-language support', 'ATS integration'], 1),
            quad('Nice to have', 'Low impact · Low effort', amber, ['Dark mode', 'Follow favorite companies', 'Social job sharing', 'Favorite employer list', 'Profile completion progress', 'Salary estimate calculator', 'Help center FAQs', 'Email notification preferences'], 2),
            quad('Later', 'Low impact · High effort', t.muted, ['AI career path planning', 'Community forums', 'Career coaching marketplace', 'Online learning courses', 'Candidate skill assessments', 'Recruiter CRM', 'Virtual career events', 'Workforce planning analytics'], 3)
          ],
          jTabs: tab(['Employers', 'Candidates'], ji, 'csJ'),
          journey: jr.stages.map((stage, i) => ({ stage, n: '0' + (i + 1), emo: jr.emo[i], rows: [{ k: 'Goal', v: jr.goal[i], color: t.muted }, { k: 'Actions', v: jr.act[i], color: t.muted }, { k: 'Thinking', v: jr.th[i], color: t.muted }, { k: 'Pain point', v: jr.pain[i], color: acc }, { k: 'Opportunity', v: jr.opp[i], color: green }] })),
          ia: [
            { root: 'Find a job', note: 'Job seeker app', cols: [{ h: 'Account', items: ['Verification', 'Chat flow', 'Submit application'] }, { h: 'Current jobs', items: ['Search', 'Filter nearby', 'Chat to apply', 'Favorite job'] }, { h: 'Applied jobs', items: ['Search', 'Filter', 'Book interview'] }, { h: 'Favorite jobs', items: ['Search', 'Filter nearby', 'Unfavorite', 'Chat to apply'] }, { h: 'Language', items: ['English', 'Spanish'] }] },
            { root: 'Hire workers', note: 'Employer app', cols: [{ h: 'Account', items: ['Verification', 'Create profile', 'Subscription', 'Create brand', 'Publish job'] }, { h: 'Profile', items: ['Manage account', 'Add business', 'Privacy policy', 'Sign out'] }, { h: 'Brands', items: ['Dashboard', 'Add new brand', 'Edit brand'] }, { h: 'Applicants', items: ['Invite', 'Decline', 'Filter', 'Location'] }, { h: 'Interviews', items: ['Invited', 'Interviewed', 'Hired', 'Declined'] }] }
          ],
          brand: [{ name: 'Azure Blue', hex: '#007BE5', ink: '#FFFFFF' }, { name: 'Cool Gray', hex: '#F3F5F8', ink: '#1A1D24' }],
          swatches: ['#FFFFFF', '#B7B9BC', '#5A697E', '#FF5E5C', '#FFB900', '#22C55E']
        };
      })(),
      pf: (() => {
        const ps = this.state.ps || 0;
        const stages = [
          { name: 'Discover', lvl: 3, tools: ['ChatGPT', 'UX Pilot'], ai: 'Synthesize interview notes, cluster feedback and draft research plans in minutes instead of days.', me: 'Choose which problems are worth solving and which users we need to hear from.' },
          { name: 'Define', lvl: 2, tools: ['ChatGPT', 'UX Pilot'], ai: 'Turn requirements into user flows, edge cases and user stories to review with the team.', me: 'Set priorities and the trade-offs the product will live with.' },
          { name: 'Design', lvl: 2, tools: ['Claude Design', 'Google Stitch', 'Figma AI'], ai: 'Explore layout directions, variants and copy options fast, so more ideas reach the table.', me: 'Shape the final interaction, hierarchy and visual craft that ships.' },
          { name: 'Validate', lvl: 2, tools: ['UX Pilot', 'ChatGPT'], ai: 'Draft test scripts, summarize sessions and surface patterns across usability findings.', me: 'Judge what the evidence means and decide what to change.' },
          { name: 'Handoff', lvl: 3, tools: ['Figma AI', 'Claude Design'], ai: 'Rename layers, build variants, check consistency and draft specs for engineering.', me: 'Review every detail with developers so quality holds after launch.' }
        ];
        const levels = ['', 'Light', 'Medium', 'Heavy'];
        const hues = ['#FF355F', '#FF4F9A', '#D45CFF', '#8F6BFF', '#5B8CFF'];
        const dotsFor = (n, on) => [0, 1, 2].map((k) => k < n ? on : hb(t.txt, 0.14));
        const cur = stages[ps];
        return {
          cols: phone || tablet ? 'minmax(0, 1fr)' : 'minmax(0, 7fr) minmax(0, 5fr)',
          panelCols: phone ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))',
          railDisplay: phone ? 'flex' : 'grid', loopGap: phone ? '16px' : '24px', panelDisplay: phone ? 'contents' : 'grid', roleInHead: !phone,
          hint: phone ? 'Tap a stage' : 'Select a stage, or let it play',
          skillCols: phone ? 'minmax(0, 1fr)' : '240px minmax(0, 1fr)', skillAlign: phone ? 'left' : 'right',
          chipBg: hb(t.txt, 0.03),
          skillGroups: [
            // same groups and items as the Skills section of the CV
            ['Research & strategy', ['User research', 'Usability testing', 'Information architecture', 'User-centered design'], 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.5 4.5'],
            ['Design', ['Interaction design', 'Visual design', 'Prototyping', 'Design systems', 'Motion design'], 'M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19 4 20zM14 6.5l3.5 3.5'],
            ['Tools', ['Figma', 'Webflow', 'Miro', 'Zeplin', 'Photoshop', 'Illustrator', 'After Effects'], 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM9 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'],
            ['AI tools', ['Claude Design', 'Figma AI', 'Google Stitch', 'UX Pilot', 'ChatGPT'], 'M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8L11 4zM19 15.5v5M16.5 18h5'],
            ['Leadership & collaboration', ['Team leadership', 'Mentoring', 'Design critique', 'Stakeholder communication', 'Developer handoff'], 'M9 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM2.5 20a6.5 6.5 0 0 1 13 0M16 5.3a3.5 3.5 0 0 1 0 6.4M18 14.6a6.5 6.5 0 0 1 3.5 5.4'],
            ['Other', ['Coding fundamentals (HTML, CSS, JavaScript, React basics)', 'Problem solving', 'Cross-functional collaboration'], 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14']
          ].map(([k, items, icon], i) => ({ k, items, icon, line: items.join(' · '), n: '0' + (i + 1) })),
          skills: ['User research', 'Information architecture', 'Wireframing & prototyping', 'UI & visual design', 'Design systems', 'Usability testing'],
          ai: ['Claude Design', 'Figma AI', 'Google Stitch', 'UX Pilot', 'ChatGPT', 'Claude', 'Midjourney'],
          tools: ['Figma', 'FigJam', 'Miro', 'Maze', 'Photoshop', 'Illustrator', 'Jira', 'Notion', 'HTML & CSS'],
          facts: [
            { k: 'Based in', v: 'Yerevan, Armenia', live: false },
            { k: 'Leading', v: 'Design team, Double Coconut', live: false },
            { k: 'Domains', v: 'B2B · B2C · SaaS · iGaming', live: false },
            { k: 'Status', v: 'Open to new projects', live: true }
          ],
          cardBg: 'radial-gradient(85% 70% at 100% 0%, ' + hb(acc, 0.14) + ' 0%, ' + hb(acc, 0.1204) + ' 10%, ' + hb(acc, 0.0924) + ' 22%, ' + hb(acc, 0.0672) + ' 34%, ' + hb(acc, 0.0448) + ' 46%, ' + hb(acc, 0.0266) + ' 58%, ' + hb(acc, 0.014) + ' 70%, ' + hb(acc, 0.0056) + ' 82%, ' + hb(acc, 0.0017) + ' 92%, ' + hb(acc, 0.0) + ' 100%), radial-gradient(80% 65% at 0% 100%, rgba(122, 92, 255, 0.06) 0%, rgba(122, 92, 255, 0.0516) 10%, rgba(122, 92, 255, 0.0396) 22%, rgba(122, 92, 255, 0.0288) 34%, rgba(122, 92, 255, 0.0192) 46%, rgba(122, 92, 255, 0.0114) 58%, rgba(122, 92, 255, 0.006) 70%, rgba(122, 92, 255, 0.0024) 82%, rgba(122, 92, 255, 0.0007) 92%, rgba(122, 92, 255, 0.0) 100%), radial-gradient(45% 35% at 92% 4%, rgba(255, 176, 140, 0.05) 0%, rgba(255, 176, 140, 0.043) 10%, rgba(255, 176, 140, 0.033) 22%, rgba(255, 176, 140, 0.024) 34%, rgba(255, 176, 140, 0.016) 46%, rgba(255, 176, 140, 0.0095) 58%, rgba(255, 176, 140, 0.005) 70%, rgba(255, 176, 140, 0.002) 82%, rgba(255, 176, 140, 0.0006) 92%, rgba(255, 176, 140, 0.0) 100%), linear-gradient(180deg, rgba(255, 255, 255, 0.018) 0%, rgba(255, 255, 255, 0.008) 14%, rgba(255, 255, 255, 0.003) 30%, rgba(255, 255, 255, 0) 45%), ' + t.surf,
          loopBg: 'radial-gradient(70% 95% at 0% 0%, ' + hb(acc, 0.11) + ' 0%, ' + hb(acc, 0.0946) + ' 10%, ' + hb(acc, 0.0726) + ' 22%, ' + hb(acc, 0.0528) + ' 34%, ' + hb(acc, 0.0352) + ' 46%, ' + hb(acc, 0.0209) + ' 58%, ' + hb(acc, 0.011) + ' 70%, ' + hb(acc, 0.0044) + ' 82%, ' + hb(acc, 0.0013) + ' 92%, ' + hb(acc, 0.0) + ' 100%), radial-gradient(65% 90% at 100% 100%, rgba(122, 92, 255, 0.05) 0%, rgba(122, 92, 255, 0.043) 10%, rgba(122, 92, 255, 0.033) 22%, rgba(122, 92, 255, 0.024) 34%, rgba(122, 92, 255, 0.016) 46%, rgba(122, 92, 255, 0.0095) 58%, rgba(122, 92, 255, 0.005) 70%, rgba(122, 92, 255, 0.002) 82%, rgba(122, 92, 255, 0.0006) 92%, rgba(122, 92, 255, 0.0) 100%), radial-gradient(35% 45% at 4% 6%, rgba(255, 176, 140, 0.04) 0%, rgba(255, 176, 140, 0.0344) 10%, rgba(255, 176, 140, 0.0264) 22%, rgba(255, 176, 140, 0.0192) 34%, rgba(255, 176, 140, 0.0128) 46%, rgba(255, 176, 140, 0.0076) 58%, rgba(255, 176, 140, 0.004) 70%, rgba(255, 176, 140, 0.0016) 82%, rgba(255, 176, 140, 0.0005) 92%, rgba(255, 176, 140, 0.0) 100%), linear-gradient(180deg, rgba(255, 255, 255, 0.018) 0%, rgba(255, 255, 255, 0.008) 14%, rgba(255, 255, 255, 0.003) 30%, rgba(255, 255, 255, 0) 45%), ' + t.surf,
          ring: 'conic-gradient(from 0deg, ' + acc + ', ' + hb(acc, 0) + ' 55%, ' + hb(t.txt, 0.25) + ' 80%, ' + acc + ')',
          aiBg: hb(acc, 0.07), aiBorder: hb(acc, 0.35),
          stages: stages.map((s, i) => ({ ...s, n: '0' + (i + 1), selected: i === ps,
            hue: hues[i], hueGlow: hb(hues[i], i === ps ? 0.9 : 0), dotOp: i === ps ? 1 : (i < ps ? 0.55 : 0.25),
            border: i === ps ? hb(hues[i], 0.55) : t.border,
            bg: i === ps ? 'radial-gradient(120% 90% at 0% 0%, ' + hb(hues[i], 0.26) + ' 0%, ' + hb(hues[i], 0.08) + ' 45%, ' + hb(hues[i], 0) + ' 80%), linear-gradient(160deg, ' + hb(hues[(i + 1) % 5], 0.06) + ', ' + hb(hues[(i + 1) % 5], 0) + ' 60%), ' + t.surf : 'linear-gradient(180deg, ' + hb(hues[i], 0.05) + ' 0%, ' + hb(hues[i], 0) + ' 55%), ' + t.bg,
            shadow: i === ps ? 'inset 0 1px 0 ' + hb('#FFFFFF', 0.08) + ', 0 12px 32px ' + hb(hues[i], 0.18) : 'inset 0 1px 0 ' + hb('#FFFFFF', 0.03),
            ghost: i === ps ? hb(hues[i], 0.45) : hb(t.txt, 0.06),
            pillBg: i === ps ? hues[i] : 'transparent', pillBorder: i === ps ? hues[i] : hb(t.txt, 0.14),
            numColor: i === ps ? '#0B0B0F' : t.muted, nameColor: i === ps ? t.txt : t.sec,
            barBg: 'linear-gradient(90deg, ' + hues[i] + ', ' + hues[(i + 1) % 5] + ')',
            dots: [0, 1, 2, 3, 4].map((k) => (i === ps && k <= i) ? hues[k] : hb(t.txt, 0.12)),
            pick: () => { this.loopLocked = true; this.setState({ ps: i }); } })),
          cur: { ...cur, level: levels[cur.lvl], dots: [0, 1, 2].map((k) => k < cur.lvl ? acc : 'rgba(5, 5, 7, 0.12)') }
        };
      })()
    };
  }

  render() {
    const v = this.renderVals();
    const aiRole = v.pf ? (
      <div style={{display: "flex", alignItems: "center", gap: "8px", marginTop: v.pf.roleInHead ? "0" : "auto", fontSize: "12px", fontWeight: "500", color: "#5C606A", whiteSpace: "nowrap"}}>
        <span>
          {"AI role"}
        </span>
        <span style={{display: "flex", gap: "4px"}}>
          {(v.pf.cur.dots || []).map((d, dIndex) => (
            <React.Fragment key={dIndex}>
              <span style={{width: "16px", height: "6px", borderRadius: "3px", background: d}} />
            </React.Fragment>
          ))}
        </span>
        <span style={{fontWeight: "600", color: v.t.bg}}>
          {v.pf.cur.level}
        </span>
      </div>
    ) : null;
    return (
    <div ref={v.setRoot} style={{fontFamily: "Inter, system-ui, sans-serif", fontWeight: "300", color: v.t.txt, background: v.t.bg, minHeight: "100vh", overflowX: "clip"}}>
      <div data-reveal="" data-delay="0" style={{position: "sticky", top: "0", zIndex: "20", background: v.headerBg, backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderBottom: v.divider}}>
        <header style={{maxWidth: "1240px", margin: "0 auto", padding: `${v.padY} ${v.padX}`, display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px"}}>
          <a href="#top" onClick={v.goHome} style={{display: "flex", flexDirection: "column", gap: "2px", textDecoration: "none"}}>
            <span role="img" aria-label="Gor Karapetyan" style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontWeight: "700", fontSize: "20px", lineHeight: "1.2", letterSpacing: "-0.02em", color: v.t.txt}}>
              {"G"}
              <span aria-hidden="true" style={{color: v.accent, margin: "0 1px"}}>
                {"/"}
              </span>
              {"K"}
            </span>
            <span style={{fontSize: "12px", fontWeight: "400", lineHeight: "1.3", letterSpacing: "0.02em", color: v.t.sec}}>
              {"UX/UI Designer"}
            </span>
          </a>
          {v.isWide ? (
            <>
              <nav aria-label="Main" style={{display: "flex", whiteSpace: "nowrap", gap: "clamp(20px, calc(20px + (100vw - 720px) * 0.2), 32px)", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", alignItems: "center"}}>
                <a href="#work" onClick={v.goHome} style={{textDecoration: "none", color: v.t.txt}}>
                  {"Work"}
                </a>
                <a href="#process" onClick={v.goHome} style={{textDecoration: "none", color: v.t.txt}}>
                  {"Approach"}
                </a>
                <a href="#experience" onClick={v.goHome} style={{textDecoration: "none", color: v.t.txt}}>
                  {"Experience"}
                </a>
                <a href="#profile" onClick={v.goHome} style={{textDecoration: "none", color: v.t.txt}}>
                  {"Profile"}
                </a>
                <a href="#contact" onClick={v.goHome} style={{textDecoration: "none", color: v.accent}}>
                  {"Let’s talk →"}
                </a>
                <div style={{display: "flex", alignItems: "center", gap: "16px"}}>
                  <a href="tel:+37496779933" aria-label="Call Gor Karapetyan" title="+374 96 77 99 33" style={{position: "relative", flex: "0 0 22px", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "22px", height: "40px", boxSizing: "border-box", borderRadius: "999px", border: "0", color: v.t.txt, textDecoration: "none"}}>
                    <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px"}} />
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 4h3.5l2 5-2.5 1.5a11 11 0 0 0 5.5 5.5L15 13.5l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                    </svg>
                  </a>
                  <a href="mailto:gorkarapetyan.info@gmail.com" target="_blank" rel="noopener" aria-label="Email Gor Karapetyan" title="gorkarapetyan.info@gmail.com" style={{position: "relative", flex: "0 0 22px", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "22px", height: "40px", boxSizing: "border-box", borderRadius: "999px", border: "0", color: v.t.txt, textDecoration: "none"}}>
                    <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px"}} />
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="5" width="18" height="14" rx="2.5" />
                      <path d="M4 7l8 6 8-6" />
                    </svg>
                  </a>
                </div>
              </nav>
            </>
          ) : null}
          {v.isNarrow ? (
            <>
              <div style={{display: "flex", alignItems: "center", gap: "16px"}}>
                <a href="tel:+37496779933" aria-label="Call Gor Karapetyan" title="+374 96 77 99 33" style={{position: "relative", flex: "0 0 22px", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "22px", height: "40px", boxSizing: "border-box", borderRadius: "999px", border: "0", color: v.t.txt, textDecoration: "none"}}>
                  <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px"}} />
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 4h3.5l2 5-2.5 1.5a11 11 0 0 0 5.5 5.5L15 13.5l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                  </svg>
                </a>
                <a href="mailto:gorkarapetyan.info@gmail.com" target="_blank" rel="noopener" aria-label="Email Gor Karapetyan" title="gorkarapetyan.info@gmail.com" style={{position: "relative", flex: "0 0 22px", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "22px", height: "40px", boxSizing: "border-box", borderRadius: "999px", border: "0", color: v.t.txt, textDecoration: "none"}}>
                  <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px"}} />
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="M4 7l8 6 8-6" />
                  </svg>
                </a>
                <button type="button" onClick={v.toggleMenu} aria-label={v.menuLabel} aria-expanded={v.menuOpen} style={{position: "relative", width: "40px", height: "40px", borderRadius: "999px", border: `1.5px solid ${v.burgerBorder}`, background: v.burgerBg, cursor: "pointer", padding: "0", transition: "background 400ms ease, border-color 400ms ease"}}>
                  <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                  <span aria-hidden="true" style={{position: "absolute", left: "10.5px", top: "14.5px", width: "16px", height: "2px", borderRadius: "2px", background: v.burgerInk, transform: v.barTop, transition: "transform 450ms cubic-bezier(.65,0,.35,1), background 400ms ease"}} />
                  <span aria-hidden="true" style={{position: "absolute", left: "10.5px", top: "21.5px", width: "16px", height: "2px", borderRadius: "2px", background: v.burgerInk, transform: v.barBot, transition: "transform 450ms cubic-bezier(.65,0,.35,1), background 400ms ease"}} />
                </button>
              </div>
            </>
          ) : null}
        </header>
        {v.showMenu ? (
          <>
            <div data-menu-scrim="" aria-hidden="true" onClick={v.closeMenu} style={{position: "absolute", top: "100%", left: "0", right: "0", height: "100vh", zIndex: "4", background: "rgba(5, 5, 7, 0.72)", touchAction: "none"}} />
            <nav ref={v.setMenu} aria-label="Mobile" style={{position: "absolute", top: "100%", left: "0", right: "0", zIndex: "5", boxSizing: "border-box", maxHeight: "calc(100vh - 80px)", overflowY: "auto", overscrollBehavior: "contain", padding: `8px ${v.padX} 24px`, background: v.t.bg, borderTop: v.divider, boxShadow: "0 28px 48px rgba(0, 0, 0, 0.55)", display: "flex", flexDirection: "column"}}>
              <a href="#work" onClick={v.closeMenu} data-menu-item="" style={{display: "flex", alignItems: "baseline", gap: "16px", height: "64px", flex: "0 0 64px", paddingTop: "16px", boxSizing: "border-box", borderBottom: v.divider, textDecoration: "none", color: v.t.txt, fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "30px", fontWeight: "700", letterSpacing: "-0.04em"}}>
                <span style={{fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", color: v.accent}}>
                  {"01"}
                </span>
                {"Work"}
              </a>
              <a href="#process" onClick={v.closeMenu} data-menu-item="" style={{display: "flex", alignItems: "baseline", gap: "16px", height: "64px", flex: "0 0 64px", paddingTop: "16px", boxSizing: "border-box", borderBottom: v.divider, textDecoration: "none", color: v.t.txt, fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "30px", fontWeight: "700", letterSpacing: "-0.04em"}}>
                <span style={{fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", color: v.accent}}>
                  {"02"}
                </span>
                {"Approach"}
              </a>
              <a href="#experience" onClick={v.closeMenu} data-menu-item="" style={{display: "flex", alignItems: "baseline", gap: "16px", height: "64px", flex: "0 0 64px", paddingTop: "16px", boxSizing: "border-box", borderBottom: v.divider, textDecoration: "none", color: v.t.txt, fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "30px", fontWeight: "700", letterSpacing: "-0.04em"}}>
                <span style={{fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", color: v.accent}}>
                  {"03"}
                </span>
                {"Experience"}
              </a>
              <a href="#profile" onClick={v.closeMenu} data-menu-item="" style={{display: "flex", alignItems: "baseline", gap: "16px", height: "64px", flex: "0 0 64px", paddingTop: "16px", boxSizing: "border-box", borderBottom: v.divider, textDecoration: "none", color: v.t.txt, fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "30px", fontWeight: "700", letterSpacing: "-0.04em"}}>
                <span style={{fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", color: v.accent}}>
                  {"04"}
                </span>
                {"Profile"}
              </a>
              <a href="#contact" onClick={v.closeMenu} data-menu-item="" style={{display: "flex", alignItems: "baseline", gap: "16px", height: "64px", flex: "0 0 64px", paddingTop: "16px", boxSizing: "border-box", borderBottom: "1px solid transparent", textDecoration: "none", color: v.accent, fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "30px", fontWeight: "700", letterSpacing: "-0.04em"}}>
                <span style={{fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", color: v.accent}}>
                  {"05"}
                </span>
                {"Let’s talk →"}
              </a>
            </nav>
          </>
        ) : null}
      </div>
      {v.home ? (
        <>
          <div data-hero="" style={{position: "relative", overflow: "hidden", isolation: "isolate"}}>
            <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", overflow: "hidden", pointerEvents: "none", background: v.t.bg}}>
              <link rel="preload" as="image" href="assets/hero-sheet.jpg" />
              <canvas ref={v.setWall} style={{position: "absolute", inset: "-6% -4%", width: "108%", height: "112%", transform: "perspective(1600px) rotateX(10deg)", transformOrigin: "50% 50%", opacity: "0"}} />
              <div style={{position: "absolute", inset: "0", background: v.heroShade}} />
              <div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(5, 5, 7, 0.9) 0%, rgba(5, 5, 7, 0) 10%, rgba(5, 5, 7, 0) 84%, #050507 100%)"}} />
            </div>
            <section id="top" style={{maxWidth: `calc(1240px + 2 * ${v.padX})`, margin: "0 auto", padding: `round(nearest, clamp(48px, 9vw, 96px), 8px) ${v.padX} ${v.caseY}`, minHeight: v.heroMinH, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", gap: "round(nearest, clamp(24px, 3.5vw, 32px), 8px)"}}>
              <div data-reveal="" data-delay="120" style={{display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "300", color: v.t.txt, textShadow: "0 1px 2px rgba(5, 5, 7, 0.9), 0 0 16px rgba(5, 5, 7, 0.85)"}}>
                <span aria-hidden="true" style={{position: "relative", flex: "0 0 10px", width: "10px", height: "10px", borderRadius: "50%", background: "#4ADE80"}}>
                  <span ref={v.setPulse} style={{position: "absolute", inset: "0", borderRadius: "50%", background: "#4ADE80", opacity: "0"}} />
                </span>
                {" Open to new opportunities "}
              </div>
              <h1 data-reveal="" data-delay="220" data-dist="48" style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(40px, 6.6vw, 96px)", lineHeight: "0.96", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", maxWidth: "1180px", textShadow: "0 2px 24px rgba(5, 5, 7, 0.6)"}}>
                {"UX/UI designer turning complex ideas into "}
                <span style={{color: "transparent", WebkitTextStroke: `1.5px ${v.t.muted}`}}>
                  {"simple products"}
                </span>
                {" people "}
                <span style={{color: v.accent}}>
                  {"love to use."}
                </span>
              </h1>
              <p data-reveal="" data-delay="380" style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.txt, maxWidth: "600px", textShadow: "0 1px 2px rgba(5, 5, 7, 0.9), 0 0 16px rgba(5, 5, 7, 0.85)"}}>
                {"I turn complex problems into simple interfaces — from research and user flows to polished, developer-ready UI. Based in Yerevan, Armenia, working worldwide."}
              </p>
              <div data-reveal="" data-delay="480" style={{...v.heroBtns, gap: v.heroBtnGap}}>
                <a href="#work" style={{position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", height: "40px", padding: v.heroBtnPad, whiteSpace: "nowrap", boxSizing: "border-box", borderRadius: "999px", background: v.accent, color: "#050507", textDecoration: "none", fontWeight: "500", fontSize: "14px", letterSpacing: "0", textTransform: "capitalize"}}>
                  <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                  {"View my work"}
                </a>
                <a href="assets/Gor-Karapetyan-CV.pdf" target="_blank" rel="noopener" style={{position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", height: "40px", padding: v.heroBtnPad, whiteSpace: "nowrap", boxSizing: "border-box", borderRadius: "999px", border: `1px solid ${v.t.txt}`, color: v.t.txt, textDecoration: "none", fontWeight: "500", fontSize: "14px", letterSpacing: "0", textTransform: "capitalize"}}>
                  <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                  {"Download résumé"}
                </a>
              </div>
            </section>
          </div>
          <div aria-hidden="true" onMouseEnter={v.pauseTicker} onMouseLeave={v.playTicker} style={{overflow: "hidden", borderTop: v.divider, borderBottom: v.divider, padding: "round(nearest, clamp(16px, 2.2vw, 24px), 8px) 0", marginBottom: v.secY}}>
            <div ref={v.setTicker} style={{display: "flex", width: "max-content", alignItems: "center", whiteSpace: "nowrap"}}>
              {(v.ticker || []).map((w, wIndex) => (
                <React.Fragment key={wIndex}>
                  <span style={{display: "inline-flex", alignItems: "center", gap: "round(nearest, clamp(16px, 3vw, 40px), 8px)", paddingRight: "round(nearest, clamp(16px, 3vw, 40px), 8px)", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(26px, 4.4vw, 60px)", fontWeight: "700", letterSpacing: "-0.04em", textTransform: "uppercase", lineHeight: "1", color: w.color, WebkitTextStroke: w.stroke}}>
                    {w.text}
                    <span style={{fontSize: "0.4em", color: v.accent, WebkitTextStroke: "0"}}>
                      {"◆"}
                    </span>
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>
          <section id="work" style={{maxWidth: "1240px", margin: "0 auto", padding: `0 ${v.padX} ${v.secY}`}}>
            <div style={{display: "flex", flexWrap: "nowrap", justifyContent: "space-between", alignItems: "center", gap: "8px 16px", borderTop: v.titleDivider, paddingTop: "16px", marginBottom: "48px"}}>
              <div style={{display: "flex", flexDirection: "column", gap: "8px", minWidth: "0"}}>
                <h2 data-reveal="" data-anim="words" style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.04em", fontWeight: "700"}}>
                  <span data-wi="" style={{display: "inline-block"}}>
                    {"Selected"}
                  </span>
                  {" "}
                  <span data-wi="" style={{display: "inline-block"}}>
                    {"work"}
                  </span>
                </h2>
              </div>
              <div style={{flex: "0 0 auto", display: "flex", gap: "8px"}}>
                <button type="button" onClick={v.workPrev} aria-label="Previous projects" style={{position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", width: v.arrowSize, height: v.arrowSize, borderRadius: "50%", border: `1px solid ${v.t.lineStrong}`, background: "transparent", color: v.t.txt, cursor: "pointer", padding: "0", transition: "background 250ms ease, border-color 250ms ease"}}>
                  <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                </button>
                <button type="button" onClick={v.workNext} aria-label="Next projects" style={{position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", width: v.arrowSize, height: v.arrowSize, borderRadius: "50%", border: `1px solid ${v.t.lineStrong}`, background: "transparent", color: v.t.txt, cursor: "pointer", padding: "0", transition: "background 250ms ease, border-color 250ms ease"}}>
                  <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
            <div ref={v.setTrack} onScroll={v.workScroll} role="region" aria-label="Selected work, scroll sideways" tabIndex="0" style={{display: "flex", gap: v.workGap, overflowX: "auto", overflowY: "visible", scrollSnapType: "x mandatory", scrollBehavior: "smooth", scrollbarWidth: "none", WebkitOverflowScrolling: "touch", padding: "16px 0 16px", margin: "-16px 0 0", outline: "none"}}>
              {(v.projects || []).map((p, pIndex) => (
                <React.Fragment key={pIndex}>
                  <article data-reveal="" data-delay={p.delay} onMouseMove={p.move} onMouseLeave={p.leave} style={{flex: `0 0 ${v.cardW}`, scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "12px", boxSizing: "border-box", padding: "16px", background: p.cardBg, border: "0", borderRadius: "clamp(18px, 2.4vw, 26px)", boxShadow: "0 12px 32px rgba(0, 0, 0, 0.35)", color: v.t.txt, minWidth: "0"}}>
                    <a href={p.coverLink} target={p.target} rel="noopener" onClick={p.open} aria-label={p.coverLabel} style={{display: "block", borderRadius: "clamp(10px, 1.6vw, 16px)", overflow: "hidden", background: p.tint, aspectRatio: "808 / 560", textDecoration: "none", transform: "translateZ(0)"}} data-reveal="" data-anim="wipe" data-delay={p.delay}>
                      {p.isSwob ? (
                        <>
                          <img src="assets/swob-main-cover-tuned.jpg" alt="Swob: Brought Hiring Into the Future, with three app screens" style={{display: "block", width: "100%", height: "100%", objectFit: "cover"}} />
                        </>
                      ) : null}
                      {p.isMadden ? (
                        <>
                          <img src="assets/madden-companion-cover.jpg" alt="Madden NFL 27 Companion app icon and screens" style={{display: "block", width: "100%", height: "100%", objectFit: "cover"}} />
                        </>
                      ) : null}
                      {p.isSoul ? (
                        <>
                          <img src="assets/soulkeep-cover.jpg" alt="Soulkeep tower defense game home screen" style={{display: "block", width: "100%", height: "100%", objectFit: "cover"}} />
                        </>
                      ) : null}
                      {p.isTea ? (
                        <>
                          <img src="assets/teaparty-banner.jpg" alt="Tea Party: An Infinite Story Experience home screen" style={{display: "block", width: "100%", height: "100%", objectFit: "cover"}} />
                        </>
                      ) : null}
                      {p.isSkill ? (
                        <>
                          <img src="assets/skilldukez-banner.jpg" alt="SkillDukez game banner: Play, Compete, Win, with Solitaire and Sudoku" style={{display: "block", width: "100%", height: "100%", objectFit: "cover"}} />
                        </>
                      ) : null}
                      {p.isEQL ? (
                        <>
                          <img src="assets/eql-seasons-winnings.jpg" alt="Season's Winnings game screens by EQL Games" style={{display: "block", width: "100%", height: "100%", objectFit: "cover"}} />
                        </>
                      ) : null}
                      {p.isDogs ? (
                        <>
                          <img src="assets/flipped-on-dogs-cover.jpg" alt="Flipped on Dogs landing page design" style={{display: "block", width: "100%", height: "100%", objectFit: "cover"}} />
                        </>
                      ) : null}
                      {p.isToek ? (
                        <>
                          <img src="assets/toekenz-baby-shark.png" alt="Toekenz × Baby Shark loading screen with the Toekenz logo and Baby Shark under the sea" style={{display: "block", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.95)"}} />
                        </>
                      ) : null}
                      {p.isFSG ? (
                        <>
                          <img src="assets/fullsquad.jpg" alt="Full Squad Gaming logo with two player avatars" style={{display: "block", width: "100%", height: "100%", objectFit: "cover"}} />
                        </>
                      ) : null}
                      {p.isEA ? (
                        <>
                          <img src="assets/ea-cfb27-cover.jpg" alt="EA Sports College Football 27 Team Builder" style={{display: "block", width: "100%", height: "100%", objectFit: "cover"}} />
                        </>
                      ) : null}
                    </a>
                    <div style={{flex: "1 1 auto", display: "flex", flexDirection: "column", gap: "8px", padding: "0"}}>
                      <div style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                        {p.tags}
                      </div>
                      <div style={{display: "flex", alignItems: "baseline", gap: "8px"}}>
                        <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "12px", fontWeight: "700", color: v.accent}}>
                          {p.n}
                        </span>
                        <h3 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(18px, 1.9vw, 21px)", letterSpacing: "-0.04em", fontWeight: "700"}}>
                          {p.title}
                        </h3>
                      </div>
                      <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sec, display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: "2", lineClamp: "2", overflow: "hidden"}}>
                        {p.desc}
                      </p>
                      <div style={{marginTop: "auto", paddingTop: "0", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 16px"}}>
                        {p.hasCase ? (
                          <>
                            <a href={p.url} target={p.target} rel="noopener" onClick={p.open} style={{position: "relative", display: "inline-flex", alignItems: "center", minHeight: "40px", fontSize: "14px", fontWeight: "400", color: v.accent, textDecoration: "none", textTransform: "capitalize"}}>
                              <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                              {"Read case study →"}
                            </a>
                          </>
                        ) : null}
                        {p.hasLive ? (
                          <>
                            <a href={p.live} target="_blank" rel="noopener" style={{position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", height: "32px", padding: "0 12px", boxSizing: "border-box", borderRadius: "999px", border: `1px solid ${v.t.lineStrong}`, fontSize: "12px", fontWeight: "400", lineHeight: "1", whiteSpace: "nowrap", color: v.t.txt, textDecoration: "none", textTransform: "capitalize"}}>
                              <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-12px -8px", borderRadius: "inherit"}} />
                              {p.liveLabel}
                            </a>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </React.Fragment>
              ))}
            </div>
            <div aria-hidden="true" style={{position: "relative", height: "2px", marginTop: "32px", borderRadius: "1px", background: v.t.line, overflow: "hidden"}}>
              <div ref={v.setTrackBar} style={{position: "absolute", top: "0", bottom: "0", left: "0", width: "30%", borderRadius: "1px", background: v.t.txt, transition: "left 180ms linear, width 180ms linear"}} />
            </div>
          </section>
          <section id="games" style={{maxWidth: "1240px", margin: "0 auto", padding: `0 ${v.padX} ${v.secY}`}}>
            <div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "24px 16px", borderTop: v.titleDivider, paddingTop: "16px", marginBottom: "48px"}}>
              <h2 data-reveal="" data-anim="words" style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.04em", fontWeight: "700"}}>
                <span data-wi="" style={{display: "inline-block"}}>
                  {"Games"}
                </span>
                {" "}
                <span data-wi="" style={{display: "inline-block"}}>
                  {"I"}
                </span>
                {" "}
                <span data-wi="" style={{display: "inline-block"}}>
                  {"helped"}
                </span>
                {" "}
                <span data-wi="" style={{display: "inline-block"}}>
                  {"build"}
                </span>
              </h2>
              <div role="tablist" aria-label="Game platforms" style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                {(v.gTabs || []).map((g, gIndex) => (
                  <React.Fragment key={gIndex}>
                    <button type="button" role="tab" aria-selected={g.selected} onClick={g.pick} style={{position: "relative", display: "inline-flex", alignItems: "center", gap: "8px", height: "40px", boxSizing: "border-box", padding: "0 16px", borderRadius: "999px", border: `1px solid ${g.border}`, background: g.bg, color: g.ink, font: "inherit", fontSize: "14px", fontWeight: "500", cursor: "pointer", whiteSpace: "nowrap", transition: "background 250ms ease, color 250ms ease, border-color 250ms ease"}}>
                      <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                      {g.label}
                      <span style={{fontSize: "12px", fontWeight: "600", opacity: "0.6"}}>
                        {g.count}
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div data-games-grid="" style={{display: "grid", gridTemplateColumns: v.gCols, gap: v.gGap}}>
              {(v.games || []).map((p, pIndex) => (
                <React.Fragment key={pIndex}>
                  <a data-game="" href={p.href} target="_blank" rel="noopener" onClick={p.click} onMouseEnter={v.gHoverIn} onMouseLeave={v.gHoverOut} aria-label={p.aria} style={{display: "flex", flexDirection: "column", minWidth: "0", height: v.gCardH, boxSizing: "border-box", padding: `${v.gPad} ${v.gPad} 0`, borderRadius: "clamp(18px, 2.4vw, 26px)", border: "0", boxShadow: "0 12px 32px rgba(0, 0, 0, 0.35)", background: p.cardBg, overflow: "hidden", textDecoration: "none", color: v.t.txt, cursor: p.cursor}}>
                    <div data-gimgwrap="" style={{position: "relative", flex: "0 0 auto", aspectRatio: "800 / 578", borderRadius: "clamp(12px, 1.6vw, 18px)", background: p.ph, overflow: "hidden"}}>
                      {p.hasThumb ? (
                        <>
                          <img data-gimg="" src={p.thumb} alt="" loading="lazy" style={{display: "block", width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 60%"}} />
                        </>
                      ) : null}
                      <div data-gsheen="" aria-hidden="true" style={{position: "absolute", top: "-20%", bottom: "-20%", left: "-40%", width: "24%", background: "rgba(255, 255, 255, 0.12)", transform: "skewX(-18deg)", pointerEvents: "none"}} />
                      {p.noThumb ? (
                        <>
                          <span aria-hidden="true" style={{position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", textAlign: "center", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: v.gPh, fontWeight: "700", letterSpacing: "-0.04em", color: v.t.sec}}>
                            {p.title}
                          </span>
                        </>
                      ) : null}
                    </div>
                    <div data-gbody="" style={{display: "flex", flexDirection: "column", gap: "8px", padding: `12px 0 ${v.gPad}`, flex: "1 1 auto", minHeight: "0"}}>
                      <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent}}>
                        {p.studio}
                      </span>
                      <span style={{display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "8px", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: v.gTitle, fontWeight: "700", letterSpacing: "-0.04em", lineHeight: "1.15"}}>
                        <span data-gtitle="" style={{display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: "2", lineClamp: "2", overflow: "hidden", minWidth: "0"}}>
                          {p.title}
                        </span>
                        {p.showArrow ? (
                          <>
                            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={v.t.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-garrow="" style={{flex: "0 0 16px", marginTop: "3px"}}>
                              <path d="M7 17L17 7M8 7h9v9" />
                            </svg>
                          </>
                        ) : null}
                      </span>
                      <span data-gdesc="" title={p.desc} style={{display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: "2", lineClamp: "2", overflow: "hidden", fontSize: "12px", fontWeight: "300", lineHeight: "1.6", color: v.t.sec}}>
                        {p.desc}
                      </span>
                    </div>
                  </a>
                </React.Fragment>
              ))}
            </div>
          </section>
          <section id="process" aria-labelledby="approach-title" style={{color: v.t.txt}}>
            <div style={{maxWidth: "1240px", margin: "0 auto", padding: `0 ${v.padX}`, display: "flex", flexDirection: "column", gap: "24px"}}>
              <div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px 48px"}}>
                <div style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("760px")}}>
                  <span style={{fontSize: "12px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent}}>
                    {"How I think"}
                  </span>
                  <h2 data-reveal="" data-anim="words" id="approach-title" style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", lineHeight: "1.08", letterSpacing: "-0.04em", fontWeight: "700"}}>
                    <span data-wi="" style={{display: "inline-block"}}>
                      {"Not"}
                    </span>
                    {" "}
                    <span data-wi="" style={{display: "inline-block"}}>
                      {"a"}
                    </span>
                    {" "}
                    <span data-wi="" style={{display: "inline-block"}}>
                      {"process"}
                    </span>
                    {" "}
                    <span data-wi="" style={{display: "inline-block"}}>
                      {"diagram."}
                    </span>
                    {" "}
                    <span data-wi="" style={{display: "inline-block"}}>
                      {"The"}
                    </span>
                    {" "}
                    <span data-wi="" style={{display: "inline-block"}}>
                      {"principles"}
                    </span>
                    {" "}
                    <span data-wi="" style={{display: "inline-block"}}>
                      {"behind"}
                    </span>
                    {" "}
                    <span data-wi="" style={{display: "inline-block"}}>
                      {"my"}
                    </span>
                    {" "}
                    <span data-wi="" style={{display: "inline-block"}}>
                      {"decisions."}
                    </span>
                  </h2>
                </div>
                <p data-reveal="" data-delay="120" style={{margin: "0", maxWidth: v.headW("400px"), fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sec}}>
                  {"Every team follows a process. What sets designers apart is judgement: the trade-offs we make, and knowing where AI helps and where a human call matters."}
                </p>
              </div>
              <div style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px", margin: `${v.subGap} calc(50% - 50vw) ${v.isDesk ? v.subGap : "8px"}`, padding: "16px calc(50vw - 50%)", borderTop: v.divider, borderBottom: v.divider}}>
                {(v.stats || []).map((st, stIndex) => (
                  <React.Fragment key={stIndex}>
                    <div data-reveal="" data-delay={st.delay} style={{display: "flex", flexDirection: "column", gap: "0"}}>
                      <span role="img" aria-label={st.v} style={{display: "inline-flex", alignItems: "flex-start", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(36px, 4.4vw, 52px)", fontWeight: "700", letterSpacing: "-0.04em", lineHeight: "1.1", color: v.t.txt}}>
                        {(st.chars || []).map((c, cIndex) => (
                          <React.Fragment key={cIndex}>
                            {c.digit ? (
                              <>
                                <span aria-hidden="true" style={{display: "inline-block", height: "1.1em", overflow: "hidden"}}>
                                  <span data-slot="" data-final={c.final} style={{display: "flex", flexDirection: "column", transform: `translateY(${c.final})`}}>
                                    {(c.strip || []).map((d, dIndex) => (
                                      <React.Fragment key={dIndex}>
                                        <span style={{display: "block", height: "1.1em", lineHeight: "1.1em"}}>
                                          {d}
                                        </span>
                                      </React.Fragment>
                                    ))}
                                  </span>
                                </span>
                              </>
                            ) : null}
                            {c.plain ? (
                              <>
                                <span aria-hidden="true" style={{display: "inline-block", height: "1.1em"}}>
                                  {c.ch}
                                </span>
                              </>
                            ) : null}
                          </React.Fragment>
                        ))}
                      </span>
                      <span style={{fontSize: "14px", fontWeight: "300", lineHeight: "1.5", color: v.t.sec}}>
                        {st.l}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
              {v.prTabs ? (
                <>
                  <div style={{display: "grid", gridTemplateColumns: v.prCols, gap: "24px", alignItems: "stretch"}}>
                    <div role="tablist" aria-label="Design principles" data-reveal="" style={{display: "grid", gridAutoRows: "1fr", gap: "8px", height: "100%"}}>
                      {(v.principles || []).map((p, pIndex) => (
                        <React.Fragment key={pIndex}>
                          <button type="button" role="tab" aria-selected={p.selected} onClick={p.pick} style={{display: "flex", alignItems: "center", gap: "16px", width: "100%", minHeight: "64px", padding: "24px", boxSizing: "border-box", borderRadius: "16px", border: `1px solid ${p.border}`, background: p.bg, color: v.t.txt, font: "inherit", textAlign: "left", cursor: "pointer", transition: "background 300ms ease, border-color 300ms ease"}}>
                            <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", fontWeight: "700", color: p.numColor}}>
                              {p.n}
                            </span>
                            <span style={{flex: "1 1 auto", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(18px, 1.9vw, 21px)", fontWeight: "700", letterSpacing: "-0.04em", color: p.titleColor}}>
                              {p.title}
                            </span>
                            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={p.numColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{opacity: p.arrowOp, transition: "opacity 300ms ease"}}>
                              <path d="M4 9h10M10 5l4 4-4 4" />
                            </svg>
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                    {/* every principle is laid out in the same three rows and only the selected one is visible, so the height never changes */}
                    <div role="tabpanel" data-reveal="" data-delay="150" style={{display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gridTemplateRows: "repeat(3, auto)", gap: "24px", padding: "24px", boxSizing: "border-box", borderRadius: "22px", background: v.t.surf, border: `1px solid ${v.t.border}`, minWidth: "0"}}>
                      {(v.principles || []).map((p, pIndex) => (
                        <React.Fragment key={pIndex}>
                          <div ref={p.selected ? v.setPanel : null} aria-hidden={!p.selected} style={{gridColumn: "1", gridRow: "1 / 4", display: "grid", gridTemplateRows: "subgrid", gap: "24px", minWidth: "0", visibility: p.selected ? "visible" : "hidden"}}>
                            <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
                              <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                                {"Principle "}{p.n}
                              </span>
                              <h3 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(26px, 3vw, 34px)", lineHeight: "1.1", letterSpacing: "-0.04em", fontWeight: "700"}}>
                                {p.title}
                              </h3>
                              <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sub}}>
                                {p.lead}
                              </p>
                            </div>
                            <div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                              <div style={{display: "grid", gridTemplateColumns: v.rowCols, gap: "8px 24px"}}>
                                <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent, paddingTop: "4px"}}>
                                  {"The trade-off"}
                                </span>
                                <span style={{fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sub}}>
                                  {p.trade}
                                </span>
                              </div>
                              <div style={{display: "grid", gridTemplateColumns: v.rowCols, gap: "8px 24px"}}>
                                <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent, paddingTop: "4px"}}>
                                  {"In practice"}
                                </span>
                                <div style={{display: "flex", flexDirection: "column", gap: "24px"}}>
                                  <span style={{fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sub}}>
                                    {p.practice}
                                  </span>
                                  <div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>
                                    {(p.projects || []).map((pj, pjIndex) => (
                                      <React.Fragment key={pjIndex}>
                                        <span style={{display: "inline-flex", alignItems: "center", height: "32px", padding: "0 16px", borderRadius: "999px", border: `1px solid ${v.t.lineStrong}`, fontSize: "13px", fontWeight: "500", color: v.t.txt}}>
                                          {pj}
                                        </span>
                                      </React.Fragment>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div style={{display: "grid", gridTemplateColumns: v.duoCols, gridAutoRows: "1fr", gap: "16px", alignItems: "stretch"}}>
                              <div style={{display: "flex", flexDirection: "column", gap: "8px", padding: "24px", borderRadius: "16px", background: v.t.txt, border: "0"}}>
                                <span style={{display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent}}>
                                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={v.accent} strokeWidth="2" strokeLinejoin="round">
                                    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                                  </svg>
                                  {"Where AI helps"}
                                </span>
                                <span style={{fontSize: "14px", fontWeight: "400", lineHeight: "1.6", color: "#3C3F47"}}>
                                  {p.ai}
                                </span>
                              </div>
                              <div style={{display: "flex", flexDirection: "column", gap: "8px", padding: "24px", borderRadius: "16px", background: "#1C1D23", border: "0"}}>
                                <span style={{display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.txt}}>
                                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={v.t.txt} strokeWidth="2" strokeLinecap="round">
                                    <circle cx="12" cy="8" r="4" />
                                    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
                                  </svg>
                                  {"Where I decide"}
                                </span>
                                <span style={{fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sub}}>
                                  {p.me}
                                </span>
                              </div>
                            </div>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </>
              ) : null}
              {v.prAcc ? (
                <>
                  <div role="list" aria-label="Design principles" data-reveal="" style={{display: "flex", flexDirection: "column", gap: "8px"}}>
                    {(v.principles || []).map((p, pIndex) => (
                      <React.Fragment key={pIndex}>
                        <div role="listitem" data-pr-item="" style={{borderRadius: "16px", border: `1px solid ${p.border}`, background: p.bg, overflow: "hidden", transition: "background 300ms ease, border-color 300ms ease"}}>
                          <button type="button" aria-expanded={p.selected} onClick={p.pick} style={{display: "flex", alignItems: "center", gap: "16px", width: "100%", minHeight: "92px", padding: "24px", boxSizing: "border-box", border: "0", background: "transparent", color: v.t.txt, font: "inherit", textAlign: "left", cursor: "pointer"}}>
                            <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", fontWeight: "700", color: p.numColor}}>
                              {p.n}
                            </span>
                            <span style={{flex: "1 1 auto", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "18px", fontWeight: "700", letterSpacing: "-0.04em", color: p.titleColor}}>
                              {p.title}
                            </span>
                            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={p.chevColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{flex: "0 0 18px", transform: `rotate(${p.chev})`, transition: "transform 300ms ease"}}>
                              <path d="M4.5 7l4.5 4.5L13.5 7" />
                            </svg>
                          </button>
                          {p.selected ? (
                            <>
                              <div ref={v.setAccPanel} style={{display: "flex", flexDirection: "column", gap: "24px", padding: "0 24px 24px", boxSizing: "border-box", minWidth: "0"}}>
                                <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
                                  <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sub}}>
                                    {v.cur.lead}
                                  </p>
                                </div>
                                <div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                                  <div style={{display: "grid", gridTemplateColumns: v.rowCols, gap: "8px 24px"}}>
                                    <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent, paddingTop: "4px"}}>
                                      {"The trade-off"}
                                    </span>
                                    <span style={{fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sub}}>
                                      {v.cur.trade}
                                    </span>
                                  </div>
                                  <div style={{display: "grid", gridTemplateColumns: v.rowCols, gap: "8px 24px"}}>
                                    <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent, paddingTop: "4px"}}>
                                      {"In practice"}
                                    </span>
                                    <div style={{display: "flex", flexDirection: "column", gap: "24px"}}>
                                      <span style={{fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sub}}>
                                        {v.cur.practice}
                                      </span>
                                      <div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>
                                        {(v.cur.projects || []).map((pj, pjIndex) => (
                                          <React.Fragment key={pjIndex}>
                                            <span style={{display: "inline-flex", alignItems: "center", height: "32px", padding: "0 16px", borderRadius: "999px", border: `1px solid ${v.t.lineStrong}`, fontSize: "13px", fontWeight: "500", color: v.t.txt}}>
                                              {pj}
                                            </span>
                                          </React.Fragment>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div style={{display: "grid", gridTemplateColumns: v.duoCols, gridAutoRows: "1fr", gap: "16px", alignItems: "stretch"}}>
                                  <div style={{display: "flex", flexDirection: "column", gap: "8px", padding: "24px", borderRadius: "16px", background: v.t.txt, border: "0"}}>
                                    <span style={{display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent}}>
                                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={v.accent} strokeWidth="2" strokeLinejoin="round">
                                        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                                      </svg>
                                      {"Where AI helps"}
                                    </span>
                                    <span style={{fontSize: "14px", fontWeight: "400", lineHeight: "1.6", color: "#3C3F47"}}>
                                      {v.cur.ai}
                                    </span>
                                  </div>
                                  <div style={{display: "flex", flexDirection: "column", gap: "8px", padding: "24px", borderRadius: "16px", background: "#1C1D23", border: "0"}}>
                                    <span style={{display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.txt}}>
                                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={v.t.txt} strokeWidth="2" strokeLinecap="round">
                                        <circle cx="12" cy="8" r="4" />
                                        <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
                                      </svg>
                                      {"Where I decide"}
                                    </span>
                                    <span style={{fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sub}}>
                                      {v.cur.me}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : null}
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          </section>
          <section id="experience" style={{maxWidth: "1240px", margin: "0 auto", padding: `${v.secY} ${v.padX} 0`, display: "flex", flexDirection: "column", gap: "24px"}}>
            <div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px 16px", borderTop: v.titleDivider, paddingTop: "16px", marginBottom: "24px"}}>
              <h2 data-reveal="" data-anim="words" style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.04em", fontWeight: "700"}}>
                <span data-wi="" style={{display: "inline-block"}}>
                  {"Experience"}
                </span>
              </h2>
              <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sec}}>
                {"5+ years · 20+ products · AI-integrated workflow"}
              </p>
            </div>
            <div style={{background: "#F0EDE7", color: "#050507", borderRadius: "clamp(18px, 2.4vw, 26px)", padding: `${v.expBandY} ${v.expInX}`, display: "flex", flexDirection: "column", gap: v.expHeadGap}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column"}}>
                {(v.experience || []).map((x, xIndex) => (
                  <React.Fragment key={xIndex}>
                    <article style={{padding: x.rowPad, borderTop: x.dividerLight, minWidth: "0"}}>
                      <button type="button" disabled={!x.canOpen} onClick={x.toggle} aria-expanded={x.canOpen ? x.openStr : undefined} aria-controls={x.canOpen ? x.pid : undefined} style={{display: "grid", gridTemplateColumns: v.expRowCols, alignItems: "center", gap: "8px 32px", width: "100%", padding: "0", margin: "0", border: "0", background: "transparent", font: "inherit", color: "inherit", textAlign: "left", cursor: x.canOpen ? "pointer" : "default", minWidth: "0"}}>
                        <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "16px", fontWeight: "700", letterSpacing: "-0.02em", color: "#D91E48"}}>
                          {x.when}
                        </span>
                        <span style={{display: "flex", flexDirection: "column", gap: "4px", minWidth: "0"}}>
                          <span role="heading" aria-level="3" style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(20px, 2.2vw, 24px)", lineHeight: "1.2", letterSpacing: "-0.04em", fontWeight: "700", color: "#050507"}}>
                            {x.role}
                          </span>
                          <span style={{fontSize: "14px", fontWeight: "400", lineHeight: "1.5", color: "#4A4E57"}}>
                            {x.org}
                          </span>
                        </span>
                        <span style={{display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: v.expTagAlign, gap: "8px"}}>
                          <span style={{display: "inline-flex", alignItems: "center", height: "32px", padding: "0 12px", borderRadius: "999px", border: "1px solid rgba(5, 5, 7, 0.18)", fontSize: "12px", fontWeight: "500", color: "#050507"}}>
                            {x.kind}
                          </span>
                          <span aria-hidden="true" style={{display: "inline-flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px", marginLeft: v.expChevMl, visibility: x.canOpen ? "visible" : "hidden", borderRadius: "999px", background: x.chevBg, color: x.chevFg, transition: "background 250ms ease, color 250ms ease"}}>
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{display: "block", transform: `rotate(${x.chevRot})`, transition: "transform 350ms cubic-bezier(.22,1,.36,1)"}}>
                              <path d="M3 5.25L7 9.25L11 5.25" />
                            </svg>
                          </span>
                        </span>
                      </button>
                      <div id={x.pid} role="region" aria-label={`${x.role} details`} style={{display: "grid", gridTemplateRows: x.rows, opacity: x.op, visibility: x.vis, transition: `grid-template-rows 450ms cubic-bezier(.22,1,.36,1), opacity 300ms ease, visibility 0s linear ${x.visDelay}`}}>
                        <div style={{minHeight: "0", overflow: "hidden"}}>
                          <div style={{padding: `24px 0 0 ${v.expIndent}`, display: "flex", flexDirection: "column", gap: "24px"}}>
                            {x.hasBullets ? (
                              <>
                                <ul style={{margin: "0", padding: "0 0 0 16px", display: "grid", gridTemplateColumns: v.bulletCols, gap: "8px 40px", fontSize: "14px", fontWeight: "400", lineHeight: "1.6", color: "#3C3F47"}}>
                                  {(x.bullets || []).map((b, bIndex) => (
                                    <React.Fragment key={bIndex}>
                                      <li>
                                        {b}
                                      </li>
                                    </React.Fragment>
                                  ))}
                                </ul>
                              </>
                            ) : null}
                            {x.hasAi ? (
                              <>
                                <div style={{padding: "24px", borderRadius: "16px", background: "#FFFFFF", border: "1px solid rgba(5, 5, 7, 0.08)", display: "flex", flexDirection: "column", gap: "16px"}}>
                                  <div style={{display: "flex", alignItems: "center", gap: "16px"}}>
                                    <span aria-hidden="true" style={{display: "inline-flex", flex: "0 0 40px", alignItems: "center", justifyContent: "center", width: "40px", height: "40px", borderRadius: "12px", background: v.accent}}>
                                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round">
                                        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                                        <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
                                      </svg>
                                    </span>
                                    <span style={{display: "flex", flexDirection: "column", gap: "4px"}}>
                                      <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: "#D91E48"}}>
                                        {"Focus area"}
                                      </span>
                                      <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(18px, 2vw, 22px)", fontWeight: "700", letterSpacing: "-0.04em", color: "#050507"}}>
                                        {"Using AI in the design process"}
                                      </span>
                                    </span>
                                  </div>
                                  <ul style={{margin: "0", padding: "0 0 0 16px", display: "grid", gridTemplateColumns: v.bulletCols, gap: "8px 40px", fontSize: "14px", fontWeight: "400", lineHeight: "1.6", color: "#3C3F47"}}>
                                    {(x.ai || []).map((b, bIndex) => (
                                      <React.Fragment key={bIndex}>
                                        <li>
                                          <span style={{fontWeight: "600", color: "#050507"}}>
                                            {b.k}{"."}
                                          </span>
                                          {" "}{b.v}
                                        </li>
                                      </React.Fragment>
                                    ))}
                                  </ul>
                                </div>
                              </>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </article>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>
          <section id="education" style={{maxWidth: "1240px", margin: "0 auto", padding: `${v.secY} ${v.padX} 0`, display: "flex", flexDirection: "column", gap: "24px"}}>
            <div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px 16px", borderTop: v.titleDivider, paddingTop: "16px", marginBottom: "24px"}}>
              <h2 data-reveal="" data-anim="words" style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.04em", fontWeight: "700"}}>
                <span data-wi="" style={{display: "inline-block"}}>
                  {"Education"}
                </span>
              </h2>
              <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sec}}>
                {"Degree & UX/UI training"}
              </p>
            </div>
            <div data-reveal="" style={{display: "flex", flexDirection: "column", padding: "0 24px", boxSizing: "border-box", background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)"}}>
              {(v.education || []).map((x, xIndex) => (
                <React.Fragment key={xIndex}>
                  <article data-reveal="" data-delay={x.delay} style={{display: "grid", gridTemplateColumns: v.expCols, gap: "16px 40px", padding: "24px 0", boxSizing: "border-box", borderTop: x.divider, color: v.t.txt, minWidth: "0"}}>
                    <div style={{display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "8px"}}>
                      <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "16px", fontWeight: "700", letterSpacing: "-0.04em", color: v.accent}}>
                        {x.when}
                      </span>
                      <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                        {x.kind}
                      </span>
                      {x.current ? (
                        <>
                          <span style={{display: "inline-flex", alignItems: "center", gap: "8px", height: "32px", padding: "0 16px", borderRadius: "999px", border: `1px solid ${v.t.lineStrong}`, fontSize: "12px", fontWeight: "600", color: v.t.txt}}>
                            <span aria-hidden="true" style={{width: "7px", height: "7px", borderRadius: "50%", background: "#1E9E5A"}} />
                            {"Current role"}
                          </span>
                        </>
                      ) : null}
                    </div>
                    <div style={{display: "flex", flexDirection: "column", gap: "8px", minWidth: "0"}}>
                      <h3 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(22px, 2.4vw, 26px)", letterSpacing: "-0.04em", fontWeight: "700"}}>
                        {x.role}
                      </h3>
                      <span style={{fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sub}}>
                        {x.org}
                      </span>
                      {x.hasBullets ? (
                        <>
                          <ul style={{margin: "16px 0 0", padding: "0 0 0 16px", display: "grid", gridTemplateColumns: v.bulletCols, gap: "8px 40px", fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.txt}}>
                            {(x.bullets || []).map((b, bIndex) => (
                              <React.Fragment key={bIndex}>
                                <li>
                                  <span style={{color: v.t.sec}}>
                                    {b}
                                  </span>
                                </li>
                              </React.Fragment>
                            ))}
                          </ul>
                        </>
                      ) : null}
                    </div>
                  </article>
                </React.Fragment>
              ))}
            </div>
          </section>
          <section id="profile" style={{maxWidth: "1240px", margin: "0 auto", padding: `${v.secY} ${v.padX}`, display: "flex", flexDirection: "column", gap: "24px"}}>
            <div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px 16px", borderTop: v.titleDivider, paddingTop: "16px", marginBottom: "24px"}}>
              <h2 data-reveal="" data-anim="words" style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.04em", fontWeight: "700"}}>
                <span data-wi="" style={{display: "inline-block"}}>
                  {"Profile"}
                </span>
              </h2>
              <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sec}}>
                {"UX/UI Designer · AI-native workflow"}
              </p>
            </div>
            <div style={{display: "grid", gridTemplateColumns: v.pf.cols, gap: "24px", alignItems: "stretch"}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "24px", minWidth: "0"}}>
                <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent}}>
                  {"About me"}
                </span>
                <p style={{margin: "0", maxWidth: v.headW("none"), fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(40px, 4.4vw, 56px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"I pair "}
                  <span style={{color: "transparent", WebkitTextStroke: `1.5px ${v.t.muted}`}}>
                    {"human judgment"}
                  </span>
                  {" with "}
                  <span style={{color: v.accent}}>
                    {"AI speed."}
                  </span>
                </p>
                <p style={{margin: "0", maxWidth: v.headW("640px"), fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub}}>
                  {"UX/UI Designer with 5+ years of experience designing B2B, B2C, SaaS and iGaming products. I combine user research, interaction design and visual craft to turn complex requirements into clear, easy-to-use interfaces. I test ideas early with prototypes and usability testing, then refine them based on how people actually use the product. I use AI to speed up research, exploration and prototyping, while every final design decision stays human. I lead a design team, mentor designers and work closely with product and engineering to keep quality and consistency high from discovery to handoff."}
                </p>
              </div>
              <aside data-reveal="" data-delay="140" style={{position: "relative", display: "flex", flexDirection: "column", gap: "16px", padding: "24px", boxSizing: "border-box", borderRadius: "clamp(18px, 2.4vw, 26px)", border: `1px solid ${v.t.border}`, background: v.pf.cardBg, overflow: "hidden", boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 24px 48px rgba(0, 0, 0, 0.25)", minWidth: "0"}}>
                <div style={{display: "flex", alignItems: "center", gap: "16px"}}>
                  <div style={{position: "relative", flex: "0 0 64px", width: "64px", height: "64px"}}>
                    <div ref={v.setOrbit} aria-hidden="true" style={{position: "absolute", inset: "0", borderRadius: "50%", background: v.pf.ring}} />
                    <div style={{position: "absolute", inset: "2px", borderRadius: "50%", background: v.t.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "22px", fontWeight: "700", letterSpacing: "-0.04em", color: v.t.txt}}>
                      {"GK"}
                    </div>
                  </div>
                  <div style={{display: "flex", flexDirection: "column", gap: "4px", minWidth: "0"}}>
                    <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "22px", fontWeight: "700", letterSpacing: "-0.04em", color: v.t.txt}}>
                      {"Gor Karapetyan"}
                    </span>
                    <span style={{fontSize: "13px", fontWeight: "300", color: v.t.sec}}>
                      {"Senior UX/UI Designer"}
                    </span>
                  </div>
                </div>
                <div style={{display: "flex", flexDirection: "column", flex: "1 1 auto"}}>
                  {(v.pf.facts || []).map((f, fIndex) => (
                    <React.Fragment key={fIndex}>
                      <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flex: "1 0 auto", minHeight: "48px", borderTop: v.divider}}>
                        <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                          {f.k}
                        </span>
                        <span style={{display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: "400", color: v.t.txt, textAlign: "right"}}>
                          {f.live ? (
                            <>
                              <span aria-hidden="true" style={{width: "7px", height: "7px", borderRadius: "50%", background: "#1E9E5A", boxShadow: "0 0 0 4px rgba(30, 158, 90, 0.18)"}} />
                            </>
                          ) : null}
                          {f.v}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </aside>
            </div>
            <dl data-reveal="" data-delay="120" style={{margin: `${v.subGap} 0 0`, display: "flex", flexDirection: "column"}}>
              {(v.pf.skillGroups || []).map((g, gIndex) => (
                <React.Fragment key={gIndex}>
                  <div style={{display: "grid", gridTemplateColumns: v.pf.skillCols, gap: "8px 24px", padding: `${v.isDesk && !gIndex ? "0" : "16px"} 0 ${v.isDesk && gIndex === v.pf.skillGroups.length - 1 ? "0" : "16px"}`, borderTop: gIndex ? v.divider : "0"}}>
                    <dt style={{display: "flex", alignItems: "center", alignSelf: "start", gap: "8px", margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "normal", textTransform: "uppercase", lineHeight: "24px", color: v.t.txt}}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={v.accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{flex: "0 0 20px"}}>
                        <path d={g.icon} />
                      </svg>
                      {g.k}
                    </dt>
                    <dd style={{margin: "0", textAlign: v.pf.skillAlign, fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub}}>
                      {g.line}
                    </dd>
                  </div>
                </React.Fragment>
              ))}
            </dl>
            <div data-reveal="" style={{position: "relative", marginTop: v.subGap, display: "flex", flexDirection: "column", gap: "24px", padding: "24px", boxSizing: "border-box", borderRadius: "clamp(18px, 2.4vw, 26px)", border: `1px solid ${v.t.border}`, background: v.pf.loopBg, overflow: "hidden", boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 24px 48px rgba(0, 0, 0, 0.25)"}}>
              <div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px 24px"}}>
                <div style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: "900px"}}>
                  <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent}}>
                    {"My AI-integrated loop"}
                  </span>
                  <h3 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", lineHeight: "1.1", letterSpacing: "-0.04em", fontWeight: "700", color: v.t.txt}}>
                    {"AI accelerates. I decide."}
                  </h3>
                </div>
                <span style={{fontSize: "13px", fontWeight: "300", lineHeight: "1.4", color: v.t.muted}}>
                  {v.pf.hint}
                </span>
              </div>
              <div style={{display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gridAutoRows: "1fr", gap: v.pf.loopGap}}>
                <div role="tablist" aria-label="Workflow stages" style={{display: v.pf.railDisplay, gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "16px", overflowX: "auto", scrollbarWidth: "none", margin: "0", padding: "0"}}>
                  {(v.pf.stages || []).map((s, sIndex) => (
                    <React.Fragment key={sIndex}>
                      <button type="button" role="tab" aria-selected={s.selected} onClick={s.pick} style={{position: "relative", isolation: "isolate", flex: "0 0 160px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "16px", minHeight: "120px", padding: "24px", boxSizing: "border-box", borderRadius: "16px", border: `1px solid ${s.border}`, background: s.bg, boxShadow: s.shadow, color: v.t.txt, font: "inherit", textAlign: "left", cursor: "pointer", overflow: "hidden", transition: "background 400ms ease, border-color 400ms ease, box-shadow 400ms ease"}}>
                        <span aria-hidden="true" style={{position: "absolute", zIndex: "-1", right: "-6px", bottom: "-22px", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "88px", lineHeight: "1", fontWeight: "700", letterSpacing: "-0.06em", color: "transparent", WebkitTextStroke: `1px ${s.ghost}`, transition: "-webkit-text-stroke-color 400ms ease"}}>
                          {s.n}
                        </span>
                        <span style={{display: "inline-flex", alignItems: "center", gap: "8px"}}>
                          <span style={{display: "inline-flex", alignItems: "center", justifyContent: "center", height: "24px", padding: "0 8px", boxSizing: "border-box", borderRadius: "12px", border: `1px solid ${s.pillBorder}`, background: s.pillBg, fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", color: s.numColor, transition: "background 400ms ease, color 400ms ease"}}>
                            {s.n}
                          </span>
                          <span aria-hidden="true" style={{width: "6px", height: "6px", borderRadius: "3px", background: s.hue, boxShadow: `0 0 8px ${s.hueGlow}`, opacity: s.dotOp}} />
                        </span>
                        <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "20px", fontWeight: "700", letterSpacing: "-0.04em", color: s.nameColor}}>
                          {s.name}
                        </span>
                        <span aria-hidden="true" style={{display: "flex", gap: "4px"}}>
                          {(s.dots || []).map((d, dIndex) => (
                            <React.Fragment key={dIndex}>
                              <span style={{width: "16px", height: "4px", borderRadius: "2px", background: d}} />
                            </React.Fragment>
                          ))}
                        </span>
                        {s.selected ? (
                          <>
                            <span data-ps-bar="" aria-hidden="true" style={{position: "absolute", left: "0", right: "0", bottom: "0", height: "2px", background: s.barBg, transformOrigin: "left center"}} />
                          </>
                        ) : null}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <div ref={v.setLoopPanel} role="tabpanel" style={{display: v.pf.panelDisplay, gridTemplateColumns: v.pf.panelCols, gridAutoRows: "1fr", gap: "16px", alignItems: "stretch"}}>
                  <div style={{display: "flex", flexDirection: "column", gap: "16px", padding: "24px", boxSizing: "border-box", borderRadius: "16px", border: "0", background: v.t.txt}}>
                    <span style={{display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent}}>
                      <span aria-hidden="true">
                        {"✦"}
                      </span>
                      {"AI accelerates"}
                    </span>
                    <div style={{display: "grid"}}>
                      {(v.pf.stages || []).map((s, sIndex) => (
                        <p key={sIndex} aria-hidden={s.selected ? undefined : "true"} style={{gridArea: "1 / 1", visibility: s.selected ? "visible" : "hidden", margin: "0", fontSize: "14px", fontWeight: "400", lineHeight: "1.7", color: "#3C3F47"}}>
                          {s.ai}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div style={{display: "flex", flexDirection: "column", gap: "16px", padding: "24px", boxSizing: "border-box", borderRadius: "16px", border: "0", background: v.t.txt}}>
                    <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", height: "14px", whiteSpace: "nowrap"}}>
                    <span style={{display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.bg}}>
                      <span aria-hidden="true">
                        {"●"}
                      </span>
                      {"I decide"}
                    </span>
                      {v.pf.roleInHead ? aiRole : null}
                    </div>
                    <div style={{display: "grid"}}>
                      {(v.pf.stages || []).map((s, sIndex) => (
                        <p key={sIndex} aria-hidden={s.selected ? undefined : "true"} style={{gridArea: "1 / 1", visibility: s.selected ? "visible" : "hidden", margin: "0", fontSize: "14px", fontWeight: "400", lineHeight: "1.7", color: "#3C3F47"}}>
                          {s.me}
                        </p>
                      ))}
                    </div>
                    {v.pf.roleInHead ? null : aiRole}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : null}
      {v.caseOpen ? (
        <>
          <article id="case-swob" aria-label="Swob UX case study" style={{maxWidth: "1240px", margin: "0 auto", padding: `round(nearest, clamp(24px, 4vw, 40px), 8px) ${v.padX} 0`, display: "flex", flexDirection: "column"}}>
            <div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px"}}>
              <button type="button" onClick={v.closeCase} style={{position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", height: "40px", padding: "0 16px", boxSizing: "border-box", borderRadius: "999px", fontSize: "14px", fontWeight: "500", textDecoration: "none", cursor: "pointer", fontFamily: "inherit", border: `1px solid ${v.t.lineStrong}`, background: "transparent", color: v.t.txt}}>
                <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                <span aria-hidden="true">
                  {"←"}
                </span>
                {"Back to work"}
              </button>
              <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                {"Case study · 01 / 08"}
              </span>
            </div>
            <header style={{display: "grid", gridTemplateColumns: v.cs.heroCols, gap: "round(nearest, clamp(32px, 4vw, 56px), 8px)", alignItems: "center", paddingTop: "round(nearest, clamp(32px, 5vw, 64px), 8px)"}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "24px", minWidth: "0"}}>
                <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent}}>
                  {"UX case study · Restaurant hiring · 2026"}
                </span>
                <h1 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(64px, 11vw, 160px)", lineHeight: "0.86", letterSpacing: "-0.05em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"Swob"}
                  <span style={{color: v.accent}}>
                    {"."}
                  </span>
                </h1>
                <p style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(22px, 2.6vw, 34px)", lineHeight: "1.05", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"Brought hiring "}
                  <span style={{color: "transparent", WebkitTextStroke: `1.2px ${v.t.muted}`}}>
                    {"into the future"}
                  </span>
                </p>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("520px")}}>
                  {"Swob® is a restaurant hiring platform that lets job seekers skip the résumé and get hired by top restaurant brands in minutes, while managers post jobs, share a QR code and review pre-screened candidates in one place."}
                </p>
                <div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>
                  <a href="https://swobapp.com/" target="_blank" rel="noopener" style={{position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", height: "40px", padding: "0 16px", boxSizing: "border-box", borderRadius: "999px", fontSize: "14px", fontWeight: "500", textDecoration: "none", cursor: "pointer", fontFamily: "inherit", background: v.accent, color: v.t.bg, flex: v.btnFlex}}>
                    <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                    {"Visit swobapp.com ↗"}
                  </a>
                  <a href="https://www.behance.net/gallery/259203399/Swob" target="_blank" rel="noopener" style={{position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", height: "40px", padding: "0 16px", boxSizing: "border-box", borderRadius: "999px", fontSize: "14px", fontWeight: "500", textDecoration: "none", cursor: "pointer", fontFamily: "inherit", border: `1px solid ${v.t.lineStrong}`, color: v.t.txt, flex: v.btnFlex}}>
                    <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                    {"View on Behance ↗"}
                  </a>
                </div>
              </div>
              <figure data-reveal="" data-anim="wipe" data-delay="120" style={{margin: "0", borderRadius: "clamp(20px, 2.6vw, 30px)", overflow: "hidden", background: "linear-gradient(150deg, #0A6CF0, #0A3FC4 60%, #2A1BB0)", border: `1px solid ${v.t.border}`}}>
                <img src="assets/phones.jpg" alt="Three Swob screens: an invite to apply, the brands dashboard, and a live job QR code" style={{display: "block", width: "100%", height: "auto"}} />
              </figure>
            </header>
            <div data-reveal="" style={{display: "grid", gridTemplateColumns: v.cs.metaCols, marginTop: "round(nearest, clamp(32px, 5vw, 56px), 8px)", borderTop: v.divider, borderBottom: v.divider}}>
              {(v.cs.meta || []).map((m, mIndex) => (
                <React.Fragment key={mIndex}>
                  <div style={{display: "flex", flexDirection: "column", gap: "8px", padding: "16px 16px 16px 0", boxSizing: "border-box", minWidth: "0"}}>
                    <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                      {m.k}
                    </span>
                    <span style={{fontSize: "14px", fontWeight: "400", lineHeight: "1.5", color: v.t.txt}}>
                      {m.v}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div style={{display: "grid", gridTemplateColumns: v.cs.statCols, gap: "16px", marginTop: "round(nearest, clamp(24px, 3vw, 32px), 8px)"}}>
              {(v.cs.stats || []).map((s, sIndex) => (
                <React.Fragment key={sIndex}>
                  <div data-reveal="" data-delay={s.delay} style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "24px", display: "flex", flexDirection: "column", gap: "8px"}}>
                    <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(34px, 4vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", color: s.color}}>
                      {s.v}
                    </span>
                    <span style={{fontSize: "13px", fontWeight: "300", lineHeight: "1.5", color: v.t.sec}}>
                      {s.l}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"01"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"The problem"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"Restaurant hiring is slow. "}
                  <span style={{color: "transparent", WebkitTextStroke: `1.5px ${v.t.muted}`}}>
                    {"Tools add friction."}
                  </span>
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"Restaurant hiring is slow and disconnected. Employers struggle to find qualified candidates quickly, while job seekers face long application processes and delayed responses, so both sides miss opportunities."}
                </p>
              </div>
              <div style={{display: "grid", gridTemplateColumns: v.cs.twoCols, gap: "16px"}}>
                {(v.cs.pains || []).map((g, gIndex) => (
                  <React.Fragment key={gIndex}>
                    <div data-reveal="" data-delay={g.delay} style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "24px", display: "flex", flexDirection: "column", gap: "16px"}}>
                      <span style={{display: "inline-flex", alignSelf: "flex-start", alignItems: "center", height: "32px", padding: "0 16px", borderRadius: "999px", background: g.tagBg, fontSize: "10px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: g.tagInk}}>
                        {g.who}
                      </span>
                      <ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column"}}>
                        {(g.items || []).map((i, iIndex) => (
                          <React.Fragment key={iIndex}>
                            <li style={{display: "flex", gap: "16px", padding: "16px 0", borderTop: v.divider, fontSize: "14px", fontWeight: "300", lineHeight: "1.5", color: v.t.txt}}>
                              <span aria-hidden="true" style={{color: v.accent}}>
                                {"✕"}
                              </span>
                              {i}
                            </li>
                          </React.Fragment>
                        ))}
                      </ul>
                    </div>
                  </React.Fragment>
                ))}
              </div>
              <div data-reveal="" style={{background: v.cs.hmwBg, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "round(nearest, clamp(24px, 3vw, 32px), 8px)", display: "flex", flexDirection: "column", gap: "16px"}}>
                <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent}}>
                  {"How might we…"}
                </span>
                <div style={{display: "grid", gridTemplateColumns: v.cs.threeCols, gap: "16px"}}>
                  {(v.cs.hmw || []).map((h, hIndex) => (
                    <React.Fragment key={hIndex}>
                      <div style={{display: "flex", flexDirection: "column", gap: "8px", paddingTop: "16px", borderTop: v.divider}}>
                        <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", fontWeight: "700", color: v.accent}}>
                          {h.n}
                        </span>
                        <p style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(18px, 1.8vw, 22px)", lineHeight: "1.15", letterSpacing: "-0.03em", fontWeight: "700", color: v.t.txt}}>
                          {h.t}
                        </p>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </section>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"02"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"The solution"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"Two sides. One fast loop."}
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"Swob gives each side a three-step path: job seekers apply without a résumé and hear back from real managers, and employers post a job, share a QR code and hire from pre-screened applicants."}
                </p>
              </div>
              <div style={{display: "grid", gridTemplateColumns: v.cs.twoCols, gap: "16px"}}>
                {(v.cs.flows || []).map((g, gIndex) => (
                  <React.Fragment key={gIndex}>
                    <div data-reveal="" data-delay={g.delay} style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "24px", display: "flex", flexDirection: "column", gap: "16px"}}>
                      <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
                        <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent}}>
                          {g.who}
                        </span>
                        <span style={{fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sec}}>
                          {g.lead}
                        </span>
                      </div>
                      {(g.steps || []).map((s, sIndex) => (
                        <React.Fragment key={sIndex}>
                          <div style={{display: "grid", gridTemplateColumns: "44px minmax(0, 1fr)", gap: "16px", paddingTop: "16px", borderTop: v.divider}}>
                            <span style={{display: "inline-flex", alignItems: "center", justifyContent: "center", width: "48px", height: "48px", borderRadius: "50%", border: `1px solid ${v.t.lineStrong}`, fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", fontWeight: "700", color: v.t.txt}}>
                              {s.n}
                            </span>
                            <div style={{display: "flex", flexDirection: "column", gap: "4px"}}>
                              <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "20px", letterSpacing: "-0.03em", fontWeight: "700", color: v.t.txt}}>
                                {s.t}
                              </span>
                              <span style={{fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sec}}>
                                {s.d}
                              </span>
                            </div>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </section>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"03"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"Timeline & process"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"Six months, start to handoff."}
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"The project ran through the design-thinking stages, from the first research to final UI and handoff, with phases overlapping so findings fed straight into design."}
                </p>
              </div>
              <div data-reveal="" style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "round(nearest, clamp(16px, 2.6vw, 32px), 8px)", overflowX: "auto"}}>
                <div style={{minWidth: "640px", display: "flex", flexDirection: "column", gap: "8px"}}>
                  <div style={{display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", paddingBottom: "8px", borderBottom: v.divider}}>
                    {(v.cs.months || []).map((m, mIndex) => (
                      <React.Fragment key={mIndex}>
                        <span style={{fontSize: "10px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                          {m}
                        </span>
                      </React.Fragment>
                    ))}
                  </div>
                  {(v.cs.gantt || []).map((g, gIndex) => (
                    <React.Fragment key={gIndex}>
                      <div style={{position: "relative", height: "40px", background: v.cs.grid}}>
                        <div data-reveal="" data-anim="wipe" data-delay={g.delay} style={{position: "absolute", top: "3px", bottom: "3px", left: g.left, width: g.width, display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", padding: "0 8px 0 16px", boxSizing: "border-box", borderRadius: "999px", background: g.bg, border: `1px solid ${g.border}`}}>
                          <span style={{fontSize: "12px", fontWeight: "500", color: v.t.txt, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                            {g.name}
                          </span>
                          <span style={{flex: "0 0 auto", height: "24px", display: "inline-flex", alignItems: "center", padding: "0 8px", borderRadius: "999px", background: v.accent, color: v.t.bg, fontSize: "11px", fontWeight: "600"}}>
                            {g.w}
                          </span>
                        </div>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <div style={{display: "grid", gridTemplateColumns: v.cs.sixCols, gap: "8px"}}>
                {(v.cs.stages || []).map((s, sIndex) => (
                  <React.Fragment key={sIndex}>
                    <div data-reveal="" data-delay={s.delay} style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "16px", boxSizing: "border-box", padding: "16px", display: "flex", flexDirection: "column", gap: "8px"}}>
                      <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "13px", fontWeight: "700", color: v.accent}}>
                        {s.n}
                      </span>
                      <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "18px", letterSpacing: "-0.03em", fontWeight: "700", color: v.t.txt}}>
                        {s.t}
                      </span>
                      <span style={{fontSize: "13px", fontWeight: "300", lineHeight: "1.5", color: v.t.sec}}>
                        {s.d}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </section>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"04"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"User research"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"What we heard."}
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"We ran interviews and surveys with restaurant managers and hourly job seekers to understand their needs, preferences and expectations."}
                </p>
              </div>
              <div style={{display: "grid", gridTemplateColumns: v.cs.researchCols, gap: "16px", alignItems: "stretch"}}>
                <div data-reveal="" style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "round(nearest, clamp(16px, 2.8vw, 32px), 8px)", display: "flex", flexDirection: "column"}}>
                  {(v.cs.findings || []).map((f, fIndex) => (
                    <React.Fragment key={fIndex}>
                      <div style={{display: "grid", gridTemplateColumns: "76px minmax(0, 1fr)", gap: "16px", alignItems: "center", padding: "16px 0", borderTop: f.divider}}>
                        <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "30px", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", color: v.accent}}>
                          {f.v}
                        </span>
                        <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
                          <span style={{fontSize: "14px", fontWeight: "300", lineHeight: "1.5", color: v.t.txt}}>
                            {f.t}
                          </span>
                          <span aria-hidden="true" style={{height: "4px", borderRadius: "2px", background: v.cs.track, overflow: "hidden"}}>
                            <span data-reveal="" data-anim="wipe" style={{display: "block", height: "100%", width: f.w, borderRadius: "2px", background: v.accent}} />
                          </span>
                        </div>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <div data-reveal="" data-delay="120" style={{background: v.cs.hmwBg, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "round(nearest, clamp(16px, 2.8vw, 32px), 8px)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "24px"}}>
                  <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent}}>
                    {"Key insight"}
                  </span>
                  <p style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(22px, 2.4vw, 32px)", lineHeight: "1.08", letterSpacing: "-0.04em", fontWeight: "700", color: v.t.txt}}>
                    {"Pain points on both sides."}
                  </p>
                  <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub}}>
                    {"Employers struggled to find well-matched talent, while candidates dealt with slow processes and unclear communication. Both shared one need: a faster, clearer and more connected hiring experience."}
                  </p>
                </div>
              </div>
            </section>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"05"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"Personas & empathy maps"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"Who we designed for."}
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"Two personas represent our core audiences and guided every design decision. Switch between them to see their profile and empathy map."}
                </p>
              </div>
              <div role="tablist" aria-label="Persona" style={{display: "inline-flex", alignSelf: "flex-start", gap: "4px", padding: "4px", borderRadius: "999px", border: `1px solid ${v.t.border}`, background: v.t.surf}}>
                {(v.cs.pTabs || []).map((b, bIndex) => (
                  <React.Fragment key={bIndex}>
                    <button type="button" role="tab" aria-selected={b.on} onClick={b.pick} style={{position: "relative", height: "40px", padding: "0 16px", border: "0", borderRadius: "999px", background: b.bg, color: b.ink, font: "inherit", fontSize: "14px", fontWeight: "500", cursor: "pointer"}}>
                      <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                      {b.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <div ref={v.setCasePanel} style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                <div style={{display: "grid", gridTemplateColumns: v.cs.personaCols, gap: "16px"}}>
                  <div style={{background: v.cs.hmwBg, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "24px", display: "flex", flexDirection: "column", gap: "16px"}}>
                    <div style={{display: "flex", alignItems: "center", gap: "16px"}}>
                      <span style={{display: "inline-flex", alignItems: "center", justifyContent: "center", width: "56px", height: "56px", borderRadius: "50%", background: v.accent, color: v.t.bg, fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "20px", fontWeight: "700"}}>
                        {v.cs.p.ini}
                      </span>
                      <div style={{display: "flex", flexDirection: "column", gap: "4px"}}>
                        <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "24px", letterSpacing: "-0.04em", fontWeight: "700", color: v.t.txt}}>
                          {v.cs.p.name}
                        </span>
                        <span style={{fontSize: "13px", fontWeight: "300", color: v.t.sec}}>
                          {v.cs.p.role}
                        </span>
                      </div>
                    </div>
                    <p style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "20px", lineHeight: "1.2", letterSpacing: "-0.03em", fontWeight: "700", color: v.t.txt}}>
                      {"“"}{v.cs.p.quote}{"”"}
                    </p>
                    <ul style={{margin: "0", padding: "0 0 0 16px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px", fontWeight: "300", lineHeight: "1.5", color: v.t.sec}}>
                      {(v.cs.p.bio || []).map((b, bIndex) => (
                        <React.Fragment key={bIndex}>
                          <li>
                            {b}
                          </li>
                        </React.Fragment>
                      ))}
                    </ul>
                  </div>
                  <div style={{display: "grid", gridTemplateColumns: v.cs.twoCols, gap: "16px"}}>
                    {(v.cs.p.blocks || []).map((b, bIndex) => (
                      <React.Fragment key={bIndex}>
                        <div style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "24px", display: "flex", flexDirection: "column", gap: "8px"}}>
                          <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: b.color}}>
                            {b.k}
                          </span>
                          <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.txt}}>
                            {b.v}
                          </p>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div style={{display: "grid", gridTemplateColumns: v.cs.empCols, gap: "16px"}}>
                  {(v.cs.p.emp || []).map((e, eIndex) => (
                    <React.Fragment key={eIndex}>
                      <div style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "16px", boxSizing: "border-box", padding: "16px", display: "flex", flexDirection: "column", gap: "8px"}}>
                        <span style={{display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.txt}}>
                          <span aria-hidden="true" style={{color: v.accent}}>
                            {e.icon}
                          </span>
                          {e.k}
                        </span>
                        <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.6", color: v.t.sub}}>
                          {e.v}
                        </p>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </section>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"06"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"Competitive analysis"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"Where Swob wins."}
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"A look at how leading hiring platforms approach restaurant hiring, their strengths, their gaps, and the opportunities they leave open."}
                </p>
              </div>
              <div data-reveal="" style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", overflowX: "auto"}}>
                <div role="table" aria-label="Feature comparison" style={{minWidth: "680px"}}>
                  <div role="row" style={{display: "grid", gridTemplateColumns: "minmax(180px, 1.4fr) repeat(4, minmax(0, 1fr))", alignItems: "center", padding: "16px 24px", borderBottom: v.divider}}>
                    <span role="columnheader" style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                      {"Feature"}
                    </span>
                    {(v.cs.comp.heads || []).map((h, hIndex) => (
                      <React.Fragment key={hIndex}>
                        <span role="columnheader" style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "18px", letterSpacing: "-0.03em", fontWeight: "700", textAlign: "center", color: h.ink}}>
                          {h.name}
                        </span>
                      </React.Fragment>
                    ))}
                  </div>
                  {(v.cs.comp.rows || []).map((r, rIndex) => (
                    <React.Fragment key={rIndex}>
                      <div role="row" style={{display: "grid", gridTemplateColumns: "minmax(180px, 1.4fr) repeat(4, minmax(0, 1fr))", alignItems: "center", padding: "16px 24px", borderBottom: r.divider, background: r.bg}}>
                        <span role="rowheader" style={{fontSize: "14px", fontWeight: "400", color: v.t.txt}}>
                          {r.f}
                        </span>
                        {(r.cells || []).map((c, cIndex) => (
                          <React.Fragment key={cIndex}>
                            <span role="cell" style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", fontSize: "11px", fontWeight: "400", color: v.t.muted}}>
                              <span aria-hidden="true" style={{fontSize: "16px", fontWeight: "700", color: c.color}}>
                                {c.icon}
                              </span>
                              {c.label}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </section>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"07"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"Priority matrix"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"What shipped first."}
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"Features were ranked by user impact, business value and implementation effort, so the first release focused on quick wins that removed the most friction."}
                </p>
              </div>
              <div style={{display: "grid", gridTemplateColumns: v.cs.twoCols, gap: "16px"}}>
                {(v.cs.matrix || []).map((q, qIndex) => (
                  <React.Fragment key={qIndex}>
                    <div data-reveal="" data-delay={q.delay} style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "24px", display: "flex", flexDirection: "column", gap: "16px", borderColor: q.border}}>
                      <div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px"}}>
                        <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "22px", letterSpacing: "-0.04em", fontWeight: "700", color: v.t.txt}}>
                          {q.name}
                        </span>
                        <span style={{fontSize: "10px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: q.ink}}>
                          {q.axis}
                        </span>
                      </div>
                      <div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>
                        {(q.items || []).map((i, iIndex) => (
                          <React.Fragment key={iIndex}>
                            <span style={{display: "inline-flex", alignItems: "center", minHeight: "32px", padding: "4px 16px", boxSizing: "border-box", borderRadius: "999px", border: `1px solid ${q.chip}`, background: q.chipBg, fontSize: "12px", fontWeight: "400", color: v.t.txt}}>
                              {i}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </section>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"08"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"User journey"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"Five stages, mapped."}
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"Each step of the experience was mapped to uncover the pain points and opportunities that shaped the product."}
                </p>
              </div>
              <div role="tablist" aria-label="Journey" style={{display: "inline-flex", alignSelf: "flex-start", gap: "4px", padding: "4px", borderRadius: "999px", border: `1px solid ${v.t.border}`, background: v.t.surf}}>
                {(v.cs.jTabs || []).map((b, bIndex) => (
                  <React.Fragment key={bIndex}>
                    <button type="button" role="tab" aria-selected={b.on} onClick={b.pick} style={{position: "relative", height: "40px", padding: "0 16px", border: "0", borderRadius: "999px", background: b.bg, color: b.ink, font: "inherit", fontSize: "14px", fontWeight: "500", cursor: "pointer"}}>
                      <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                      {b.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <div ref={v.setJourneyPanel} style={{display: v.cs.journeyDisplay, gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "16px", overflowX: "auto", scrollbarWidth: "none"}}>
                {(v.cs.journey || []).map((j, jIndex) => (
                  <React.Fragment key={jIndex}>
                    <div style={{flex: "0 0 240px", background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "18px", boxSizing: "border-box", padding: "16px", display: "flex", flexDirection: "column", gap: "16px"}}>
                      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px"}}>
                        <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "20px", letterSpacing: "-0.03em", fontWeight: "700", color: v.t.txt}}>
                          {j.stage}
                        </span>
                        <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "13px", fontWeight: "700", color: v.accent}}>
                          {j.n}
                        </span>
                      </div>
                      <span style={{display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "8px", height: "32px", padding: "0 16px", borderRadius: "999px", background: v.cs.chipBg, fontSize: "12px", fontWeight: "500", color: v.t.txt}}>
                        {j.emo}
                      </span>
                      {(j.rows || []).map((r, rIndex) => (
                        <React.Fragment key={rIndex}>
                          <div style={{display: "flex", flexDirection: "column", gap: "4px", paddingTop: "16px", borderTop: v.divider}}>
                            <span style={{fontSize: "10px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: r.color}}>
                              {r.k}
                            </span>
                            <span style={{fontSize: "13px", fontWeight: "300", lineHeight: "1.5", color: v.t.txt}}>
                              {r.v}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </section>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"09"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"Information architecture"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"Two apps in one."}
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"Content, features and navigation were structured around two clear entry points, so each audience finds what they need and completes tasks with ease."}
                </p>
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                {(v.cs.ia || []).map((a, aIndex) => (
                  <React.Fragment key={aIndex}>
                    <div data-reveal="" style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "round(nearest, clamp(16px, 2.6vw, 32px), 8px)", display: "flex", flexDirection: "column", gap: "16px"}}>
                      <div style={{display: "flex", alignItems: "center", gap: "16px"}}>
                        <span style={{display: "inline-flex", alignItems: "center", height: "32px", padding: "0 16px", borderRadius: "999px", background: v.accent, color: v.t.bg, fontSize: "14px", fontWeight: "500"}}>
                          {a.root}
                        </span>
                        <span style={{fontSize: "13px", fontWeight: "300", color: v.t.muted}}>
                          {a.note}
                        </span>
                      </div>
                      <div style={{display: "grid", gridTemplateColumns: v.cs.iaCols, gap: "16px"}}>
                        {(a.cols || []).map((c, cIndex) => (
                          <React.Fragment key={cIndex}>
                            <div style={{display: "flex", flexDirection: "column", gap: "8px", minWidth: "0"}}>
                              <span style={{display: "flex", alignItems: "center", minHeight: "32px", padding: "0 16px", borderRadius: "10px", border: `1px solid ${v.t.lineStrong}`, fontSize: "13px", fontWeight: "500", color: v.t.txt}}>
                                {c.h}
                              </span>
                              {(c.items || []).map((i, iIndex) => (
                                <React.Fragment key={iIndex}>
                                  <span style={{display: "flex", alignItems: "center", minHeight: "32px", marginLeft: "16px", padding: "0 8px", borderLeft: v.divider, fontSize: "12px", fontWeight: "300", color: v.t.sec}}>
                                    {i}
                                  </span>
                                </React.Fragment>
                              ))}
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </section>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"10"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"User flow"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"From first tap to hired."}
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"The flow maps both paths: job seekers browse, verify and apply in minutes, while employers subscribe, add a brand, publish a job with a QR code and review applicants."}
                </p>
              </div>
              <figure data-reveal="" data-anim="wipe" style={{margin: "0", borderRadius: "clamp(18px, 2.4vw, 26px)", overflow: "hidden", border: `1px solid ${v.t.border}`, background: "#F3F3F7"}}>
                <img src="assets/userflow.jpg" alt="Swob user flow for finding a job and hiring workers" style={{display: "block", width: "100%", height: "auto"}} />
              </figure>
            </section>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"11"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"Design system"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"Built to scale."}
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"A focused system of type, color, icons and components keeps every screen consistent across the job-seeker and employer experiences."}
                </p>
              </div>
              <div style={{display: "grid", gridTemplateColumns: v.cs.dsCols, gap: "16px"}}>
                <div data-reveal="" style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "24px", display: "flex", flexDirection: "column", gap: "16px"}}>
                  <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                    {"Typeface"}
                  </span>
                  <span style={{fontFamily: "Inter, sans-serif", fontSize: "clamp(56px, 7vw, 88px)", lineHeight: "1", fontWeight: "600", letterSpacing: "-0.03em", color: v.t.txt}}>
                    {"Aa"}
                  </span>
                  <span style={{fontFamily: "Inter, sans-serif", fontSize: "22px", fontWeight: "600", color: v.t.txt}}>
                    {"Inter"}
                  </span>
                  <span style={{fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: "400", lineHeight: "1.6", letterSpacing: "0.08em", color: v.t.sec}}>
                    {"ABCDEFGHIJKLMNOPQRSTUVWXYZ"}
                    <br />
                    {"abcdefghijklmnopqrstuvwxyz"}
                    <br />
                    {"0123456789"}
                  </span>
                </div>
                <div data-reveal="" data-delay="120" style={{background: v.t.surf, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "24px", display: "flex", flexDirection: "column", gap: "16px"}}>
                  <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                    {"Color"}
                  </span>
                  <div style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px"}}>
                    {(v.cs.brand || []).map((c, cIndex) => (
                      <React.Fragment key={cIndex}>
                        <div style={{display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "4px", height: "96px", padding: "16px", boxSizing: "border-box", borderRadius: "14px", background: c.hex, color: c.ink}}>
                          <span style={{fontSize: "13px", fontWeight: "500"}}>
                            {c.name}
                          </span>
                          <span style={{fontSize: "11px", fontWeight: "400", opacity: "0.8"}}>
                            {c.hex}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div style={{display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "8px"}}>
                    {(v.cs.swatches || []).map((c, cIndex) => (
                      <React.Fragment key={cIndex}>
                        <div style={{display: "flex", flexDirection: "column", gap: "8px", alignItems: "center"}}>
                          <span style={{width: "100%", aspectRatio: "1", borderRadius: "12px", background: c, border: `1px solid ${v.t.border}`}} />
                          <span style={{fontSize: "10px", fontWeight: "400", color: v.t.muted}}>
                            {c}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
              <figure data-reveal="" data-anim="wipe" style={{margin: "0", borderRadius: "clamp(18px, 2.4vw, 26px)", overflow: "hidden", border: `1px solid ${v.t.border}`, background: "#F3F3F7"}}>
                <img src="assets/components.jpg" alt="Swob components: alerts, buttons, step indicator, dropdowns, controls, calendar and status indicators" style={{display: "block", width: "100%", height: "auto"}} />
              </figure>
            </section>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"12"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"Wireframes"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"Structure before style."}
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"Low-fidelity wireframes covered the chat-based application, phone verification, location sharing, availability and the employer dashboard before any visual design."}
                </p>
              </div>
              <figure data-reveal="" data-anim="wipe" style={{margin: "0", borderRadius: "clamp(18px, 2.4vw, 26px)", overflow: "hidden", border: `1px solid ${v.t.border}`, background: "#F3F3F7"}}>
                <img src="assets/wireframes.jpg" alt="Swob wireframes for onboarding, chat application and employer screens" style={{display: "block", width: "100%", height: "auto"}} />
              </figure>
            </section>
            <section style={{display: "flex", flexDirection: "column", gap: "round(nearest, clamp(24px, 3vw, 32px), 8px)", paddingTop: v.caseY}}>
              <div data-reveal="" style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: v.headW("820px")}}>
                <span style={{display: "inline-flex", alignItems: "center", gap: "16px", fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                  <span style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "14px", letterSpacing: "0", color: v.accent}}>
                    {"13"}
                  </span>
                  <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.t.lineStrong}} />
                  {"The final UI"}
                </span>
                <h2 style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(28px, 4.2vw, 52px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"Polished, fast, friendly."}
                </h2>
                <p style={{margin: "0", fontSize: "14px", fontWeight: "300", lineHeight: "1.7", color: v.t.sub, maxWidth: v.headW("640px")}}>
                  {"The final interface brings polished visuals, intuitive interactions and seamless navigation to both sides of the hiring loop."}
                </p>
              </div>
              <figure data-reveal="" data-anim="wipe" style={{margin: "0", borderRadius: "clamp(18px, 2.4vw, 26px)", overflow: "hidden", border: `1px solid ${v.t.border}`, background: "#F3F3F7"}}>
                <img src="assets/finalui.jpg" alt="Final Swob UI screens: chat application, pricing, brand dashboard and QR code job posting" style={{display: "block", width: "100%", height: "auto"}} />
              </figure>
              <figure data-reveal="" data-anim="wipe" style={{margin: "0", borderRadius: "clamp(18px, 2.4vw, 26px)", overflow: "hidden", border: `1px solid ${v.t.border}`, background: "#0A7CF0"}}>
                <img src="assets/showcase.jpg" alt="Swob marketing screens: Jobs Just Around, Manage Brands, and Save as You Grow pricing" style={{display: "block", width: "100%", height: "auto"}} />
              </figure>
            </section>
            <div data-reveal="" style={{marginTop: v.caseY, background: v.cs.hmwBg, border: `1px solid ${v.t.border}`, borderRadius: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", padding: "round(nearest, clamp(24px, 4vw, 48px), 8px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px"}}>
              <div style={{display: "flex", flexDirection: "column", gap: "8px", maxWidth: "620px"}}>
                <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.accent}}>
                  {"Swob is live"}
                </span>
                <p style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(26px, 3.4vw, 44px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", color: v.t.txt}}>
                  {"See it working "}
                  <span style={{color: "transparent", WebkitTextStroke: `1.2px ${v.t.muted}`}}>
                    {"in the real world."}
                  </span>
                </p>
              </div>
              <div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>
                <a href="https://swobapp.com/" target="_blank" rel="noopener" style={{position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", height: "40px", padding: "0 16px", boxSizing: "border-box", borderRadius: "999px", fontSize: "14px", fontWeight: "500", textDecoration: "none", cursor: "pointer", fontFamily: "inherit", background: v.accent, color: v.t.bg}}>
                  <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                  {"Visit swobapp.com ↗"}
                </a>
                <button type="button" onClick={v.closeCase} style={{position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", height: "40px", padding: "0 16px", boxSizing: "border-box", borderRadius: "999px", fontSize: "14px", fontWeight: "500", textDecoration: "none", cursor: "pointer", fontFamily: "inherit", border: `1px solid ${v.t.lineStrong}`, background: "transparent", color: v.t.txt}}>
                  <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                  {"← Back to all work"}
                </button>
              </div>
            </div>
          </article>
        </>
      ) : null}
      <section id="contact" style={{position: "relative", borderTop: v.divider}}>
        <div style={{maxWidth: "1240px", margin: "0 auto", padding: `48px ${v.padX} 56px`, display: "flex", flexDirection: "column", gap: "48px"}}>
          <div data-reveal="" style={{color: v.c.text, display: "flex", flexDirection: "column", gap: "32px"}}>
            <div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
              <span style={{display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "12px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.muted}}>
                <span aria-hidden="true" style={{width: "32px", height: "1px", background: v.accent}} />
                {"Your next product"}
              </span>
              <h2 data-reveal="" data-anim="words" style={{margin: "0", fontFamily: "Syne, 'Arial Narrow', sans-serif", fontSize: "clamp(40px, 5.6vw, 76px)", lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "700", textTransform: "uppercase", maxWidth: "1000px"}}>
                <span data-wi="" style={{display: "inline-block"}}>
                  {"Have"}
                </span>
                {" "}
                <span data-wi="" style={{display: "inline-block"}}>
                  {"a"}
                </span>
                {" "}
                <span data-wi="" style={{display: "inline-block"}}>
                  {"product"}
                </span>
                {" "}
                <span data-wi="" style={{display: "inline-block", color: "transparent", WebkitTextStroke: `1.5px ${v.t.muted}`}}>
                  {"people"}
                </span>
                {" "}
                <span data-wi="" style={{display: "inline-block", color: "transparent", WebkitTextStroke: `1.5px ${v.t.muted}`}}>
                  {"should"}
                </span>
                {" "}
                <span data-wi="" style={{display: "inline-block", color: "transparent", WebkitTextStroke: `1.5px ${v.t.muted}`}}>
                  {"love?"}
                </span>
                <br />
                <span data-wi="" style={{display: "inline-block", color: v.accent}}>
                  {"Let’s"}
                </span>
                {" "}
                <span data-wi="" style={{display: "inline-block", color: v.accent}}>
                  {"design"}
                </span>
                {" "}
                <span data-wi="" style={{display: "inline-block", color: v.accent}}>
                  {"it"}
                </span>
                {" "}
                <span data-wi="" style={{display: "inline-block", color: v.accent}}>
                  {"together."}
                </span>
              </h2>
            </div>
            <div data-reveal="" data-delay="120" style={{display: "flex", flexDirection: "column", gap: "16px", padding: "round(nearest, clamp(16px, 2.6vw, 24px), 8px) 0", borderTop: v.divider, borderBottom: v.divider}}>
              <span style={{fontSize: "12px", fontWeight: "700", letterSpacing: "normal", textTransform: "uppercase", color: v.t.sec}}>
                {"Get in touch"}
              </span>
              <div style={{display: "flex", alignItems: "center", gap: "round(nearest, clamp(8px, 1.6vw, 16px), 8px)", flexWrap: "wrap"}}>
                <a href="mailto:gorkarapetyan.info@gmail.com" onMouseEnter={v.mailHover} onMouseLeave={v.mailLeave} style={{display: "inline-flex", alignItems: "center", gap: "round(nearest, clamp(8px, 1.4vw, 16px), 8px)", color: v.c.text, textDecoration: "none", fontSize: "16px", fontWeight: "300", letterSpacing: "-0.02em", lineHeight: "1.2", whiteSpace: "nowrap"}}>
                  <span style={{position: "relative", display: "inline-block", paddingBottom: "4px"}}>
                    <span ref={v.setEmailText}>
                      {"gorkarapetyan.info@gmail.com"}
                    </span>
                    <span ref={v.setMailLine} aria-hidden="true" style={{position: "absolute", left: "0", right: "0", bottom: "0", height: "2px", background: v.accent, transformOrigin: "0 50%", transform: "scaleX(0.18)"}} />
                  </span>
                </a>
                <div style={{position: "relative", marginLeft: "auto", display: "flex", alignItems: "center"}}>
                  {v.copied ? (
                    <>
                      <span data-copy-note="" role="status" style={{position: "absolute", right: "0", bottom: "calc(100% + 8px)", zIndex: "2", display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", background: "#1C1D23", border: `1px solid ${v.t.lineStrong}`, boxSizing: "border-box", color: v.t.txt, fontSize: "12px", fontWeight: "600", whiteSpace: "nowrap", pointerEvents: "none", boxShadow: "0 8px 20px rgba(0, 0, 0, 0.35)"}}>
                        {"Copied!"}
                      </span>
                    </>
                  ) : null}
                  <button type="button" data-email-action="" onClick={v.copyEmail} aria-label={v.copyLabel} title={v.copyLabel} style={{position: "relative", flex: "0 0 40px", width: "40px", height: "40px", boxSizing: "border-box", padding: "0", borderRadius: "999px", border: `1px solid ${v.copyBorder}`, background: v.copyBg, color: v.copyInk, display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "background 250ms ease, border-color 250ms ease"}}>
                    <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                    {v.notCopied ? (
                      <>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{display: "block"}}>
                          <rect x="8" y="8" width="12" height="12" rx="3" />
                          <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                        </svg>
                      </>
                    ) : null}
                    {v.copied ? (
                      <>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{display: "block"}}>
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </>
                    ) : null}
                  </button>
                </div>
                <span aria-live="polite" style={{position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)"}}>
                  {v.copyLive}
                </span>
              </div>
              <div style={{display: "flex", alignItems: "center", gap: "round(nearest, clamp(8px, 1.6vw, 16px), 8px)", flexWrap: "wrap"}}>
                <a href="tel:+37496779933" onMouseEnter={v.telHover} onMouseLeave={v.telLeave} aria-label="Call Gor Karapetyan at +374 96 77 99 33" style={{display: "inline-flex", alignItems: "center", gap: "round(nearest, clamp(8px, 1.4vw, 16px), 8px)", color: v.c.text, textDecoration: "none", fontSize: "16px", fontWeight: "300", letterSpacing: "-0.02em", lineHeight: "1.2", whiteSpace: "nowrap"}}>
                  <span style={{position: "relative", display: "inline-block", paddingBottom: "4px"}}>
                    {"+374 96 77 99 33"}
                    <span ref={v.setTelLine} aria-hidden="true" style={{position: "absolute", left: "0", right: "0", bottom: "0", height: "2px", background: v.accent, transformOrigin: "0 50%", transform: "scaleX(0.18)"}} />
                  </span>
                </a>
                <a href="tel:+37496779933" aria-label="Call +374 96 77 99 33" title="Call" style={{position: "relative", marginLeft: "auto", flex: "0 0 40px", width: "40px", height: "40px", boxSizing: "border-box", borderRadius: "999px", border: `1px solid ${v.t.lineStrong}`, color: v.c.text, display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none"}}>
                  <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 4h3.5l2 5-2.5 1.5a11 11 0 0 0 5.5 5.5L15 13.5l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                  </svg>
                </a>
              </div>
            </div>
            <div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>
              <a href="assets/Gor-Karapetyan-CV.pdf" target="_blank" rel="noopener" aria-label="Open CV (PDF) in a new tab" style={{position: "relative", flex: "1 1 0", minWidth: "0", maxWidth: "160px", display: "inline-flex", alignItems: "center", justifyContent: "center", height: "40px", boxSizing: "border-box", padding: "0 16px", borderRadius: "999px", border: `1px solid ${v.c.line}`, color: v.c.text, textDecoration: "none", fontWeight: "500", fontSize: "14px", letterSpacing: "0"}}>
                <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                {"CV"}
              </a>
              <a href="https://www.linkedin.com/in/gor-karapetyan/" target="_blank" rel="noopener" style={{position: "relative", flex: "1 1 0", minWidth: "0", maxWidth: "160px", display: "inline-flex", alignItems: "center", justifyContent: "center", height: "40px", boxSizing: "border-box", padding: "0 16px", borderRadius: "999px", border: `1px solid ${v.c.line}`, color: v.c.text, textDecoration: "none", fontWeight: "500", fontSize: "14px", letterSpacing: "0"}}>
                <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                {"LinkedIn"}
              </a>
              <a href="https://www.behance.net/gorkarapetyan10" target="_blank" rel="noopener" style={{position: "relative", flex: "1 1 0", minWidth: "0", maxWidth: "160px", display: "inline-flex", alignItems: "center", justifyContent: "center", height: "40px", boxSizing: "border-box", padding: "0 16px", borderRadius: "999px", border: `1px solid ${v.c.line}`, color: v.c.text, textDecoration: "none", fontWeight: "500", fontSize: "14px", letterSpacing: "0"}}>
                <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
                {"Behance"}
              </a>
            </div>
          </div>
          <footer style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", fontSize: "14px", fontWeight: "300", color: v.t.muted}}>
            <span style={{display: "inline-flex", alignItems: "center", gap: "8px"}}>
              {"© 2026 "}
              <span data-footmark="" role="img" aria-label="Gor Karapetyan" style={{fontFamily: "Syne, 'Arial Narrow', sans-serif", fontWeight: "700", fontSize: "20px", lineHeight: "1.2", letterSpacing: "-0.02em", color: v.t.txt}}>
                {"G"}
                <span aria-hidden="true" style={{color: v.accent, margin: "0 1px"}}>
                  {"/"}
                </span>
                {"K"}
              </span>
            </span>
          </footer>
        </div>
      </section>
      <button type="button" data-totop="" onClick={v.toTop} aria-label="Back to top" tabIndex={v.topTab} style={{position: "fixed", right: `max(${v.padX}, calc((100vw - 1240px) / 2))`, bottom: "48px", zIndex: "25", width: "40px", height: "40px", boxSizing: "border-box", borderRadius: "999px", border: `1.5px solid ${v.t.txt}`, padding: "0", background: v.headerBg, backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", color: v.t.txt, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", opacity: v.topOpacity, transform: `translateY(${v.topShift})`, transition: "opacity 400ms ease, transform 500ms cubic-bezier(.22,1,.36,1)", pointerEvents: v.topPointer}}>
        <span aria-hidden="true" data-hit="" style={{position: "absolute", inset: "-8px", borderRadius: "inherit"}} />
        <svg aria-hidden="true" width="40" height="40" viewBox="0 0 40 40" style={{position: "absolute", top: "-1.5px", left: "-1.5px", width: "40px", height: "40px", transform: "rotate(-90deg)", overflow: "visible"}}>
          <circle ref={v.setRing} cx="20" cy="20" r="19.25" fill="none" stroke={v.accent} strokeWidth="1.5" strokeLinecap="round" strokeDasharray="120.95" strokeDashoffset="120.95" />
        </svg>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={v.t.txt} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{position: "relative", display: "block"}}>
          <path d="M8 13.5V2.5M3.5 7 8 2.5 12.5 7" />
        </svg>
      </button>
    </div>
    );
  }
}

Portfolio.defaultProps = { theme: 'Cinematic Ruby' };
