/* eslint-disable */
// Behaviour for the /v6 homepage concept (scroll-scrubbed hero, overview tunnel,
// portfolio carousel, full-screen menu, logo intro). Ported verbatim from the
// "Homepage v31 · Light overview, footer and menu" design component; only the image
// URLs were changed to point at /assets/v3 (shared with /v3). The view lives in HomeV6.jsx.
import { Component } from "react";

export default class HomeV6Logic extends Component {
  state = {};

  componentDidMount() {
    var self = this;
    this._tp = 0; this._tv = 0; this._tt = 0;
    this._px = 0; this._pvx = 0; this._ptx = 0;
    this._py = 0; this._pvy = 0; this._pty = 0;
    this._raf = null;
    this._tick = function (now) {
      var dt = Math.min(0.05, Math.max(0.001, (now - self._last) / 1000));
      self._last = now;
      var steps = 4, h = dt / steps;
      for (var s = 0; s < steps; s++) {
        self._tv += (180 * (self._tt - self._tp) - 27 * self._tv) * h;
        self._tp += self._tv * h;
        self._pvx += ((60 * (self._ptx - self._px) - 25 * self._pvx) / 0.5) * h;
        self._px += self._pvx * h;
        self._pvy += ((60 * (self._pty - self._py) - 25 * self._pvy) / 0.5) * h;
        self._py += self._pvy * h;
      }
      var settled = Math.abs(self._tt - self._tp) < 0.0001 && Math.abs(self._tv) < 0.0005 &&
        Math.abs(self._ptx - self._px) < 0.001 && Math.abs(self._pty - self._py) < 0.001 &&
        Math.abs(self._pvx) < 0.001 && Math.abs(self._pvy) < 0.001;
      if (settled) { self._tp = self._tt; self._px = self._ptx; self._py = self._pty; self._tv = 0; self._pvx = 0; self._pvy = 0; }
      self.tunApply();
      self._raf = settled ? null : window.requestAnimationFrame(self._tick);
    };
    this._gp = 0;
    this._pgTo = 0;
    this._graf = null;
    this._gtick = function (now) {
      var t = Math.min(1, Math.max(0, (now - self._pgT0) / self._pgDur));
      var e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      self._gp = self._pgFrom + (self._pgTo - self._pgFrom) * e;
      if (t >= 1) { self._gp = self._pgTo; }
      self.pgApply(self._gp);
      if (!self._pgTitled && t >= 0.3) { self._pgTitled = true; self.pgTitleTo(self._pgTo); }
      self._graf = t < 1 ? window.requestAnimationFrame(self._gtick) : null;
    };
    this._htick = function (now) {
      var dt = Math.min(0.1, Math.max(0, (now - self._hlast) / 1000));
      self._hlast = now;
      var k = 1 - Math.exp(-dt / 0.09);
      self._hf += (self._hft - self._hf) * k;
      if (Math.abs(self._hft - self._hf) < 0.02) { self._hf = self._hft; }
      self.heroDraw();
      self.heroNav();
      self._hraf = self._hf !== self._hft ? window.requestAnimationFrame(self._htick) : null;
    };
    this._onScroll = function () { self.heroTarget(false); self.tunTarget(false); self.pgTarget(false); self.navTheme(); };
    this._onMove = function (e) {
      if (self.reduced() || self.props.pointerParallax === false) { return; }
      self._ptx = (e.clientX / window.innerWidth - 0.5) * 2;
      self._pty = (e.clientY / window.innerHeight - 0.5) * 2;
      self.tunKick();
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') { return; }
      if (!self.hnHover()) { return; }
      self._hnPtr = true;
      self._hnTx = self._ptx; self._hnTy = self._pty;
      if (self._hnOn) { self.hnKick(); }
    };
    this._onOut = function (e) { if (!e.relatedTarget) { self._hnPtr = false; self.hnKick(); } };
    window.addEventListener('mouseout', this._onOut);
    window.addEventListener('scroll', this._onScroll, { passive: true });
    this._onResize = function () { self._ovBand = null; self._abGeo = null; self._ab2G = null; self.heroNavLayout(); self._onScroll(); self.navTheme(); };
    window.addEventListener('resize', this._onResize);
    // the overview is measured for its centred lines: measure again once the web font has arrived
    this._onFonts = function () { self._ovBand = null; self._ab2G = null; self._abmW = null; self.tunApply(); };
    if (document.fonts) {
      if (document.fonts.ready) { document.fonts.ready.then(this._onFonts); }
      if (document.fonts.addEventListener) { document.fonts.addEventListener('loadingdone', this._onFonts); }
    }
    window.addEventListener('pointermove', this._onMove, { passive: true });
    this.tunTarget(true);
    this.pgTarget(true);
    (this._pgimg || []).forEach(function (img) { if (img && img.decode) { img.decode().catch(function () {}); } });
    this.themeInit();
    this.introStart();
    this.heroInit();
    this.heroNavLayout();
    this.heroTarget(true);
    this.ftObserve();
  }
  ftObserve() {
    var self = this;
    if (this._ftio || !this._ft) { return; }
    if (typeof IntersectionObserver === 'undefined') { this.setState({ ftMode: 'on' }); return; }
    this._ftio = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var fm = (self.state && self.state.ftMode) || 'off';
        if (entries[i].isIntersecting) { if (fm !== 'on') { self.setState({ ftMode: 'on' }); } }
        else if (fm === 'on') { self.setState({ ftMode: 'hide' }); }
      }
    }, { threshold: 0, rootMargin: '0px 0px -15% 0px' });
    this._ftio.observe(this._ft);
  }
  componentWillUnmount() {
    if (this._ftio) { this._ftio.disconnect(); this._ftio = null; }
    if (this._pgio) { this._pgio.disconnect(); this._pgio = null; }
    if (this._ovio) { this._ovio.disconnect(); this._ovio = null; }
    window.removeEventListener('scroll', this._onScroll);
    window.removeEventListener('resize', this._onResize);
    if (document.fonts && document.fonts.removeEventListener && this._onFonts) { document.fonts.removeEventListener('loadingdone', this._onFonts); }
    window.removeEventListener('pointermove', this._onMove);
    window.removeEventListener('mouseout', this._onOut);
    if (this._hnRaf) { window.cancelAnimationFrame(this._hnRaf); this._hnRaf = null; }
    if (this._raf) { window.cancelAnimationFrame(this._raf); this._raf = null; }
    if (this._graf) { window.cancelAnimationFrame(this._graf); this._graf = null; }
    if (this._wraf) { window.cancelAnimationFrame(this._wraf); this._wraf = null; }
    this._aOn = false;
    if (this._araf) { window.cancelAnimationFrame(this._araf); this._araf = null; }
    if (this._pgWarmT) { clearTimeout(this._pgWarmT); this._pgWarmT = null; }
    if (this._pgNameT) { clearTimeout(this._pgNameT); this._pgNameT = null; }
    if (this._pgFinT) { clearTimeout(this._pgFinT); this._pgFinT = null; }
    if (this._nmT) { clearTimeout(this._nmT); this._nmT = null; }
    if (this._hraf) { window.cancelAnimationFrame(this._hraf); this._hraf = null; }
    this.introStop(false);
    if (this._mT) { clearTimeout(this._mT); this._mT = null; }
    if (this._swT) { clearTimeout(this._swT); this._swT = null; }
    if (this._mLocked) { document.documentElement.style.overflow = this._mOvf || ''; document.documentElement.style.scrollbarGutter = this._mGut || ''; this._mLocked = false; }
    if (this._onIntroResize) { window.removeEventListener('resize', this._onIntroResize); }
    if (this._onIntroVis) { document.removeEventListener('visibilitychange', this._onIntroVis); this._onIntroVis = null; }
    if (this._hLagT) { clearTimeout(this._hLagT); this._hLagT = null; }
  }
  reduced() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  tunKick() {
    if (!this._raf) {
      this._last = (window.performance && performance.now) ? performance.now() : Date.now();
      this._raf = window.requestAnimationFrame(this._tick);
    }
  }
  tunTarget(snap) {
    // progress through the About section in screen heights: negative while it rises into view, then the
    // pinned stages (sentence one, sentence two, the map, the project zoom)
    var el = this._tun;
    if (!el) { return; }
    var vh = window.innerHeight;
    var u = 0.2;
    this._tunVis = true;
    this._abStatic = true;
    if (el.offsetHeight > vh * 1.5) {
      var rect = el.getBoundingClientRect();
      this._abStatic = false;
      this._tunVis = rect.bottom > vh * 0.25 && rect.top < vh * 0.75;
      u = Math.max(-1, Math.min((el.offsetHeight - vh) / vh, -rect.top / vh));
    }
    if (el.classList) { el.classList.toggle('ab-static', this._abStatic); }
    this._tt = u;
    if (snap) { this._tp = u; this._tv = 0; this.tunApply(); return; }
    this.tunKick();
  }
  lerpStops(v, xs, ys) {
    if (v <= xs[0]) { return ys[0]; }
    for (var i = 1; i < xs.length; i++) {
      if (v <= xs[i]) { return ys[i - 1] + (ys[i] - ys[i - 1]) * (v - xs[i - 1]) / (xs[i] - xs[i - 1]); }
    }
    return ys[ys.length - 1];
  }
  introReal() {
    var h = window.innerHeight, w = window.innerWidth;
    return h > 240 && w > 320 && h <= 1600;
  }
  introStart() {
    // The intro runs whenever the page is shown in a real browser window: on load, and again each time the
    // artboard is opened full-window from the canvas. On the tall static canvas the logo simply sits in the header.
    var self = this;
    this._iReal = this.introReal();
    this._onIntroResize = function () {
      var real = self.introReal();
      if (real && !self._iReal) { self.introPlay(); }
      self._iReal = real;
    };
    window.addEventListener('resize', this._onIntroResize);
    if (this._iReal) { this.introPlay(); }
    else if (window.innerHeight <= 1600) {
      var ov = this._intro || (document.querySelector ? document.querySelector('.intro') : null);
      if (ov) { ov.style.display = 'none'; }
    }
    this.navTheme();
  }
  introEls() {
    var q = function (sel) { return document.querySelector ? document.querySelector(sel) : null; };
    this._intro = this._intro || q('.intro');
    this._brand = this._brand || q('.brand');
    this._navEl = this._navEl || q('.navx');
    return !!(this._intro && this._brand && this._brand.querySelector);
  }
  introPlay() {
    // One logo element does everything: it is drawn in the middle of the white screen, then glides into the header.
    var self = this;
    if (!this.introEls()) { return; }
    var ov = this._intro, brand = this._brand, nav = this._navEl;
    if (this.reduced()) { ov.style.display = 'none'; return; }
    if (document.visibilityState === 'hidden') {
      if (!this._onIntroVis) {
        this._onIntroVis = function () {
          if (document.visibilityState === 'hidden') { return; }
          document.removeEventListener('visibilitychange', self._onIntroVis);
          self._onIntroVis = null;
          self.introPlay();
        };
        document.addEventListener('visibilitychange', this._onIntroVis);
      }
      return;
    }
    this.introStop(false);
    var real = window.innerHeight <= 1600;
    var all = function (sel) { return Array.prototype.slice.call(brand.querySelectorAll(sel)); };
    // white screen on, header controls held back, page parked at the top
    ov.style.display = ''; ov.style.position = ''; ov.style.top = ''; ov.style.bottom = ''; ov.style.height = ''; ov.style.opacity = '1';
    ov.style.animation = 'none'; void ov.offsetWidth; ov.style.animation = '';
    ov.classList.add('is-on');
    if (nav) { nav.classList.add('n-intro'); }
    if (real) {
      if (window.scrollY > 0) { window.scrollTo(0, 0); }
      var de = document.documentElement;
      this._iOvf = de.style.overflow; de.style.overflow = 'hidden'; this._iLocked = true;
      var rc = ov.getBoundingClientRect();
      if (Math.abs(rc.top) > 2 || rc.height > window.innerHeight * 1.05) {
        ov.style.position = 'absolute'; ov.style.top = '0px'; ov.style.bottom = 'auto'; ov.style.height = window.innerHeight + 'px';
      }
    }
    // where the logo rests in the header, and how large it is drawn in the middle of the screen
    brand.style.transform = '';
    var R = brand.getBoundingClientRect(), orc = ov.getBoundingClientRect();
    var Wi = Math.min(560, window.innerWidth * 0.76);
    var k = Wi / Math.max(1, R.width);
    this._iGeo = { left: R.left, top: R.top, h: R.height, k: k, Wi: Wi, X0: orc.left + (orc.width - Wi) / 2, Y0: orc.top + (orc.height - R.height * k) / 2, ovTop: orc.top, H: orc.height };
    ov.style.clipPath = 'inset(0px 0px 0px 0px)';
    var W = window.innerWidth, H = real ? window.innerHeight : (ov.offsetHeight || window.innerHeight);
    var seed = (Date.now() % 100000) + 11, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    rnd(); rnd();
    var base = rnd() * Math.PI * 2;
    var pieces = all('.ip');
    this._iP = pieces.map(function (el, i) {
      // each solid starts somewhere different on screen, larger and turned, then settles into the mark
      var a = base + i * (Math.PI * 2 / pieces.length) + (rnd() - 0.5) * 0.9, dist = 0.24 + rnd() * 0.14;
      var sgn = rnd() < 0.5 ? -1 : 1;
      return { el: el, dx: Math.cos(a) * dist * W / k, dy: Math.sin(a) * dist * H * 1.15 / k, r: sgn * (18 + rnd() * 40), s: 1.5 + rnd() * 0.7, t0: 0.04 + i * 0.07 + rnd() * 0.06 };
    });
    this._iS = brand.querySelector('.ip-s');
    this._iHairEl = brand.querySelector('.ihair');
    this._iL1 = all('.il1');
    this._iL2 = all('.il2');
    this._iMoved = false;
    this._iActive = true;
    this.introAt(-1);
    this._iClock = 0; this._iLast = null;
    this._iTick = function (now) {
      if (!self._iActive) { return; }
      if (self._iLast === null) { self._iLast = now; }
      self._iClock += Math.min(0.25, Math.max(0, (now - self._iLast) / 1000));
      self._iLast = now;
      var done = true;
      try { done = self.introAt((self._iClock - 0.12) / 0.95); } catch (err) { done = true; }
      if (done) { self.introStop(true); } else { self._iRaf = window.requestAnimationFrame(self._iTick); }
    };
    this._iRaf = window.requestAnimationFrame(this._iTick);
    this._iSafe = setTimeout(function () { self.introStop(true); }, 6500);
  }
  introStop(hide) {
    if (this._iRaf) { window.cancelAnimationFrame(this._iRaf); this._iRaf = null; }
    if (this._iSafe) { clearTimeout(this._iSafe); this._iSafe = null; }
    if (this._iLocked) { document.documentElement.style.overflow = this._iOvf || ''; this._iLocked = false; }
    this._iActive = false;
    if (hide) {
      // the logo is already in place in the header; just settle every part and clear the white screen
      try { this.introAt(99); } catch (e) {}
      if (this._brand) { this._brand.style.transform = ''; }
      if (this._navEl) { this._navEl.classList.remove('n-intro'); }
      if (this._intro) { this._intro.classList.remove('is-on'); this._intro.style.display = 'none'; this._intro.style.clipPath = ''; }
      if (this._navEl) { this._navEl.classList.remove('n-snap'); }
      this.navTheme();
    }
  }
  introAt(t) {
    function cl(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
    function eo4(v) { return 1 - Math.pow(1 - v, 4); }
    function eio(v) { return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }
    var TM = 2.05, DM = 0.85;
    // 1. the mark's four solids fly in from across the screen and lock together
    var assembled = t >= 1.42;
    (this._iP || []).forEach(function (p) {
      if (assembled) { if (p._on !== 0) { p._on = 0; p.el.style.opacity = '0'; p.el.style.transform = ''; } return; }
      var l = cl((t - p.t0) / 1.12), e = eo4(l), m = 1 - e;
      var sc = p.s + (1 - p.s) * e;
      p.el.style.opacity = cl(l / 0.3).toFixed(3);
      p.el.style.transform = 'translate3d(' + (p.dx * m).toFixed(2) + 'px, ' + (p.dy * m).toFixed(2) + 'px, 0) rotate(' + (p.r * m).toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
      p._on = 1;
    });
    if (this._iS) { this._iS.style.opacity = assembled ? '' : '0'; }
    // 2. a hairline draws between the two lines of the name, then retracts
    if (this._iHairEl) {
      var x2 = eio(cl((t - 0.85) / 0.6)), x1 = eio(cl((t - 1.78) / 0.4));
      this._iHairEl.style.transform = 'translateX(' + (x1 * 100).toFixed(2) + '%) scaleX(' + Math.max(0, x2 - x1).toFixed(4) + ')';
      this._iHairEl.style.opacity = x2 - x1 < 0.002 ? '0' : '1';
    }
    // 3. letters rise into place, line by line
    function rise(list, start) {
      list.forEach(function (el, i) {
        var e = 1 - Math.pow(1 - cl((t - start - i * 0.045) / 0.6), 3);
        if (e >= 1) { el.removeAttribute('transform'); } else { el.setAttribute('transform', 'translate(0 ' + (26 * (1 - e)).toFixed(2) + ')'); }
      });
    }
    rise(this._iL1 || [], 1.0);
    rise(this._iL2 || [], 1.2);
    // 4. the same logo element is held in the middle of the screen, then glides into its place in the header
    var g = this._iGeo, brand = this._brand;
    if (g && brand) {
      var sx = 0.4206 * g.Wi * (1 - eio(cl((t - 0.95) / 0.7)));
      var e2 = eio(cl((t - TM) / DM));
      var tx = (g.X0 + sx - g.left) * (1 - e2), ty = (g.Y0 - g.top) * (1 - e2), s2 = g.k + (1 - g.k) * e2;
      brand.style.transform = e2 >= 1 ? '' : 'translate3d(' + tx.toFixed(2) + 'px, ' + ty.toFixed(2) + 'px, 0) scale(' + s2.toFixed(5) + ')';
    }
    // 5. the white lifts like a shutter from the bottom, so the homepage comes up while the logo is travelling.
    //    It rises in one continuous move (no band left waiting at the top) and the logo takes its header colour
    //    the moment the edge passes it, so it stays readable on both sides of the edge.
    var done = t >= TM + DM + 0.1;
    if (this._intro && g && brand) {
      var edge = t < TM ? g.H : g.H * (1 - eio(cl((t - TM) / (DM + 0.1))));
      if (t >= 99) { edge = 0; }
      this._intro.style.clipPath = 'inset(0px 0px ' + Math.max(0, g.H - edge).toFixed(1) + 'px 0px)';
      var lc = g.top + (g.Y0 - g.top) * (1 - e2) + g.h * s2 * 0.5 - g.ovTop;
      if (!this._iMoved && t >= TM && edge <= lc) {
        this._iMoved = true;
        if (this._navEl) { this._navEl.classList.add('n-snap'); this._navEl.classList.remove('n-intro'); }
        this.navTheme();
        var nv = this._navEl;
        setTimeout(function () { if (nv) { nv.classList.remove('n-snap'); } }, 400);
      }
    }
    return done;
  }
  menuShift(open) {
    // full-screen menu: hold the page still while it is open; the header recolours as the overlay covers or uncovers it
    var de = document.documentElement, self = this;
    if (this._mT) { clearTimeout(this._mT); this._mT = null; }
    if (open) {
      if (!this._mLocked) { this._mOvf = de.style.overflow; this._mGut = de.style.scrollbarGutter; de.style.scrollbarGutter = 'stable'; de.style.overflow = 'hidden'; this._mLocked = true; }
      // recolour once the wipe has reached the header row
      this._mPending = true;
      this._mT = setTimeout(function () { self._mT = null; self._mPending = false; self.navTheme(); }, 170);
    } else {
      if (this._mLocked) { de.style.overflow = this._mOvf || ''; de.style.scrollbarGutter = this._mGut || ''; this._mLocked = false; }
      this._mPending = false;
      this._mT = setTimeout(function () { self._mT = null; self.navTheme(); }, 620);
    }
  }
  themeRoot() {
    return this._root || (this._root = (document.getElementById ? document.getElementById('top') : null));
  }
  setTheme(dark, quiet) {
    // light or dark across the page; remembered for the next visit
    var root = this.themeRoot();
    this._dark = !!dark;
    if (root && root.classList) { root.classList.toggle('t-dark', this._dark); }
    if (!quiet) { try { window.localStorage.setItem('ais-theme', this._dark ? 'dark' : 'light'); } catch (e) {} }
    if (!!(this.state && this.state.dark) !== this._dark) { this.setState({ dark: this._dark }); }
    this.navTheme();
    if (quiet || !root || !root.classList) { try { this.tunApply(); } catch (e) {} return; }
    // the line drawings fade out, are redrawn in the new colours, and fade back in while the page eases across
    var self = this;
    root.classList.add('t-swap');
    if (this._swT) { clearTimeout(this._swT); }
    this._swT = setTimeout(function () {
      self._swT = null;
      try { self.tunApply(); } catch (e) {}
      root.classList.remove('t-swap');
    }, 300);
  }
  themeInit() {
    // light or dark, as the visitor last chose
    var dark = false;
    try { dark = window.localStorage.getItem('ais-theme') === 'dark'; } catch (e) {}
    this.setTheme(dark, true);
    var root = this.themeRoot();
    if (root && root.classList && window.requestAnimationFrame) {
      window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { root.classList.add('t-ready'); }); });
    }
  }
  navTheme() {
    // logo and menu turn white over the photography and dark sections, and back to their colours over white
    var nav = this._navEl || (document.querySelector ? document.querySelector('.navx') : null);
    if (!nav || !nav.classList) { return; }
    this._navEl = nav;
    var vw = window.innerWidth, y = 46;
    var bl = this.navLightAt(Math.min(150, vw * 0.25), y), ml = this.navLightAt(vw - 70, y);
    if (this.state && this.state.menuOpen && !this._mPending) { bl = ml = !!this._dark; }
    else if (this._dark) { bl = ml = true; }
    if (bl !== this._nbl) { this._nbl = bl; nav.classList.toggle('nb-l', bl); }
    if (ml !== this._nml) { this._nml = ml; nav.classList.toggle('nm-l', ml); }
  }
  navLightAt(x, y) {
    function inR(el) {
      if (!el || !el.getBoundingClientRect) { return false; }
      var r = el.getBoundingClientRect();
      return y >= r.top && y < r.bottom;
    }
    if (this._pg && !this._pgHidden && inR(this._pg)) { return true; }
    if (inR(this._hero)) { return true; }
    if (inR(this._tun)) {
      if (this._dark) { return true; }
      var L = this._lensGeo;
      if (L && L.on) {
        if (L.full) { return true; }
        var dx = x - L.cx, dy = y - L.cy;
        if (dx * dx + dy * dy <= L.r * L.r) { return true; }
      }
      return false;
    }
    // the footer is light now, so the logo and menu keep their own colours over it
    return false;
  }
  heroFrames() {
    return ["/assets/v3/hero/frame-000.webp", "/assets/v3/hero/frame-001.webp", "/assets/v3/hero/frame-002.webp", "/assets/v3/hero/frame-003.webp", "/assets/v3/hero/frame-004.webp", "/assets/v3/hero/frame-005.webp", "/assets/v3/hero/frame-006.webp", "/assets/v3/hero/frame-007.webp", "/assets/v3/hero/frame-008.webp", "/assets/v3/hero/frame-009.webp", "/assets/v3/hero/frame-010.webp", "/assets/v3/hero/frame-011.webp", "/assets/v3/hero/frame-012.webp", "/assets/v3/hero/frame-013.webp", "/assets/v3/hero/frame-014.webp", "/assets/v3/hero/frame-015.webp", "/assets/v3/hero/frame-016.webp", "/assets/v3/hero/frame-017.webp", "/assets/v3/hero/frame-018.webp", "/assets/v3/hero/frame-019.webp", "/assets/v3/hero/frame-020.webp", "/assets/v3/hero/frame-021.webp", "/assets/v3/hero/frame-022.webp", "/assets/v3/hero/frame-023.webp", "/assets/v3/hero/frame-024.webp", "/assets/v3/hero/frame-025.webp", "/assets/v3/hero/frame-026.webp", "/assets/v3/hero/frame-027.webp", "/assets/v3/hero/frame-028.webp", "/assets/v3/hero/frame-029.webp", "/assets/v3/hero/frame-030.webp", "/assets/v3/hero/frame-031.webp", "/assets/v3/hero/frame-032.webp", "/assets/v3/hero/frame-033.webp", "/assets/v3/hero/frame-034.webp", "/assets/v3/hero/frame-035.webp", "/assets/v3/hero/frame-036.webp", "/assets/v3/hero/frame-037.webp", "/assets/v3/hero/frame-038.webp", "/assets/v3/hero/frame-039.webp", "/assets/v3/hero/frame-040.webp", "/assets/v3/hero/frame-041.webp", "/assets/v3/hero/frame-042.webp", "/assets/v3/hero/frame-043.webp", "/assets/v3/hero/frame-044.webp", "/assets/v3/hero/frame-045.webp", "/assets/v3/hero/frame-046.webp", "/assets/v3/hero/frame-047.webp", "/assets/v3/hero/frame-048.webp", "/assets/v3/hero/frame-049.webp", "/assets/v3/hero/frame-050.webp", "/assets/v3/hero/frame-051.webp", "/assets/v3/hero/frame-052.webp", "/assets/v3/hero/frame-053.webp", "/assets/v3/hero/frame-054.webp", "/assets/v3/hero/frame-055.webp", "/assets/v3/hero/frame-056.webp", "/assets/v3/hero/frame-057.webp", "/assets/v3/hero/frame-058.webp", "/assets/v3/hero/frame-059.webp", "/assets/v3/hero/frame-060.webp", "/assets/v3/hero/frame-061.webp", "/assets/v3/hero/frame-062.webp", "/assets/v3/hero/frame-063.webp", "/assets/v3/hero/frame-064.webp", "/assets/v3/hero/frame-065.webp", "/assets/v3/hero/frame-066.webp", "/assets/v3/hero/frame-067.webp", "/assets/v3/hero/frame-068.webp", "/assets/v3/hero/frame-069.webp", "/assets/v3/hero/frame-070.webp", "/assets/v3/hero/frame-071.webp", "/assets/v3/hero/frame-072.webp", "/assets/v3/hero/frame-073.webp", "/assets/v3/hero/frame-074.webp", "/assets/v3/hero/frame-075.webp", "/assets/v3/hero/frame-076.webp", "/assets/v3/hero/frame-077.webp", "/assets/v3/hero/frame-078.webp", "/assets/v3/hero/frame-079.webp", "/assets/v3/hero/frame-080.webp", "/assets/v3/hero/frame-081.webp", "/assets/v3/hero/frame-082.webp", "/assets/v3/hero/frame-083.webp", "/assets/v3/hero/frame-084.webp", "/assets/v3/hero/frame-085.webp", "/assets/v3/hero/frame-086.webp", "/assets/v3/hero/frame-087.webp", "/assets/v3/hero/frame-088.webp", "/assets/v3/hero/frame-089.webp", "/assets/v3/hero/frame-090.webp", "/assets/v3/hero/frame-091.webp", "/assets/v3/hero/frame-092.webp", "/assets/v3/hero/frame-093.webp", "/assets/v3/hero/frame-094.webp", "/assets/v3/hero/frame-095.webp", "/assets/v3/hero/frame-096.webp", "/assets/v3/hero/frame-097.webp", "/assets/v3/hero/frame-098.webp", "/assets/v3/hero/frame-099.webp", "/assets/v3/hero/frame-100.webp", "/assets/v3/hero/frame-101.webp", "/assets/v3/hero/frame-102.webp", "/assets/v3/hero/frame-103.webp", "/assets/v3/hero/frame-104.webp", "/assets/v3/hero/frame-105.webp", "/assets/v3/hero/frame-106.webp", "/assets/v3/hero/frame-107.webp", "/assets/v3/hero/frame-108.webp", "/assets/v3/hero/frame-109.webp", "/assets/v3/hero/frame-110.webp", "/assets/v3/hero/frame-111.webp", "/assets/v3/hero/frame-112.webp", "/assets/v3/hero/frame-113.webp", "/assets/v3/hero/frame-114.webp", "/assets/v3/hero/frame-115.webp", "/assets/v3/hero/frame-116.webp", "/assets/v3/hero/frame-117.webp", "/assets/v3/hero/frame-118.webp", "/assets/v3/hero/frame-119.webp", "/assets/v3/hero/frame-120.webp", "/assets/v3/hero/frame-121.webp", "/assets/v3/hero/frame-122.webp", "/assets/v3/hero/frame-123.webp", "/assets/v3/hero/frame-124.webp", "/assets/v3/hero/frame-125.webp", "/assets/v3/hero/frame-126.webp", "/assets/v3/hero/frame-127.webp", "/assets/v3/hero/frame-128.webp", "/assets/v3/hero/frame-129.webp", "/assets/v3/hero/frame-130.webp", "/assets/v3/hero/frame-131.webp", "/assets/v3/hero/frame-132.webp", "/assets/v3/hero/frame-133.webp", "/assets/v3/hero/frame-134.webp", "/assets/v3/hero/frame-135.webp", "/assets/v3/hero/frame-136.webp", "/assets/v3/hero/frame-137.webp", "/assets/v3/hero/frame-138.webp", "/assets/v3/hero/frame-139.webp", "/assets/v3/hero/frame-140.webp", "/assets/v3/hero/frame-141.webp"];
  }
  heroEdge() {
    return [["#f6eee4", "#f6f0e6"], ["#fcf7ea", "#fdf7e9"], ["#fdf7e9", "#fef7e9"], ["#fdf7eb", "#fef8eb"], ["#fdf7eb", "#fef7eb"], ["#fcf6eb", "#fcf7e9"], ["#fcf6eb", "#fcf7e9"], ["#fcf6eb", "#fcf7e9"], ["#fbf6ea", "#fcf7e9"], ["#fbf6ea", "#fcf7e9"], ["#fcf6ea", "#fcf7e9"], ["#fbf5ea", "#fcf6e8"], ["#fbf5ea", "#fcf6e8"], ["#fbf5ea", "#fcf6e9"], ["#fbf5ea", "#fcf6e9"], ["#fbf5e9", "#fcf6e8"], ["#fbf5ea", "#fcf6e8"], ["#fbf5e9", "#fcf6e8"], ["#fbf5e9", "#fcf6e8"], ["#fbf6e9", "#fcf6e8"], ["#fbf6e8", "#fbf6e8"], ["#fbf6e8", "#fbf6e7"], ["#fbf6e8", "#fbf6e7"], ["#fbf5e8", "#fbf5e7"], ["#fbf5e8", "#fbf5e7"], ["#fbf5e8", "#faf4e5"], ["#fbf5e9", "#faf4e6"], ["#fbf5e8", "#faf3e6"], ["#fbf5e8", "#f9f3e6"], ["#fbf5e9", "#f9f3e6"], ["#fbf6e8", "#f8f2e5"], ["#fbf6e8", "#f4eee1"], ["#fbf6e8", "#f3ede0"], ["#fbf6e9", "#f2ede0"], ["#fcf6e9", "#f2ede0"], ["#fbf7e8", "#f1ecde"], ["#fbf7e9", "#f3ede0"], ["#fcf7e9", "#f3eddf"], ["#fbf7e9", "#f4eee0"], ["#fbf7ea", "#faf5e6"], ["#fbf7ea", "#fbf5e7"], ["#fbf7ea", "#faf5e6"], ["#fbf7ea", "#faf5e6"], ["#fbf7ea", "#f9f5e6"], ["#fbf7e9", "#f8f5e6"], ["#faf7e8", "#f7f3e4"], ["#faf7e8", "#f6f3e3"], ["#faf6e7", "#f6f2e3"], ["#f8f5e6", "#f6f1e2"], ["#f8f4e5", "#f5f1e2"], ["#f7f4e4", "#f4f1e1"], ["#f7f4e5", "#f6f2e2"], ["#fcf9e8", "#fbf6e6"], ["#fdfae9", "#fcf9e8"], ["#fdfaea", "#fdfaea"], ["#fdfaea", "#fdfaea"], ["#fdfaea", "#fdfaea"], ["#fcf9ea", "#fdfaea"], ["#fbf8e9", "#fdfaea"], ["#fbf7e8", "#fdfae9"], ["#fbf8e9", "#fbf7e7"], ["#faf7e8", "#f8f2e2"], ["#faf7e8", "#f3eddd"], ["#faf7e8", "#f1ebda"], ["#faf7e8", "#efe8d7"], ["#faf7e8", "#ece5d3"], ["#faf8e8", "#e9e2d1"], ["#fcf9e9", "#e3dccc"], ["#fcf9e9", "#e2dbcb"], ["#fcf9e9", "#e3dccc"], ["#fdfaea", "#e3dccc"], ["#fdfaea", "#e5ddce"], ["#fdfaea", "#e3dccc"], ["#fdfaea", "#e3dccc"], ["#fdfaea", "#e3dbcb"], ["#fdfaea", "#e4dccc"], ["#fdfaea", "#e3dbcc"], ["#fdfaea", "#e0d8c8"], ["#fdfaea", "#e1d9c9"], ["#fdfaea", "#e1daca"], ["#fdfaea", "#e2daca"], ["#fdfaea", "#e3dbca"], ["#fdfaea", "#e3dcca"], ["#fdfaea", "#e3ddcb"], ["#fdfaea", "#e4ddcc"], ["#fdfaea", "#e4decc"], ["#fdfaea", "#e5decd"], ["#fdfaea", "#e6dfce"], ["#fdfaea", "#e6e0ce"], ["#fcf9e9", "#e6e0ce"], ["#fbf8e9", "#e7e1cf"], ["#fbf8e8", "#e7e1cf"], ["#fbf8e8", "#e7e1cf"], ["#fbf8e8", "#e7e1cf"], ["#fbf7e8", "#e7e1cf"], ["#faf6e7", "#e6e1ce"], ["#f9f6e7", "#e6e1ce"], ["#f9f6e6", "#e5e0ce"], ["#f9f5e6", "#e5e0cd"], ["#f9f5e6", "#e5e0cd"], ["#f8f5e5", "#e4dfcc"], ["#f6f3e3", "#e3dfcb"], ["#faf7e7", "#e8e3d0"], ["#fcf9e8", "#e9e3d1"], ["#fcf9e9", "#e8e3d0"], ["#fcf8e8", "#e7e2cf"], ["#faf7e6", "#e6e0ce"], ["#f6f2e2", "#e4decc"], ["#f1eddb", "#e3ddcb"], ["#e4dfc9", "#e0dac9"], ["#d7d1bb", "#dfd8c7"], ["#beb9a1", "#dcd5c4"], ["#8b8870", "#d8d1bf"], ["#6b6a5b", "#d5cebd"], ["#928472", "#cfc8b7"], ["#b09e89", "#ccc5b4"], ["#baa78c", "#c9c2b1"], ["#a1978b", "#c5bdae"], ["#a49d92", "#c1b9ab"], ["#bdb5a4", "#b9b1a4"], ["#aea799", "#b6aea2"], ["#a09c96", "#b4ada0"], ["#888885", "#b0a89c"], ["#7d7e7d", "#aba498"], ["#888886", "#a39d93"], ["#939391", "#99948b"], ["#93938f", "#8c8880"], ["#8f8f8e", "#79776f"], ["#919290", "#6c6c65"], ["#939492", "#5a5b56"], ["#939492", "#52544f"], ["#979795", "#4b4e4a"], ["#979796", "#474b47"], ["#969695", "#464a46"], ["#959594", "#434744"], ["#959594", "#434744"], ["#949494", "#424643"], ["#939393", "#414543"], ["#919290", "#3e4341"], ["#8d8d8d", "#3e4240"], ["#8b8c8b", "#3e4241"], ["#8a8b8a", "#3c403f"]];
  }
  heroInit() {
    // Load the frame sequence: first and last frame, then progressively finer steps, so early scrubbing already has frames.
    var self = this;
    var urls = this.heroFrames();
    var n = urls.length;
    this._hfImg = new Array(n);
    this._hfOk = new Array(n);
    this._hf = 0; this._hft = 0; this._hfDrawn = -1;
    var order = [], seen = {};
    function add(i) { if (i >= 0 && i < n && !seen[i]) { seen[i] = 1; order.push(i); } }
    add(0); add(n - 1);
    for (var step = 32; step >= 1; step = step / 2) { for (var i = 0; i < n; i += step) { add(i); } }
    var load = function (i) {
      var img = new Image();
      img.decoding = 'async';
      img.onload = function () {
        var done = function () {
          self._hfOk[i] = true;
          if (self._hfDrawn < 0 || Math.abs(i - Math.round(self._hf)) <= 2) { self._hfDrawn = -2; self.heroDraw(); }
        };
        if (img.decode) { img.decode().then(done, done); } else { done(); }
      };
      img.src = urls[i];
      self._hfImg[i] = img;
    };
    order.slice(0, 2).forEach(load);
    if (this._iActive) { this._hLagT = setTimeout(function () { self._hLagT = null; order.slice(2).forEach(load); }, 2400); }
    else { order.slice(2).forEach(load); }
  }
  heroTarget(snap) {
    var el = this._hero;
    if (!el) { return; }
    var hp = 0;
    if (el.offsetHeight > window.innerHeight * 1.5) {
      var r = el.getBoundingClientRect();
      var dist = el.offsetHeight - window.innerHeight;
      hp = Math.max(0, Math.min(1, -r.top / dist));
    }
    var n = this.heroFrames().length;
    // the drawing completes over the first 240vh; the finished render then holds for one screen with the menu
    this._hft = Math.min(1, hp / (240 / 340)) * (n - 1);
    if (snap || this.reduced()) { this._hf = this._hft; this.heroDraw(); this.heroNav(); return; }
    this.heroNav();
    if (!this._hraf) {
      this._hlast = (window.performance && performance.now) ? performance.now() : Date.now();
      this._hraf = window.requestAnimationFrame(this._htick);
    }
  }
  heroNavLayout() {
    // keep the menu pinned to the drawing: same cover fit as the canvas, so each marker sits on its spot in the render
    var cv = this._heroCv;
    var box = this._heroNav || (this._hero && this._hero.querySelector ? this._hero.querySelector('.hn') : null);
    if (!cv || !box || !box.style) { return; }
    this._heroNav = box;
    var W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H) { return; }
    var iw = 1600, ih = 900;
    var sc = Math.min(Math.max(W / iw, H / ih), (W / iw) * 1.35);
    var dw = iw * sc, dh = ih * sc;
    box.style.left = ((W - dw) / 2).toFixed(1) + 'px';
    box.style.top = ((H - dh) / 2).toFixed(1) + 'px';
    box.style.width = dw.toFixed(1) + 'px';
    box.style.height = dh.toFixed(1) + 'px';
    box.style.setProperty('--s', sc.toFixed(4));
  }
  heroNav() {
    // show the menu once the scrub has landed on the final render; hide it as soon as the visitor scrolls back
    var el = this._hero;
    if (!el || !el.classList) { return; }
    var n = this.heroFrames().length;
    var on = !!this._hnOn;
    if (!(el.offsetHeight > window.innerHeight * 1.5)) { on = false; }
    else if (!on && this._hft >= n - 1.01 && (this._hf || 0) >= n - 1.6) { on = true; }
    else if (on && this._hft < n - 3) { on = false; }
    if (on !== !!this._hnOn) {
      this._hnOn = on;
      if (on) { this.heroNavLayout(); }
      el.classList.toggle('hn-on', on);
      this.hnKick();
    }
  }
  hnHover() {
    if (this._hnCanHover === undefined) {
      try { this._hnCanHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches; } catch (e) { this._hnCanHover = true; }
    }
    return this._hnCanHover;
  }
  hnKick() {
    // the menu plane tilts gently with the cursor, and the labels drift a little further than their markers, like a layer floating in front of the facade
    if (this._hnRaf) { return; }
    var self = this;
    this._hnLast = null;
    if (!this._hnTick) {
      this._hnTick = function (now) {
        self._hnRaf = null;
        var dt = self._hnLast === null ? 0.016 : Math.min(0.05, Math.max(0, (now - self._hnLast) / 1000));
        self._hnLast = now;
        var live = !!(self._hnOn && self._hnPtr) && !self.reduced() && self.props.pointerParallax !== false;
        var tx = live ? (self._hnTx || 0) : 0, ty = live ? (self._hnTy || 0) : 0;
        var k = 1 - Math.exp(-dt / 0.16);
        self._hnx = (self._hnx || 0) + (tx - (self._hnx || 0)) * k;
        self._hny = (self._hny || 0) + (ty - (self._hny || 0)) * k;
        var box = self._heroNav || (self._hero && self._hero.querySelector ? self._hero.querySelector('.hn') : null);
        var settled = Math.abs(tx - self._hnx) < 0.002 && Math.abs(ty - self._hny) < 0.002;
        if (settled) { self._hnx = tx; self._hny = ty; }
        if (box && box.style) {
          box.style.transform = (self._hnx === 0 && self._hny === 0) ? '' : 'rotateX(' + (-self._hny * 4).toFixed(3) + 'deg) rotateY(' + (self._hnx * 6).toFixed(3) + 'deg)';
          box.style.setProperty('--hx', self._hnx.toFixed(4));
          box.style.setProperty('--hy', self._hny.toFixed(4));
        }
        if (!settled) { self._hnRaf = window.requestAnimationFrame(self._hnTick); }
      };
    }
    this._hnRaf = window.requestAnimationFrame(this._hnTick);
  }
  heroDraw() {
    var cv = this._heroCv;
    if (!cv || !cv.getContext) { return; }
    var imgs = this._hfImg || [], ok = this._hfOk || [];
    var n = imgs.length;
    if (!n) { return; }
    var want = Math.max(0, Math.min(n - 1, Math.round(this._hf || 0)));
    var f = -1;
    for (var d = 0; d < n; d++) {
      if (ok[want - d]) { f = want - d; break; }
      if (ok[want + d]) { f = want + d; break; }
    }
    if (f < 0) { return; }
    var W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H) { return; }
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var pw = Math.round(W * dpr), ph = Math.round(H * dpr);
    var resized = false;
    if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; resized = true; this.heroNavLayout(); }
    if (!resized && f === this._hfDrawn) { return; }
    this._hfDrawn = f;
    var img = imgs[f], iw = img.naturalWidth || 1600, ih = img.naturalHeight || 900;
    var ctx = cv.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    // cover the frame, but on tall screens never crop more than about a quarter of the drawing's width
    var sc = Math.min(Math.max(pw / iw, ph / ih), (pw / iw) * 1.35);
    var dw = iw * sc, dh = ih * sc, dx = (pw - dw) / 2, dy = (ph - dh) / 2;
    if (dh < ph) {
      var ed = this.heroEdge()[f] || ['#F6EFE5', '#F6EFE5'];
      ctx.fillStyle = ed[0]; ctx.fillRect(0, 0, pw, Math.ceil(dy) + 2);
      ctx.fillStyle = ed[1]; ctx.fillRect(0, Math.floor(dy + dh) - 2, pw, ph);
    }
    ctx.drawImage(img, dx, dy, dw, dh);
  }
  skLib() {
    if (this._skLib) { return this._skLib; }
    // Small 3D line renderer: two of our projects as simple massing models, drawn like pencil sketches.
    var lib = (function () {
  // ---------- tiny seeded random ----------
  function rng(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { var l = Math.sqrt(dot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function lerp3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  // face order: front(z0) back(z1) left(x0) right(x1) bottom(y0) top(y1)
  var FACES = [
    { v: [0, 1, 2, 3], n: [0, 0, -1], ax: 'y' },
    { v: [5, 4, 7, 6], n: [0, 0, 1], ax: 'y' },
    { v: [4, 0, 3, 7], n: [-1, 0, 0], ax: 'y' },
    { v: [1, 5, 6, 2], n: [1, 0, 0], ax: 'y' },
    { v: [4, 5, 1, 0], n: [0, -1, 0], ax: 'x' },
    { v: [3, 2, 6, 7], n: [0, 1, 0], ax: 'x' }
  ];
  var EDGES = [[0, 1, 0, 4], [1, 2, 0, 3], [2, 3, 0, 5], [3, 0, 0, 2], [4, 5, 1, 4], [5, 6, 1, 3], [6, 7, 1, 5], [7, 4, 1, 2], [0, 4, 2, 4], [1, 5, 3, 4], [2, 6, 3, 5], [3, 7, 2, 5]];
  function build(model) {
    var r = rng(model.seed || 7);
    var LIGHT = norm(model.light || [-0.45, 0.72, -0.53]);
    var boxes = [], order = 0, dorder = 0;
    model.boxes.forEach(function (b, bi) {
      var x0 = b[0], x1 = b[1], y0 = b[2], y1 = b[3], z0 = b[4], z1 = b[5], o = b[6] || {};
      var V = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
      var faces = FACES.map(function (f, fi) {
        var c = [0, 0, 0]; f.v.forEach(function (k) { c[0] += V[k][0] / 4; c[1] += V[k][1] / 4; c[2] += V[k][2] / 4; });
        var shade = 1 - Math.max(0, dot(f.n, LIGHT));
        var dens = Math.max(0, (shade - 0.4) / 0.6) * (o.tone === undefined ? 1 : o.tone);
        if (f.ax === 'y') { dens = Math.max(dens, 0.14); }
        var hatch = [];
        if (dens > 0.05 && !o.nohatch) {
          var A = V[f.v[0]], B = V[f.v[1]], C = V[f.v[2]], D = V[f.v[3]];
          // strokes run along the face's vertical (or depth for horizontal faces)
          var spanU = Math.sqrt(dot(sub(B, A), sub(B, A)));
          var nLines = Math.round(dens * spanU * (o.hd || 6.5));
          for (var i = 0; i < nLines; i++) {
            var u = r();
            var v0 = r() * 0.22 * r(), v1 = 1 - r() * 0.22 * r();
            var p0 = lerp3(lerp3(A, B, u), lerp3(D, C, u), v0), p1 = lerp3(lerp3(A, B, u + (r() - 0.5) * 0.012), lerp3(D, C, u + (r() - 0.5) * 0.012), v1);
            hatch.push({ a: p0, b: p1, t: r(), k: 0.55 + r() * 0.45 });
          }
          if (dens > 0.6) {
            // a lighter diagonal pass on the darkest faces, like layered pencil
            var nX = Math.round((dens - 0.6) * spanU * 5);
            for (var x = 0; x < nX; x++) {
              var ua = r() * 0.85, ub = ua + 0.14 + r() * 0.02;
              var va = r() * 0.55, vb = va + 0.42 + r() * 0.04;
              hatch.push({ a: lerp3(lerp3(A, B, ua), lerp3(D, C, ua), va), b: lerp3(lerp3(A, B, ub), lerp3(D, C, ub), vb), t: 0.5 + r() * 0.5, k: 0.22 + r() * 0.2 });
            }
          }
        }
        return { v: f.v, n: f.n, c: c, dens: dens, hatch: hatch };
      });
      var edges = EDGES.map(function (e) { return { a: e[0], b: e[1], f: [e[2], e[3]], o: order++, j: [r(), r(), r(), r()], dbl: r() < 0.5 }; });
      boxes.push({ V: V, faces: faces, edges: edges, tier: o.tier || 1, c: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], details: [] });
    });
    var nEdge = order;
    var ground = [];
    (model.details || []).forEach(function (d) {
      var item = { a: d[0], b: d[1], box: d[2], face: d[3], o: dorder++, j: [r(), r(), r(), r()] };
      if (d[2] < 0) { ground.push(item); } else { boxes[d[2]].details.push(item); }
    });
    return { boxes: boxes, ground: ground, nEdge: nEdge, nDet: dorder, target: model.target };
  }
  function camera(target, yaw, pitch, dist) {
    var cy = Math.cos(pitch);
    var cam = [target[0] + dist * Math.sin(yaw) * cy, target[1] + dist * Math.sin(pitch), target[2] - dist * Math.cos(yaw) * cy];
    var fw = norm(sub(target, cam));
    var rt = norm(cross([0, 1, 0], fw));
    var up = cross(fw, rt);
    return { cam: cam, fw: fw, rt: rt, up: up };
  }
  function draw(ctx, S, o) {
    // o: w, h, dpr, yaw, pitch, dist, f, cx, cy, pA (forming), pB (detail), color
    var C = camera(o.target || S.target, o.yaw, o.pitch, o.dist);
    var F = o.f * o.w;
    function P(p) {
      var d = sub(p, C.cam), z = dot(d, C.fw);
      return [o.w * o.cx + F * dot(d, C.rt) / z, o.h * o.cy - F * dot(d, C.up) / z, z];
    }
    var s = o.w / 300;
    ctx.setTransform(o.dpr, 0, 0, o.dpr, 0, 0);
    ctx.clearRect(0, 0, o.w, o.h);
    ctx.lineCap = 'round';
    ctx.strokeStyle = o.color;
    function seg(a, b, t, ov, jit, width, alpha, jj) {
      // partial line a→b (screen space) with overshoot, drawn up to t
      if (t <= 0) { return; }
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L;
      var o0 = ov * (0.4 + jj[0] * 0.8), o1 = ov * (0.4 + jj[1] * 0.8);
      var sx = a[0] - ux * o0 + (jj[2] - 0.5) * jit, sy = a[1] - uy * o0 + (jj[3] - 0.5) * jit;
      var ex = b[0] + ux * o1, ey = b[1] + uy * o1;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + (ex - sx) * t, sy + (ey - sy) * t); ctx.stroke();
    }
    function local(p, i, n, span) { return Math.max(0, Math.min(1, (p - (i / Math.max(1, n)) * (1 - span)) / span)); }
    // ground and site lines first (boxes hide them)
    S.ground.forEach(function (g) {
      var t = local(o.pB, g.o, S.nDet, 0.45);
      if (t > 0) { seg(P(g.a), P(g.b), t, 3 * s, 0.8 * s, 0.7 * s, 0.55, g.j); }
    });
    // painter's order by box depth
    var order = S.boxes.map(function (b, i) { return { i: i, z: dot(sub(b.c, C.cam), C.fw) }; }).sort(function (a, b) { return b.z - a.z; });
    order.forEach(function (it) {
      var B = S.boxes[it.i];
      var PV = B.V.map(P);
      var front = B.faces.map(function (f) { return dot(f.n, sub(C.cam, f.c)) > 0; });
      // white faces hide what is behind
      ctx.globalAlpha = 1; ctx.fillStyle = o.bg;
      B.faces.forEach(function (f, fi) {
        if (!front[fi]) { return; }
        ctx.beginPath(); f.v.forEach(function (k, n) { if (n) { ctx.lineTo(PV[k][0], PV[k][1]); } else { ctx.moveTo(PV[k][0], PV[k][1]); } }); ctx.closePath(); ctx.fill();
      });
      // pencil shading
      if (o.pB > 0) {
        B.faces.forEach(function (f, fi) {
          if (!front[fi] || !f.hatch.length) { return; }
          ctx.save();
          ctx.beginPath(); f.v.forEach(function (k, n) { if (n) { ctx.lineTo(PV[k][0], PV[k][1]); } else { ctx.moveTo(PV[k][0], PV[k][1]); } }); ctx.closePath(); ctx.clip();
          ctx.lineWidth = 0.55 * s;
          f.hatch.forEach(function (h) {
            var t = Math.max(0, Math.min(1, (o.pB - h.t * 0.55) / 0.45));
            if (t <= 0) { return; }
            var a = P(h.a), b = P(h.b);
            ctx.globalAlpha = (0.12 + 0.5 * f.dens) * h.k * (o.ha || 1);
            ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); ctx.stroke();
          });
          ctx.restore();
        });
      }
      // edges: visible when either neighbouring face looks at the camera
      B.edges.forEach(function (e) {
        if (!front[e.f[0]] && !front[e.f[1]]) { return; }
        var t = local(o.pA, e.o, S.nEdge, 0.4);
        if (t <= 0) { return; }
        var w = (B.tier === 1 ? 1.15 : 0.85) * s;
        seg(PV[e.a], PV[e.b], t, (B.tier === 1 ? 4 : 2.5) * s, 0.8 * s, w, B.tier === 1 ? 0.95 : 0.8, e.j);
        if (e.dbl && B.tier === 1 && o.pB > 0) {
          var a = PV[e.a], b = PV[e.b], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
          var nx = -dy / L * 1.3 * s, ny = dx / L * 1.3 * s;
          var a2 = [a[0] + dx * 0.08 + nx, a[1] + dy * 0.08 + ny], b2 = [a[0] + dx * (0.85 + e.j[0] * 0.15) + nx * 1.4, a[1] + dy * (0.85 + e.j[0] * 0.15) + ny * 1.4];
          seg(a2, b2, Math.min(1, o.pB * 1.6) * t, 0, 0.6 * s, 0.6 * s, 0.32, e.j);
        }
      });
      // details that sit on a face (windows, joints, fins)
      B.details.forEach(function (d) {
        if (d.face >= 0 && !front[d.face]) { return; }
        var t = local(o.pB, d.o, S.nDet, 0.45);
        if (t > 0) { seg(P(d.a), P(d.b), t, 2.5 * s, 0.6 * s, 0.7 * s, 0.75, d.j); }
      });
    });
    ctx.globalAlpha = 1;
  }
  return { build: build, draw: draw };
})();
    lib.models = [
 { seed: 11, light: [0.5, 0.7, -0.5], target: [[10.5, 2.8, 4.2], [9.6, 2.7, 4.8]],
   cam: { yaw: [-0.62, -0.86], pitch: [0.05, 0.11], dist: [36, 34] }, f: [1.48, 1.5], cx: 0.5, cy: 0.56, aspect: 0.62,
   boxes: [
    [0, 9, 3.4, 6.6, 0, 6.5, { tier: 1 }],
    [1.2, 8.0, 0, 3.4, 1.0, 6.5, { tier: 1 }],
    [8.0, 16, 3.1, 3.4, 1.0, 6.5, { tier: 2, nohatch: true }],
    [13, 21, 3.4, 6.0, 2.0, 8.5, { tier: 1 }],
    [13.4, 20.6, 0, 3.1, 2.4, 8.5, { tier: 2 }],
    [-2, 23, -0.35, 0, -1.6, 9.6, { tier: 2, nohatch: true }]
   ],
   details: [
    [[1, 3.9, 0], [7.6, 3.9, 0], 0, 0], [[1, 6, 0], [7.6, 6, 0], 0, 0], [[1, 3.9, 0], [1, 6, 0], 0, 0], [[7.6, 3.9, 0], [7.6, 6, 0], 0, 0],
    [[3.2, 3.9, 0], [3.2, 6, 0], 0, 0], [[5.4, 3.9, 0], [5.4, 6, 0], 0, 0], [[1, 4.45, 0], [7.6, 4.45, 0], 0, 0],
    [[1.8, 0.2, 1.0], [4.8, 0.2, 1.0], 1, 0], [[1.8, 2.9, 1.0], [4.8, 2.9, 1.0], 1, 0], [[1.8, 0.2, 1.0], [1.8, 2.9, 1.0], 1, 0], [[4.8, 0.2, 1.0], [4.8, 2.9, 1.0], 1, 0], [[3.3, 0.2, 1.0], [3.3, 2.9, 1.0], 1, 0],
    [[5.9, 0, 1.0], [5.9, 2.4, 1.0], 1, 0], [[7.2, 0, 1.0], [7.2, 2.4, 1.0], 1, 0], [[5.9, 2.4, 1.0], [7.2, 2.4, 1.0], 1, 0],
    [[8.0, 4.4, 1.0], [16, 4.4, 1.0], 2, -1],
    [[14, 3.9, 2], [20, 3.9, 2], 3, 0], [[14, 5.4, 2], [20, 5.4, 2], 3, 0], [[16, 3.9, 2], [16, 5.4, 2], 3, 0], [[18, 3.9, 2], [18, 5.4, 2], 3, 0],
    [[14, 0.2, 2.4], [20, 0.2, 2.4], 4, 0], [[14, 2.7, 2.4], [20, 2.7, 2.4], 4, 0], [[15.5, 0.2, 2.4], [15.5, 2.7, 2.4], 4, 0], [[17, 0.2, 2.4], [17, 2.7, 2.4], 4, 0], [[18.5, 0.2, 2.4], [18.5, 2.7, 2.4], 4, 0],
    [[-5, -0.35, -4.5], [25, -0.35, -4.5], -1, -1], [[2, -0.35, -1.6], [0.5, -0.35, -7], -1, -1], [[9, -0.35, -1.6], [8.6, -0.35, -7], -1, -1], [[16, -0.35, -1.6], [16.7, -0.35, -7], -1, -1]
   ] },
 { seed: 23, target: [[10.5, 3.2, 3.2], [10.8, 3.2, 3.6]],
   cam: { yaw: [0.10, 0.58], pitch: [0.035, 0.075], dist: [37, 33] }, f: [1.4, 1.42], cx: 0.5, cy: 0.55, aspect: 0.6,
   boxes: [
    [0, 8, 3.6, 7.4, 0, 5.5, { tier: 1 }],
    [0.4, 4.6, 0, 3.6, 0.6, 5.5, { tier: 1 }],
    [8.4, 14.6, 0, 5.8, 1.4, 6.0, { tier: 1, tone: 0.6 }],
    [15, 21, 2.9, 5.9, 0, 5.0, { tier: 1 }],
    [15.6, 20.4, 0, 2.9, 0.6, 5.0, { tier: 2 }],
    [8.0, 19.4, 6.3, 6.6, 0.4, 5.8, { tier: 2, hd: 3 }],
    [4.6, 9.4, 3.3, 3.6, -0.8, 5.0, { tier: 2, nohatch: true }],
    [-2, 23, -0.35, 0, -1.6, 8, { tier: 2, nohatch: true }]
   ],
   details: [
    [[2.7, 3.6, 0], [2.7, 7.4, 0], 0, 0], [[5.3, 3.6, 0], [5.3, 7.4, 0], 0, 0], [[0, 5.5, 0], [8, 5.5, 0], 0, 0],
    [[0.6, 3.9, 0], [2.2, 3.9, 0], 0, 0], [[0.6, 6.9, 0], [2.2, 6.9, 0], 0, 0], [[0.6, 3.9, 0], [0.6, 6.9, 0], 0, 0], [[2.2, 3.9, 0], [2.2, 6.9, 0], 0, 0],
    [[10, 0, 1.4], [10, 5.8, 1.4], 2, 0], [[11.6, 0, 1.4], [11.6, 5.8, 1.4], 2, 0], [[13, 0, 1.4], [13, 5.8, 1.4], 2, 0], [[8.4, 2.9, 1.4], [14.6, 2.9, 1.4], 2, 0],
    [[15.6, 3.2, 0], [20.4, 3.2, 0], 3, 0], [[15.6, 5.6, 0], [20.4, 5.6, 0], 3, 0], [[15.6, 3.2, 0], [15.6, 5.6, 0], 3, 0], [[20.4, 3.2, 0], [20.4, 5.6, 0], 3, 0], [[18, 3.2, 0], [18, 5.6, 0], 3, 0],
    [[16, 0.2, 0.6], [20, 0.2, 0.6], 4, 0], [[16, 2.6, 0.6], [20, 2.6, 0.6], 4, 0], [[18, 0.2, 0.6], [18, 2.6, 0.6], 4, 0],
    [[9.2, 6.3, 0.4], [9.2, 6.3, 5.8], 5, 4], [[10.6, 6.3, 0.4], [10.6, 6.3, 5.8], 5, 4], [[12, 6.3, 0.4], [12, 6.3, 5.8], 5, 4], [[13.4, 6.3, 0.4], [13.4, 6.3, 5.8], 5, 4], [[14.8, 6.3, 0.4], [14.8, 6.3, 5.8], 5, 4], [[16.2, 6.3, 0.4], [16.2, 6.3, 5.8], 5, 4], [[17.6, 6.3, 0.4], [17.6, 6.3, 5.8], 5, 4],
    [[-5, -0.35, -4.5], [25, -0.35, -4.5], -1, -1], [[3, -0.35, -1.6], [2.2, -0.35, -7], -1, -1], [[11, -0.35, -1.6], [11, -0.35, -7], -1, -1], [[19, -0.35, -1.6], [19.8, -0.35, -7], -1, -1]
   ] }
];
    this._skLib = lib;
    return lib;
  }
  abChars() {
    // letters of the overview line, timed as in the reference: each word starts at its own random point in its
    // first half second, and inside a word the last letter turns first (0.72s fade, 0.04s apart, expo ease out)
    if (this._abC) { return this._abC; }
    var p = this._ovPara;
    if (!p || !p.querySelectorAll) { return null; }
    var seed = 11, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    var list = [], end = 0;
    Array.prototype.slice.call(p.querySelectorAll('.ab-w')).forEach(function (w) {
      var cs = Array.prototype.slice.call(w.querySelectorAll('.ab-c')), ws = rnd() * 0.5, n = cs.length;
      cs.forEach(function (c, ci) { list.push({ el: c, a: ws + 0.04 * (n - 1 - ci) }); });
      end = Math.max(end, ws + 0.72 + 0.04 * (n - 1));
    });
    this._abC = { list: list, total: end || 1 };
    return this._abC;
  }
  abGeo(W, H) {
    // the overview's two resting places: centred while it is read, then beside the map at the left margin
    var g = this._ab2G, p = this._ovPara, el = this._tunTitle;
    if (g && g.W === W && g.H === H) { return g; }
    var mob = W < 768, mg = Math.max(20, Math.min(48, W * 0.033));
    // centred, the statement matches the portfolio project names: 4vw between 32 and 60px (phones: 7.6vw between 26 and 32px)
    var vw = window.innerWidth || W;
    var F0 = mob ? Math.max(26, Math.min(32, vw * 0.076)) : Math.max(32, Math.min(60, vw * 0.04));
    var mapW = this._abMap ? this._abMap.offsetWidth : W * 0.5;
    var F1 = mob ? F0 : Math.max(20, Math.min(32, (W - 2 * mg - mapW - Math.max(32, W * 0.04)) / 17.6));
    p.style.width = mob ? (W - 2 * mg) + 'px' : '17.6em';
    p.style.fontSize = F0 + 'px';
    var w0 = el.offsetWidth, hA = el.offsetHeight, pw0 = p.clientWidth;
    // centred to begin with: each line is shifted by half its spare width, and the shift eases to nothing on the move
    var words = Array.prototype.slice.call(p.querySelectorAll('.ab-w')), lines = {};
    words.forEach(function (w) {
      var key = Math.round(w.offsetTop);
      var L = lines[key] || (lines[key] = { l: Infinity, r: -Infinity, ws: [] });
      L.l = Math.min(L.l, w.offsetLeft); L.r = Math.max(L.r, w.offsetLeft + w.offsetWidth); L.ws.push(w);
    });
    var wOff = [];
    Object.keys(lines).forEach(function (k) { var L = lines[k], off = (pw0 - (L.r - L.l)) / 2 - (L.l - p.offsetLeft); L.ws.forEach(function (w) { wOff.push({ el: w, off: off }); }); });
    var tagW = this._abTag ? this._abTag.offsetWidth : 0, ctaW = this._abCta ? this._abCta.offsetWidth : 0;
    p.style.fontSize = F1 + 'px';
    var hB = el.offsetHeight;
    // measuring leaves the copy at its small size: forget the last applied size so the next frame sets the right one
    p._fs = null;
    g = this._ab2G = {
      W: W, H: H, F0: F0, F1: F1, mob: mob, pw0: pw0, wOff: wOff, tagW: tagW, ctaW: ctaW,
      xA: (W - w0) / 2, yA: H * 0.5 - hA / 2,
      xB: mg, yB: mob ? Math.max(96, H * 0.14) : H * 0.54 - hB / 2
    };
    return g;
  }
  ovApply(u, zr) {
    // the v25 overview: the copy settles in scale as the section pins and dissolves as the project opens
    var st = this._abStatic;
    if (this._tunTitle) {
      var q = st ? 0.92 : Math.max(0, Math.min(1, u / 2));
      var sc = this.lerpStops(q, [0, 0.4, 1], [0.94, 1, 1]);
      var to = 1 - this.lerpStops(zr, [0, 0.22], [0, 1]);
      this._tunTitle.style.transform = 'scale(' + sc.toFixed(4) + ')';
      this._tunTitle.style.opacity = to.toFixed(3);
      this._tunTitle.style.visibility = to <= 0.001 ? 'hidden' : 'visible';
    }
  }
  abApply(u, zr) {
    var cl = function (v) { return v < 0 ? 0 : (v > 1 ? 1 : v); };
    var expo = function (v) { return v >= 1 ? 1 : 1 - Math.pow(2, -10 * v); };
    var st = this._abStatic, el = this._tunTitle, p = this._ovPara, pin = this._tunPin;
    if (!el || !p || !pin) { return; }
    var g = this.abGeo(pin.clientWidth, pin.clientHeight);
    // 1. the line comes in letter by letter as the section arrives
    var C = this.abChars();
    if (C) {
      var t = st ? C.total : cl((u + 0.5) / 0.6) * C.total;
      for (var i = 0; i < C.list.length; i++) {
        var it = C.list[i], k = Math.round(expo(cl((t - it.a) / 0.72)) * 1000);
        if (it.k !== k) { it.k = k; it.el.style.opacity = (k / 1000).toFixed(3); }
      }
    }
    // 2. after a short hold it glides to the left margin and settles to a smaller size as the map comes in
    var mv = st ? 1 : cl((u - 0.4) / 0.6);
    var e = mv < 0.5 ? 4 * mv * mv * mv : 1 - Math.pow(-2 * mv + 2, 3) / 2;
    var F = g.F0 + (g.F1 - g.F0) * e;
    var fs = F.toFixed(2) + 'px';
    if (p._fs !== fs) { p._fs = fs; p.style.fontSize = fs; }
    var x = g.xA + (g.xB - g.xA) * e, y = g.yA + (g.yB - g.yA) * e;
    var kc = 1 - e, sF = F / g.F0, pw = g.mob ? g.pw0 : g.pw0 * sF;
    for (var wi = 0; wi < g.wOff.length; wi++) {
      var wo = g.wOff[wi], tx = (wo.off * sF * kc).toFixed(1);
      if (wo.k !== tx) { wo.k = tx; wo.el.style.transform = tx === '0.0' ? 'none' : 'translateX(' + tx + 'px)'; }
    }
    var tagX = ((pw - g.tagW) / 2 * kc).toFixed(1), ctaX = ((pw - g.ctaW) / 2 * kc).toFixed(1);
    el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    var vis = 1 - this.lerpStops(zr, [0, 0.25], [0, 1]);
    el.style.opacity = vis.toFixed(3);
    el.style.visibility = vis <= 0.001 ? 'hidden' : 'visible';
    if (this._abTag) { this._abTag.style.opacity = (st ? 1 : this.lerpStops(u, [-0.45, -0.2], [0, 1])).toFixed(3); this._abTag.style.transform = 'translateX(' + tagX + 'px)'; }
    if (this._abCta) {
      var ca = st ? 1 : this.lerpStops(u, [-0.15, 0.1], [0, 1]);
      this._abCta.style.opacity = ca.toFixed(3);
      this._abCta.style.transform = 'translate3d(' + ctaX + 'px,' + ((1 - ca) * 12).toFixed(1) + 'px,0)';
      this._abCta.style.visibility = ca <= 0.01 ? 'hidden' : 'visible';
      this._abCta.style.pointerEvents = ca > 0.5 && vis > 0.5 ? 'auto' : 'none';
    }
    // 3. the map draws in on the right while the line is on its way
    this.abMap(st ? 0 : cl((u - 0.6) / 0.9), zr);
  }
  abMapEls() {
    if (this._abm) { return this._abm; }
    var r = this._abMap;
    if (!r || !r.querySelector) { return null; }
    var all = function (sel) { return Array.prototype.slice.call(r.querySelectorAll(sel)); };
    var tc = [], tTot = 0, ttl = this._abTtl;
    if (ttl && ttl.querySelectorAll) {
      var seed = 5, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
      Array.prototype.slice.call(ttl.querySelectorAll('.abm-tw')).forEach(function (w) {
        var cs = Array.prototype.slice.call(w.querySelectorAll('.abm-tc')), ws = rnd() * 0.5, n = cs.length;
        cs.forEach(function (c, ci) { tc.push({ el: c, a: ws + 0.04 * (n - 1 - ci) }); });
        tTot = Math.max(tTot, ws + 0.72 + 0.04 * (n - 1));
      });
    }
    this._abm = { ttl: ttl, tc: tc, tTot: tTot || 1, grid: r.querySelector('.abm-grid'), out: r.querySelector('.abm-out'), isl: r.querySelector('.abm-isl'), em: all('.abm-e'), lead: all('.abm-l'), pins: all('.abm-p'), labs: all('.abm-t') };
    return this._abm;
  }
  abMap(m, zr) {
    // the map: grid, then the coastline drawn, then each emirate lit as its pin lands, west to east
    var r = this._abMap, E = this.abMapEls();
    if (!r || !E) { return; }
    var cl = function (v) { return v < 0 ? 0 : (v > 1 ? 1 : v); };
    var eo = function (t) { return 1 - Math.pow(1 - t, 3); };
    var back = function (t) { var c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
    // the drawn lines keep a 1px stroke at any map size (their dash maths stays in map units)
    var cw = r.clientWidth || 930;
    if (this._abmW !== cw) {
      this._abmW = cw;
      var sw = (930 / cw).toFixed(3);
      if (E.out) { E.out.style.strokeWidth = sw; }
      for (var q = 0; q < E.lead.length; q++) { E.lead[q].style.strokeWidth = sw; }
      // the five stacked labels (Dubai up to Ras Al Khaimah) sit 34 map units apart; when the map is drawn small that is
      // less than a pill's height, so the stack opens up around Ajman and the leader lines follow their labels
      var lk = cw / 930, lh = E.labs[1] && E.labs[1].offsetHeight ? E.labs[1].offsetHeight : 25;
      var gap = Math.max(34, (lh + 6) / lk);
      // Dubai's pill sits just right of Abu Dhabi's: if they would share a row, the stack is lifted clear of it
      var yD = 146 + 2 * gap, dW = E.labs[1] && E.labs[1].offsetWidth ? E.labs[1].offsetWidth : 72;
      if (606 - dW / lk - 466 < 12 / lk) { yD = Math.min(yD, 298 - gap); }
      for (var li = 1; li <= 5; li++) {
        var ly = yD - (li - 1) * gap;
        if (E.labs[li]) { E.labs[li].style.top = ((ly - 36) / 664 * 100).toFixed(3) + '%'; }
        var lp = E.lead[li];
        if (lp && lp.getAttribute) {
          var d0 = lp._d0 || (lp._d0 = lp.getAttribute('d'));
          lp.setAttribute('d', d0.replace(/L\s*[\d.]+\s+[\d.]+\s*$/, 'L606 ' + ly.toFixed(1)));
        }
      }
    }
    var vis = cl(m / 0.12) * (1 - this.lerpStops(zr, [0, 0.25], [0, 1]));
    var key = Math.round(m * 2000) + '|' + Math.round(vis * 1000);
    if (this._abmK === key) { return; }
    this._abmK = key;
    r.style.visibility = vis <= 0.001 ? 'hidden' : 'visible';
    r.style.opacity = vis.toFixed(3);
    r.style.transform = (window.innerWidth < 768 ? 'translate(-50%,-46%) ' : 'translateY(-46%) ') + 'scale(' + (1.035 - 0.035 * eo(cl(m / 0.55))).toFixed(4) + ')';
    if (E.ttl) {
      // the title surfaces letter by letter with the map, in the same manner as the About sentences
      E.ttl.style.visibility = vis <= 0.001 ? 'hidden' : 'visible';
      E.ttl.style.opacity = vis.toFixed(3);
      var expo = function (v) { return v >= 1 ? 1 : 1 - Math.pow(2, -10 * v); };
      var tt = cl(m / 0.42) * E.tTot;
      for (var c = 0; c < E.tc.length; c++) {
        var it = E.tc[c], o = Math.round(expo(cl((tt - it.a) / 0.72)) * 1000);
        if (it.k !== o) { it.k = o; it.el.style.opacity = (o / 1000).toFixed(3); }
      }
    }
    if (vis <= 0.001) { if (r.classList) { r.classList.remove('abm-on'); r.classList.remove('abm-live'); } if (E.ttl) { E.ttl.style.visibility = 'hidden'; } return; }
    if (E.grid) { E.grid.style.opacity = cl(m / 0.25).toFixed(3); }
    if (E.out) { E.out.style.strokeDashoffset = (1 - eo(cl((m - 0.04) / 0.46))).toFixed(4); }
    if (E.isl) { E.isl.style.opacity = cl((m - 0.28) / 0.2).toFixed(3); }
    for (var i = 0; i < E.pins.length; i++) {
      var p0 = 0.38 + 0.065 * i;
      if (E.em[i]) { E.em[i].style.opacity = eo(cl((m - p0 + 0.06) / 0.2)).toFixed(3); }
      var ps = cl((m - p0) / 0.1);
      E.pins[i].style.transform = 'scale(' + (ps <= 0 ? 0 : back(ps)).toFixed(3) + ')';
      if (E.lead[i]) { E.lead[i].style.strokeDashoffset = (1 - eo(cl((m - p0 - 0.04) / 0.12))).toFixed(4); }
      if (E.labs[i]) {
        var la = eo(cl((m - p0 - 0.1) / 0.12));
        var dx = (1 - la) * 8 * (E.labs[i].classList && E.labs[i].classList.contains('abm-tr') ? 1 : -1);
        E.labs[i].style.opacity = la.toFixed(3);
        E.labs[i].style.translate = dx.toFixed(1) + 'px 0';
      }
    }
    if (r.classList) {
      r.classList.toggle('abm-on', m >= 1);
      r.classList.toggle('abm-live', m >= 0.95 && zr < 0.2);
    }
  }
  ovBand(W, H) {
    var b = this._ovBand;
    if (b && b.W === W && b.H === H) { return b; }
    var t = this._tunTitle, pEl = this._ovPara;
    var top = H * 0.32, bottom = H * 0.64;
    if (t && pEl && pEl.offsetHeight) { top = t.offsetTop + pEl.offsetTop; bottom = top + pEl.offsetHeight; }
    this._ovBand = { W: W, H: H, top: top, bottom: bottom };
    return this._ovBand;
  }
  lensMark() {
    // the outline of the studio's mark (two solid parts) in its own 51 x 57.34 units, and the widest point inside it
    if (!this._lensMk0) {
      this._lensMk0 = { w: 51, h: 57.34, c: [24.5, 28.67], pole: [10.33, 30.82], r: 10.33, parts: [[[16.45,9.82],[16.43,9.99],[6.84,0.41],[5.04,2.09],[0.05,6.98],[0.0,30.02],[0.02,36.23],[0.1,42.69],[12.5,55.36],[14.52,57.35],[16.26,55.69],[20.71,51.27],[20.65,16.16],[20.72,16.13],[20.72,16.03],[24.62,20.2],[32.36,12.5],[32.36,8.3],[26.37,1.84],[25.13,0.52],[24.57,-0.01],[24.27,0.2],[23.76,0.66],[16.34,7.79]],[[45.5,39.5],[37.41,31.73],[48.98,20.54],[48.98,7.28],[48.65,7.06],[47.13,5.9],[46.97,5.81],[46.18,6.52],[45.09,7.57],[28.18,24.41],[28.29,31.75],[21.76,38.38],[21.76,44.29],[33.71,57.09],[35.12,55.8],[38.27,52.78],[45.5,45.7]]] };
    }
    return this._lensMk0;
  }
  tunApply() {
    var pin = this._tunPin;
    if (!pin) { return; }
    var W = pin.clientWidth, H = pin.clientHeight;
    var mob = W < 768;
    var u = this._tp;
    // the statement holds for about two screens of scrolling so its words finish writing in before the logo reveal
    var q = this._abStatic ? 0.92 : Math.max(0, Math.min(1, u / 2));
    var zr = Math.max(0, Math.min(1, (u - 2.2) / 1.4));
    var lz = Math.max(0, Math.min(1, (zr - 0.12) / 0.88));
    var zm = lz < 0.5 ? 4 * lz * lz * lz : 1 - Math.pow(-2 * lz + 2, 3) / 2;
    var ovMode = (this.state && this.state.ovMode) || 'off';
    var ovNext = zr >= 0.4 ? 'off' : (this._tunVis !== false ? 'on' : (ovMode === 'on' ? 'hide' : ovMode));
    if (ovNext !== ovMode) { this.setState({ ovMode: ovNext }); }
    var pan = mob ? 14 : 30;
    pin.style.perspective = (mob ? 900 : 1200) + 'px';
    var sks = this._skt || [];
    if (W >= 1100 && sks.length) {
      // Sketches sit outside the paragraph's band: one above it on the right, one below it on the left.
      var band = this.ovBand(W, H);
      var lib = this.skLib();
      var sm = Math.max(32, W * 0.04);
      var base = Math.max(200, Math.min(340, W * 0.2));
      var aL = lib.models[0].aspect, aR = lib.models[1].aspect;
      var topRoom = band.top - 20 - 84, botRoom = H - 24 - (band.bottom + 20);
      var swR = Math.max(150, Math.min(base, topRoom / aR));
      var swL = Math.max(150, Math.min(base, botRoom / aL));
      var hR = swR * aR, hL = swL * aL;
      var yR = (band.top - 20) - Math.max(0, topRoom - hR) * 0.15 - hR / 2 - H / 2;
      var yL = (band.bottom + 20) + Math.max(0, botRoom - hL) * 0.15 + hL / 2 - H / 2;
      var skCfg = [
        { x: -(W / 2 - sm - swL / 2), y: yL, w: swL, st: 0.05 },
        { x: W / 2 - sm - swR / 2, y: yR, w: swR, st: 0.1 }
      ];
      var skFade = this._abStatic ? 1 : (1 - this.lerpStops(zr, [0, 0.22], [0, 1]));
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      for (var k = 0; k < skCfg.length; k++) {
        var sel = sks[k];
        if (!sel) { continue; }
        var cf = skCfg[k], M = lib.models[k];
        var pA = Math.max(0, Math.min(1, (q - cf.st) / 0.45));
        var pB = Math.max(0, Math.min(1, (q - cf.st - 0.35) / 0.45));
        var pcl = Math.max(0, Math.min(1, (q - cf.st - 0.15) / 0.7));
        var pc = pcl < 0.5 ? 4 * pcl * pcl * pcl : 1 - Math.pow(-2 * pcl + 2, 3) / 2;
        var sop = this.lerpStops(pA, [0, 0.15], [0, 1]) * skFade;
        var wpx = cf.w.toFixed(1) + 'px';
        if (sel._w !== wpx) { sel._w = wpx; sel.style.width = wpx; }
        sel.style.opacity = sop.toFixed(3);
        sel.style.visibility = sop <= 0.001 ? 'hidden' : 'visible';
        sel.style.transform = 'translate3d(calc(-50% + ' + cf.x.toFixed(1) + 'px), calc(-50% + ' + (cf.y + 14 * (1 - pA)).toFixed(1) + 'px), 0)';
        if (sop <= 0.001) { continue; }
        var cv = sel._cv || (sel._cv = sel.querySelector ? sel.querySelector('canvas') : null);
        if (!cv || !cv.getContext) { continue; }
        var cw = Math.round(cf.w), ch = Math.round(cf.w * M.aspect);
        if (cv._cw !== cw || cv._ch !== ch || cv._dpr !== dpr) {
          cv._cw = cw; cv._ch = ch; cv._dpr = dpr; cv._key = '';
          cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); cv.style.height = ch + 'px';
        }
        var yaw = M.cam.yaw[0] + (M.cam.yaw[1] - M.cam.yaw[0]) * pc + this._px * 0.05;
        var pitch = M.cam.pitch[0] + (M.cam.pitch[1] - M.cam.pitch[0]) * pc - this._py * 0.015;
        var key = [pA.toFixed(3), pB.toFixed(3), yaw.toFixed(4), pitch.toFixed(4), this._dark ? 'd' : 'l'].join('|');
        if (cv._key === key) { continue; }
        cv._key = key;
        if (!this._skBuilt) { this._skBuilt = []; }
        if (!this._skBuilt[k]) { this._skBuilt[k] = lib.build({ seed: M.seed, light: M.light, boxes: M.boxes, details: M.details, target: M.target[0] }); }
        var tg = [0, 1, 2].map(function (n) { return M.target[0][n] + (M.target[1][n] - M.target[0][n]) * pc; });
        lib.draw(cv.getContext('2d'), this._skBuilt[k], {
          w: cw, h: ch, dpr: dpr, yaw: yaw, pitch: pitch,
          dist: M.cam.dist[0] + (M.cam.dist[1] - M.cam.dist[0]) * pc,
          f: M.f[0] + (M.f[1] - M.f[0]) * pc, cx: M.cx, cy: M.cy, target: tg,
          pA: pA, pB: pB, color: this._dark ? '#D6D6D6' : '#565656', bg: this._dark ? '#262626' : '#FFFFFF'
        });
      }
    }
    this.ovApply(u, zr);
    if (this._tunPrompt) {
      this._tunPrompt.style.opacity = this.lerpStops(q, [0, 0.12], [1, 0]).toFixed(3);
    }
    if (this._lens) {
      // Once the copy has dissolved, the studio's mark forms at the centre, the project fills its faces,
      // and the view travels into the mark until the image fills the screen.
      var lc = function (v) { return v < 0 ? 0 : (v > 1 ? 1 : v); };
      var MK = this.lensMark();
      var cx = W / 2 - this._px * pan * 0.4;
      var cy = H / 2 - this._py * pan * 0.4;
      var mIn = lc((lz - 0.13) / 0.14);
      var fIn = lc((lz - 0.24) / 0.16);
      var zl = lc((lz - 0.36) / 0.64);
      var ze = zl < 0.5 ? 4 * zl * zl * zl : 1 - Math.pow(-2 * zl + 2, 3) / 2;
      var mE = 1 - Math.pow(1 - mIn, 3);
      var k0 = Math.max(110, Math.min(170, H * 0.17)) / MK.h * (0.94 + 0.06 * mE);
      var k1 = (Math.sqrt(Math.pow(Math.max(cx, W - cx), 2) + Math.pow(Math.max(cy, H - cy), 2)) + 2) / MK.r;
      var k = k0 * Math.pow(Math.max(k1, k0) / k0, ze);
      var am = lc(ze / 0.35); am = am * am * (3 - 2 * am);
      var ax = MK.c[0] + (MK.pole[0] - MK.c[0]) * am, ay = MK.c[1] + (MK.pole[1] - MK.c[1]) * am;
      var ox = cx - ax * k, oy = cy - ay * k;
      var on = lz > 0;
      this._lens.style.visibility = on ? 'visible' : 'hidden';
      this._lens.style.opacity = on ? '1' : '0';
      if (zr >= 1) {
        this._lens.style.clipPath = 'none';
      } else if (on) {
        var d = '';
        for (var pi = 0; pi < MK.parts.length; pi++) {
          var pts = MK.parts[pi];
          for (var qi = 0; qi < pts.length; qi++) {
            d += (qi ? 'L' : 'M') + (ox + pts[qi][0] * k).toFixed(1) + ' ' + (oy + pts[qi][1] * k).toFixed(1);
          }
          d += 'Z';
        }
        this._lens.style.clipPath = 'path("' + d + '")';
      }
      if (this._lensPic) { this._lensPic.style.opacity = fIn.toFixed(3); }
      var li = this._lensImg || (this._lensPic && this._lensPic.querySelector ? (this._lensImg = this._lensPic.querySelector('img')) : null);
      if (li) {
        // the project arrives zoomed in, in monochrome and a little dim, then settles to its full frame and colour as the mark opens
        var cz = lc((zl - 0.4) / 0.55); cz = 1 - Math.pow(1 - cz, 3);
        var lt = 'translate3d(0, 0, 0) scale(' + (1.35 - 0.35 * ze).toFixed(4) + ')';
        var lf = cz >= 1 && ze >= 1 ? 'none' : 'grayscale(' + (1 - cz).toFixed(3) + ') brightness(' + (0.8 + 0.2 * ze).toFixed(3) + ')';
        if (li._lt !== lt) { li._lt = lt; li.style.transform = lt; }
        if (li._lf !== lf) { li._lf = lf; li.style.filter = lf; }
      }
      // The zoom layer and the portfolio below it shade the same photo differently. Cross-fade the zoom's
      // shading into the portfolio's while the mark opens, so it is identical by the time the portfolio
      // takes over (zl reaches 1 at u = 3.6; the portfolio appears at u = 3.75) and the hand-off does not jump.
      var gb = lc((zl - 0.55) / 0.45); gb = gb * gb * (3 - 2 * gb);
      var gbs = gb.toFixed(3);
      if (this._lensGrad && this._lensGrad._o !== gbs) { this._lensGrad._o = gbs; this._lensGrad.style.opacity = (1 - gb).toFixed(3); }
      if (this._lensPgGrad && this._lensPgGrad._o !== gbs) { this._lensPgGrad._o = gbs; this._lensPgGrad.style.opacity = gbs; }
      var mk = this._lensMk;
      if (mk) {
        var lo = mIn * (1 - lc((zl - 0.1) / 0.3));
        mk.style.opacity = lo.toFixed(3);
        mk.style.visibility = lo <= 0.001 ? 'hidden' : 'visible';
        if (lo > 0.001) {
          mk.style.width = (MK.w * k).toFixed(1) + 'px';
          mk.style.height = (MK.h * k).toFixed(1) + 'px';
          mk.style.transform = 'translate(' + ox.toFixed(1) + 'px,' + oy.toFixed(1) + 'px)';
        }
      }
      this._lensGeo = { on: on && fIn > 0, full: zr >= 1, r: MK.r * k, cx: ox + MK.pole[0] * k, cy: oy + MK.pole[1] * k };
      this.navTheme();
      // the portfolio was held back while the zoom finished: hand over now
      if (this._pgWait && zr >= 0.999) { this._pgWait = false; this.pgTarget(false); }
    }
  }
  componentDidUpdate(prevProps, prevState) {
    // the runtime does not always hand over the previous state, so the menu's last known state is kept here
    var was = !!this._mOpen;
    var now = !!(this.state && this.state.menuOpen);
    this._mOpen = now;
    if (now !== was) { this.menuShift(now); }
    if (now && !was && this._closeBtn && this._closeBtn.focus) { this._closeBtn.focus(); }
    if (!now && was && this._burgerBtn && this._burgerBtn.focus) { this._burgerBtn.focus(); }
  }
  pgCfg() {
    return { n: 4 };
  }
  pgTarget(snap) {
    var el = this._pg;
    if (!el) { return; }
    var rect = el.getBoundingClientRect();
    var overlap = !!(this._tun && this._tun.offsetHeight > window.innerHeight * 1.5);
    var hidden = false;
    if (overlap) {
      // Shown only once the portfolio has reached the top, so its image lands exactly where the overview's left off,
      // and only once the overview's zoom has visually finished (it eases behind fast scrolling): the overview stays
      // pinned underneath for a further 50vh, so the portfolio can wait for it without anything moving on screen.
      var lensDone = (this._tp - 2.2) / 1.4 >= 0.999;
      var tr = this._tun.getBoundingClientRect();
      var held = tr.bottom > window.innerHeight + 0.5;
      hidden = rect.top > 0.5 || (!lensDone && held);
      this._pgWait = hidden && rect.top <= 0.5;
    }
    var wasHidden = this._pgHidden;
    this._pgHidden = hidden;
    if (el.classList) { el.classList.toggle('pg-hide', !!hidden); }
    var inView = !hidden && rect.top < window.innerHeight * 0.8 && rect.bottom > 0;
    this.pgAuto(!hidden && rect.top < window.innerHeight * 0.5 && rect.bottom > window.innerHeight * 0.5);
    // back up in the Overview: return to the first project at its full frame, so the reveal hands off to the same image next time
    if (hidden && wasHidden !== true) { this.pgReset(); }
    // arrived: the resting project starts its slow drift
    if (!hidden && wasHidden !== false) { this.pgKB(this._pgCur || 0); }
    if (inView !== !!this._pgIn) {
      this._pgIn = inView;
      if (el.classList) { el.classList.toggle('pg-in', inView); }
      if (this._nmT) { clearTimeout(this._nmT); this._nmT = null; }
      if (inView) {
        // the controls rise in (top row, then name and CTA, then the tabs) and the name writes itself in as they do
        var me = this;
        this.setState({ nmCur: -1, nmOut: -1 });
        this._nmT = setTimeout(function () { me._nmT = null; me.setState({ nmCur: (me.state && me.state.pgTitle) || 0, nmOut: -1 }); }, 120);
      }
    }
    if (snap) { this.pgLayers(this._pgCur || 0); }
  }
  pgTitleTo(k) {
    var st = this.state || {};
    var cur = st.nmCur === undefined ? (st.pgTitle || 0) : st.nmCur;
    if ((st.pgTitle || 0) === k && cur === k) { return; }
    if (this._nmT) { clearTimeout(this._nmT); this._nmT = null; }
    // the outgoing name slides off to the right and blurs; 0.48s later the next one writes itself in from the left
    var self = this, out = cur >= 0 && cur !== k ? cur : -1;
    this.setState({ pgTitle: k, nmOut: out, nmCur: -1 });
    this._nmT = setTimeout(function () { self._nmT = null; self.setState({ nmOut: -1, nmCur: (self.state && self.state.pgTitle) || 0 }); }, out >= 0 ? 480 : 30);
  }
  pgGo(target) {
    this.pgShow(target);
  }
  pgShow(k) {
    var n = this.pgCfg().n, imgs = this._pgimg || [];
    k = ((k % n) + n) % n;
    if (this._pgBusy) { this.pgFinish(); }
    var cur = this._pgCur || 0;
    if (k === cur) { return; }
    this._pgTo = k;
    this.pgTitleTo(k);
    var inc = imgs[k], out = imgs[cur];
    if (!inc || !out || !inc.animate || !out.parentNode || this.reduced()) { this._pgCur = k; this.pgLayers(k); this.pgKB(k); return; }
    // the next project rises in storey by storey from the bottom while the current one is pushed up behind it
    var ease = 'cubic-bezier(.7, 0, .2, 1)';
    inc.style.transition = 'none';
    inc.style.transform = 'translate3d(0, 0, 0) scale(1)';
    inc.style.visibility = 'visible';
    if (inc.parentNode) { inc.parentNode.style.zIndex = '2'; }
    out.parentNode.style.zIndex = '1';
    this._pgAnims = [
      inc.animate([{ clipPath: 'inset(100% 0 0 0)', transform: 'translate3d(0, 12%, 0) scale(1.06)' }, { clipPath: 'inset(0 0 0 0)', transform: 'translate3d(0, 0, 0) scale(1)' }], { duration: 1350, easing: ease, fill: 'forwards' }),
      out.parentNode.animate([{ transform: 'translate3d(0, 0, 0)' }, { transform: 'translate3d(0, -14%, 0)' }], { duration: 1350, easing: ease, fill: 'forwards' })
    ];
    this._pgBusy = true;
    this._pgNext = k;
    var self = this;
    this._pgFinT = setTimeout(function () { self._pgFinT = null; self.pgFinish(); }, 1420);
  }
  pgFinish(quiet) {
    if (this._pgFinT) { clearTimeout(this._pgFinT); this._pgFinT = null; }
    if (!this._pgBusy) { return; }
    this._pgBusy = false;
    (this._pgAnims || []).forEach(function (a) { try { a.cancel(); } catch (e) {} });
    this._pgAnims = null;
    this._pgCur = this._pgNext;
    this.pgLayers(this._pgCur);
    if (!quiet) { this.pgKB(this._pgCur); }
  }
  pgLayers(k) {
    var imgs = this._pgimg || [];
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (!im) { continue; }
      var on = i === k;
      im.style.visibility = on ? 'visible' : 'hidden';
      im.style.clipPath = '';
      if (im.parentNode) { im.parentNode.style.zIndex = on ? '1' : ''; im.parentNode.style.transform = 'translateZ(0)'; }
    }
  }
  pgKB(k, stop) {
    // the resting project drifts in very slowly (1.00 to 1.04 over six seconds) so the frame stays almost whole
    var im = (this._pgimg || [])[k];
    if (!im) { return; }
    im.style.transition = 'none';
    im.style.transform = 'translate3d(0, 0, 0) scale(1)';
    if (stop || this.reduced() || this._abStatic) { return; }
    void im.offsetWidth;
    im.style.transition = 'transform 6s linear';
    im.style.transform = 'translate3d(0, 0, 0) scale(1.04)';
  }
  pgReset() {
    this.pgFinish(true);
    this._pgCur = 0; this._pgTo = 0;
    this.pgLayers(0);
    this.pgKB(0, true);
    var imgs = this._pgimg || [];
    for (var i = 1; i < imgs.length; i++) { if (imgs[i]) { imgs[i].style.transition = 'none'; imgs[i].style.transform = 'translate3d(0, 0, 0) scale(1)'; } }
    if ((this.state && this.state.pgTitle) || 0) { this.setState({ pgTitle: 0, nmCur: 0, nmOut: -1 }); }
  }
  pgBind(el) {
    // hovering or focusing the project controls pauses auto-play
    if (!el || this._pgB === el) { return; }
    this._pgB = el;
    var self = this;
    var hold = function (v) { return function () { self._aHold = v; }; };
    el.addEventListener('mouseenter', hold(true));
    el.addEventListener('mouseleave', hold(false));
    el.addEventListener('focusin', hold(true));
    el.addEventListener('focusout', function (e) { if (!e.relatedTarget || !el.contains(e.relatedTarget)) { self._aHold = false; } });
    var fine = true;
    try { fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches; } catch (e) {}
    if (fine && el.querySelectorAll) {
      Array.prototype.forEach.call(el.querySelectorAll('.pgt-i'), function (b, i) { b.addEventListener('mouseenter', function () { self.pgPick(i); }); });
    }
  }
  pgPick(k, focus) {
    if (this._wraf) { this.pgWrapEnd(); }
    this._aEl = 0;
    if (k !== this._pgTo) { this.pgGo(k); }
    this.pgFillDraw();
    if (focus && this._pgB && this._pgB.querySelectorAll) {
      var b = this._pgB.querySelectorAll('.pgt-i')[k];
      if (b && b.focus) { b.focus(); }
    }
  }
  pgNext() {
    this.pgShow((this._pgTo || 0) + 1);
  }
  pgWrap() {
    this.pgShow(0);
  }
  pgWrapEnd() {
    this.pgFinish();
  }
  pgAuto(on) {
    // auto-play: each project holds for six seconds while its tab line fills, then the next comes in
    var ok = !!on && !this.reduced() && window.innerHeight <= 1600;
    this._aOn = ok;
    if (!ok) { this.pgFillDraw(); return; }
    if (this._araf) { return; }
    var self = this;
    this._aLast = null;
    this._atick = function (now) {
      if (!self._aOn) { self._araf = null; self.pgFillDraw(); return; }
      var dt = self._aLast === null ? 0 : Math.min(100, now - self._aLast);
      self._aLast = now;
      if (self._aIdx !== self._pgTo) { self._aIdx = self._pgTo; self._aEl = 0; }
      var busy = !!(self._graf || self._wraf || self._pgBusy) || self._aHold || document.hidden;
      if (!busy) { self._aEl = (self._aEl || 0) + dt; }
      if (self._aEl >= 6000) { self._aEl = 0; self.pgNext(); }
      self.pgFillDraw();
      self._araf = window.requestAnimationFrame(self._atick);
    };
    this._araf = window.requestAnimationFrame(this._atick);
  }
  pgFillDraw() {
    var f = this._pgtF || [], p = this._aOn ? Math.min(1, (this._aEl || 0) / 6000) : 0;
    for (var i = 0; i < f.length; i++) {
      if (!f[i]) { continue; }
      var v = i === this._pgTo ? (this._aOn ? p : 1) : 0;
      var k = v.toFixed(4);
      if (f[i]._k !== k) { f[i]._k = k; f[i].style.transform = 'scaleX(' + k + ')'; }
    }
  }
  pgStep(d) {
    this.pgGo(this._pgTo + d);
  }
  stripMask(progress, count, speed) {
    var intervals = [];
    var step = 100 / count;
    for (var j = 0; j < count; j++) {
      var fromBottom = count - j - 1;
      var lower = (fromBottom + 1) * step;
      var upperGap = fromBottom * step - 0.1;
      var delay = (j / count) * 0.5;
      var adj = Math.max(0, Math.min(1, (progress - delay) * speed));
      if (adj <= 0) { continue; }
      intervals.push({ top: lower - adj * (lower - upperGap), bottom: lower });
    }
    if (!intervals.length) { return 'linear-gradient(to bottom, transparent 0%, transparent 100%)'; }
    intervals.sort(function (a, b) { return a.top - b.top; });
    var merged = [{ top: intervals[0].top, bottom: intervals[0].bottom }];
    for (var i = 1; i < intervals.length; i++) {
      var last = merged[merged.length - 1];
      if (intervals[i].top <= last.bottom) { last.bottom = Math.max(last.bottom, intervals[i].bottom); }
      else { merged.push({ top: intervals[i].top, bottom: intervals[i].bottom }); }
    }
    var stops = [];
    var cursor = 0;
    for (var m = 0; m < merged.length; m++) {
      var t = Math.max(0, merged[m].top);
      var b = Math.min(100, merged[m].bottom);
      if (t > cursor) { stops.push('transparent ' + cursor.toFixed(2) + '%', 'transparent ' + t.toFixed(2) + '%'); }
      stops.push('black ' + t.toFixed(2) + '%', 'black ' + b.toFixed(2) + '%');
      cursor = b;
    }
    if (cursor < 100) { stops.push('transparent ' + cursor.toFixed(2) + '%', 'transparent 100%'); }
    return 'linear-gradient(to bottom, ' + stops.join(', ') + ')';
  }
  setMask(img, value) {
    if (!img || img._mask === value) { return; }
    img._mask = value;
    img.style.webkitMaskImage = value;
    img.style.maskImage = value;
  }
  setImg(img, tf, vis) {
    if (!img) { return; }
    if (img._tf !== tf) { img._tf = tf; img.style.transform = tf; }
    var v = vis ? 'visible' : 'hidden';
    if (img._vis !== v) { img._vis = v; img.style.visibility = v; }
  }
  pgApply(pos) {
    this.pgLayers(Math.round(pos || 0));
  }
  nmSplit(text) {
    // one span per letter, numbered across the whole name for the stagger
    this._nmSp = this._nmSp || {};
    if (this._nmSp[text]) { return this._nmSp[text]; }
    var words = text.split(' '), n = 0;
    var out = words.map(function (w, wi) {
      var chars = w.split('').map(function (ch) { return { ch: ch, i: n++ }; });
      n++;
      return { chars: chars, sp: wi < words.length - 1 ? ' ' : '' };
    });
    this._nmSp[text] = out;
    return out;
  }
  brSwapOut(len) {
    // the outgoing name clears in about half a second, however long it is
    var st = Math.min(0.012, 0.18 / Math.max(1, len - 1));
    return { st: st, du: 0.32, total: 0.32 + st * Math.max(0, len - 1) };
  }
  brSwap(text, dir, lead) {
    // project-name swap: the old name blurs out first, the new one starts only once it has cleared
    this._brCache = this._brCache || {};
    var key = 'w|' + dir + '|' + lead.toFixed(3) + '|' + text;
    if (this._brCache[key]) { return this._brCache[key]; }
    var total = text.length;
    var o = this.brSwapOut(total);
    var st = dir === 'out' ? o.st : 0.03 / 1.5;
    var du = dir === 'out' ? o.du.toFixed(2) + 's' : '0.60s';
    var words = text.split(' ');
    var out = [];
    var k = 0;
    function delay(i) { return (dir === 'out' ? (total - 1 - i) * st : lead + i * st).toFixed(3) + 's'; }
    for (var w = 0; w < words.length; w++) {
      var chars = [];
      for (var j = 0; j < words[w].length; j++) { chars.push({ ch: words[w].charAt(j), du: du, dl: delay(k) }); k++; }
      if (w < words.length - 1) { chars.push({ ch: '\u00A0', du: du, dl: delay(k) }); k++; }
      out.push({ chars: chars });
    }
    this._brCache[key] = out;
    return out;
  }
  brSplit(text, mode, fast) {
    this._brCache = this._brCache || {};
    var dir = mode === 'out' ? 'out' : 'in';
    var key = (fast ? 'f|' : 's|') + dir + '|' + text;
    if (this._brCache[key]) { return this._brCache[key]; }
    var stagger = fast ? 0.03 / 2.5 : 0.03 / 1.5;
    var du = fast ? '0.45s' : '0.60s';
    var total = text.length;
    var words = text.split(' ');
    var out = [];
    var k = 0;
    function delay(i) {
      var n = dir === 'out' ? (total - 1 - i) : i;
      return (n * stagger).toFixed(3) + 's';
    }
    for (var w = 0; w < words.length; w++) {
      var chars = [];
      for (var j = 0; j < words[w].length; j++) { chars.push({ ch: words[w].charAt(j), du: du, dl: delay(k) }); k++; }
      if (w < words.length - 1) { chars.push({ ch: '\u00A0', du: du, dl: delay(k) }); k++; }
      out.push({ chars: chars });
    }
    this._brCache[key] = out;
    return out;
  }
  abSplit(text) {
    this._abSp = this._abSp || {};
    if (this._abSp[text]) { return this._abSp[text]; }
    var words = text.split(' ');
    var out = words.map(function (w, i) { return { chars: w.split('').map(function (ch) { return { ch: ch }; }), sp: i < words.length - 1 ? ' ' : '' }; });
    this._abSp[text] = out;
    return out;
  }
  renderVals() {
    var self = this;
    var open = !!(this.state && this.state.menuOpen);
    var o = this.props.heroOverlay;
    var t = this.props.slideTint;
    var pti = (this.state && this.state.pgTitle) || 0;
    var pgMode = (this.state && this.state.pgMode) || 'off';
    var nameOn = !!(this.state && this.state.pgNameOn);
    var ovMode = (this.state && this.state.ovMode) || 'off';
    var ftMode = (this.state && this.state.ftMode) || 'off';
    function mcls(m) { return m === 'on' ? 'br-on' : (m === 'hide' ? 'br-hide' : (m === 'out' ? 'br-out' : '')); }
    var names = ['Maison Cemento', 'The Floating Veil', 'Desert Rose', 'A Mid-Century Retreat'];
    var nmCur = (this.state && this.state.nmCur !== undefined) ? this.state.nmCur : pti;
    var nmOut = (this.state && this.state.nmOut !== undefined) ? this.state.nmOut : -1;
    function nm(i) { return { cls: i === nmCur ? 'nm-in' : (i === nmOut ? 'nm-out' : 'nm-pre'), hidden: i !== pti, text: names[i], words: self.nmSplit(names[i]) }; }
    function pref(i) { return function (el) { self._pgimg = self._pgimg || []; self._pgimg[i] = el; }; }
    function tt(i) {
      var on = i === pti;
      return {
        hidden: !on,
        ty: on ? 'translateY(0)' : (i < pti ? 'translateY(-120%)' : 'translateY(120%)'),
        tr: on ? 'transform .3s cubic-bezier(.25,.46,.45,.94) .3s' : 'transform .3s cubic-bezier(.25,.46,.45,.94)'
      };
    }
    return {
      introRef: function (el) { self._intro = el; },
      replayIntro: function (e) { if (e && e.preventDefault) { e.preventDefault(); } if (self.state && self.state.menuOpen) { self.setState({ menuOpen: false }); } try { window.scrollTo(0, 0); } catch (err) {} self.introPlay(); },
      brandRef: function (el) { self._brand = el; },
      navRef: function (el) { self._navEl = el; },
      heroRef: function (el) { self._hero = el; },
      heroCvRef: function (el) { self._heroCv = el; },
      heroNavRef: function (el) { self._heroNav = el; },
      tunRef: function (el) { self._tun = el; },
      tunPinRef: function (el) { self._tunPin = el; },
      tunTitleRef: function (el) { self._tunTitle = el; },
      abCtaRef: function (el) { self._abCta = el; },
      abMapRef: function (el) { self._abMap = el; },
      abTtlRef: function (el) { self._abTtl = el; },
      abTtl: this.abSplit('Serving Every Emirate'),
      abS1: this.abSplit('Atelier Imad Syed is an award-winning UAE-based architectural studio creating bespoke and innovative spaces.'),
      abTagRef: function (el) { self._abTag = el; },
      tunPromptRef: function (el) { self._tunPrompt = el; },
      lensRef: function (el) { self._lens = el; },
      lensPicRef: function (el) { self._lensPic = el; },
      lensGradRef: function (el) { self._lensGrad = el; },
      lensPgGradRef: function (el) { self._lensPgGrad = el; },
      lensMkRef: function (el) { self._lensMk = el; },
      ovParaRef: function (el) { self._ovPara = el; },
      sktRef0: function (el) { self._skt = self._skt || []; self._skt[0] = el; },
      sktRef1: function (el) { self._skt = self._skt || []; self._skt[1] = el; },
      heroOverlay: (o === undefined || o === null) ? 0.52 : o,
      slideTint: (t === undefined || t === null) ? 0.32 : t,
      pgRef: function (el) { self._pg = el; },
      pgFillRef: function (el) { self._pgFill = el; },
      pRef0: pref(0), pRef1: pref(1), pRef2: pref(2), pRef3: pref(3),
      pt1: tt(0), pt2: tt(1), pt3: tt(2), pt4: tt(3),
      pgCur: '0' + (pti + 1),
      pgInCls: mcls(pgMode),
      ftCls: mcls(ftMode),
      ovInCls: mcls(ovMode),
      brOvTag: this.brSplit('Overview', ovMode, true),
      brOv: this.brSplit('Atelier Imad Syed is an award-winning UAE-based architectural studio creating bespoke, innovative spaces. Its designs unite emotion, functionality and timeless elegance.', ovMode, true),
      brFt: this.brSplit('Let’s Build Together.', ftMode),
      ftRef: function (el) { self._ft = el; },
      brTag: this.brSplit('Portfolio', pgMode),
      brAll: this.brSplit('All Projects', pgMode),
      brHead: this.brSplit('A curated collection of works', pgMode),
      nm1: nm(0), nm2: nm(1), nm3: nm(2), nm4: nm(3),
      pgOpenLabel: 'Open project: ' + names[pti],
      tab0: { cls: pti === 0 ? 'is-on' : '', sel: pti === 0 ? 'true' : 'false', tab: pti === 0 ? '0' : '-1', name: names[0] },
      goT0: function () { self.pgPick(0); },
      pgtRef0: function (el) { self._pgtF = self._pgtF || []; self._pgtF[0] = el; },
      tab1: { cls: pti === 1 ? 'is-on' : '', sel: pti === 1 ? 'true' : 'false', tab: pti === 1 ? '0' : '-1', name: names[1] },
      goT1: function () { self.pgPick(1); },
      pgtRef1: function (el) { self._pgtF = self._pgtF || []; self._pgtF[1] = el; },
      tab2: { cls: pti === 2 ? 'is-on' : '', sel: pti === 2 ? 'true' : 'false', tab: pti === 2 ? '0' : '-1', name: names[2] },
      goT2: function () { self.pgPick(2); },
      pgtRef2: function (el) { self._pgtF = self._pgtF || []; self._pgtF[2] = el; },
      tab3: { cls: pti === 3 ? 'is-on' : '', sel: pti === 3 ? 'true' : 'false', tab: pti === 3 ? '0' : '-1', name: names[3] },
      goT3: function () { self.pgPick(3); },
      pgtRef3: function (el) { self._pgtF = self._pgtF || []; self._pgtF[3] = el; },
      pgBRef: function (el) { self.pgBind(el); },
      pgKey: function (e) { var k = e && e.key; if (k !== 'ArrowRight' && k !== 'ArrowLeft') { return; } if (e.preventDefault) { e.preventDefault(); } var n = self.pgCfg().n; var to = (self._pgTo + (k === 'ArrowRight' ? 1 : -1) + n) % n; self.pgPick(to, true); },
      atFirst: pti === 0 ? 'true' : 'false',
      atLast: pti === 3 ? 'true' : 'false',
      prevCls: pti === 0 ? 'nb-off' : '',
      nextCls: pti === 3 ? 'nb-off' : '',
      next: function () { self.pgStep(1); },
      prev: function () { self.pgStep(-1); },
      menuOpen: open,
      closed: !open,
      openMenu: function () { self.setState({ menuOpen: true }); },
      toggleTheme: function () { var nw = Date.now(); if (nw - (self._tgT || 0) < 350) { return; } self._tgT = nw; self.setTheme(!self._dark); },
      themeDark: (this.state && this.state.dark) ? 'true' : 'false',
      themeLabel: (this.state && this.state.dark) ? 'Switch to light mode' : 'Switch to dark mode',
      fsmCls: open ? 'is-open' : '',
      menuHidden: open ? 'false' : 'true',
      menuTab: open ? '0' : '-1',
      closeMenu: function () { self.setState({ menuOpen: false }); },
      closeRef: function (el) { self._closeBtn = el; },
      burgerRef: function (el) { self._burgerBtn = el; },
      menuKey: function (e) { if (e && e.key === 'Escape' && self.state && self.state.menuOpen) { if (e.preventDefault) { e.preventDefault(); } self.setState({ menuOpen: false }); } }
    };
  }
}

/** Design tweak defaults from the source component (heroOverlay, slideTint, pointerParallax). */
HomeV6Logic.defaultProps = {"heroOverlay":0.52,"slideTint":0.32,"pointerParallax":true};
