// Lichen / Kernel Holobionts project page interactions. Vanilla JS, zero dependencies.
(() => {
  const D = window.LICHEN_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const SHOT = /shot/.test(location.search);
  const NS = 'http://www.w3.org/2000/svg';

  const el = (tag, attrs = {}, parent = null) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null && v !== '') n.setAttribute(k, v);
    if (parent) parent.appendChild(n);
    return n;
  };

  // ------------------------------------------------------------ header / reveal / TOC / video
  const topbar = $('.topbar');
  addEventListener('scroll', () => topbar.classList.toggle('scrolled', scrollY > 8), { passive: true });

  const revealIO = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
  }), { threshold: 0.1 });
  $$('.reveal').forEach((n) => (SHOT ? n.classList.add('in') : revealIO.observe(n)));

  const tocLinks = $$('.toc a');
  if (tocLinks.length) {
    const tocIO = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        const id = e.target.dataset.section;
        tocLinks.forEach((a) => a.dataset.toc && a.classList.toggle('active', a.dataset.toc === id));
      }
    }), { rootMargin: '-32% 0px -60% 0px' });
    $$('[data-section]').forEach((s) => tocIO.observe(s));
  }

  const heroVideo = $('#heroVideo');
  if (heroVideo) {
    $$('.show-card').forEach((card) => card.addEventListener('click', () => {
      const target = +card.dataset.seek;
      const seekAndPlay = () => {
        heroVideo.currentTime = target;
        heroVideo.play().catch(() => {});
      };
      if (heroVideo.readyState >= 1) seekAndPlay();
      else heroVideo.addEventListener('loadedmetadata', seekAndPlay, { once: true });
      heroVideo.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
  }

  // ------------------------------------------------------------ Hero GEMM <-> RowOp symbiotic pairing micro-animation
  (() => {
    const root = $('#holoPair');
    if (!root) return;
    const host = $('#holoHost'), sym = $('#holoSym'), halo = $('#holoHalo');
    const linkTop = $('#holoLinkTop'), linkBot = $('#holoLinkBot');

    const HOST_FAR = 0, HOST_NEAR = 15;
    const SYM_FAR = 84, SYM_NEAR = 69;
    const PERIOD = 4400;
    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const easeInOut = (x) => {
      x = clamp(x);
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    };

    function renderPhase(u) {
      let hx = HOST_FAR, sx = SYM_FAR, paired = 0;
      if (u < 0.18) {
        paired = 0;
      } else if (u < 0.48) {
        const p = easeInOut((u - 0.18) / 0.30);
        hx = HOST_FAR + (HOST_NEAR - HOST_FAR) * p;
        sx = SYM_FAR + (SYM_NEAR - SYM_FAR) * p;
        paired = clamp((p - 0.45) / 0.55);
      } else if (u < 0.82) {
        hx = HOST_NEAR;
        sx = SYM_NEAR;
        paired = 1;
      } else {
        const p = easeInOut((u - 0.82) / 0.18);
        hx = HOST_NEAR + (HOST_FAR - HOST_NEAR) * p;
        sx = SYM_NEAR + (SYM_FAR - SYM_NEAR) * p;
        paired = 1 - clamp(p * 1.4);
      }

      host.style.transform = `translate3d(${hx.toFixed(2)}px, 0, 0)`;
      sym.style.transform = `translate3d(${sx.toFixed(2)}px, 0, 0)`;
      host.classList.toggle('paired', paired > 0.55);
      sym.classList.toggle('paired', paired > 0.55);
      halo.style.opacity = (paired * 0.95).toFixed(3);

      const x1 = hx + 48, x2 = sx;
      const mx = (x1 + x2) / 2;
      const bow = 4.5 * (1 - paired * 0.7);
      linkTop.setAttribute('d', `M ${x1.toFixed(1)} 13 Q ${mx.toFixed(1)} ${(13 - bow).toFixed(1)} ${x2.toFixed(1)} 13`);
      linkBot.setAttribute('d', `M ${x2.toFixed(1)} 19 Q ${mx.toFixed(1)} ${(19 + bow).toFixed(1)} ${x1.toFixed(1)} 19`);
    }

    const pairParam = new URLSearchParams(location.search).get('pair');
    if (pairParam !== null) { renderPhase(clamp(parseFloat(pairParam) || 0)); return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { renderPhase(0.65); return; }

    let t0 = performance.now();
    root.addEventListener('mouseenter', () => { t0 = performance.now() - PERIOD * 0.16; });
    const tick = (now) => {
      renderPhase(((now - t0) % PERIOD) / PERIOD);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  })();

  // ------------------------------------------------------------ Section 02: Real UMM Parallel Dataflow Explorer
  (() => {
    const svg = $('#ummFlowSvg');
    if (!svg) return;

    const UMM_MODELS = {
      cosmos: {
        title: 'Inside one dual-stream block — Cosmos3-Nano (16B MoT)',
        sub: '36 Mixture-of-Transformers layers · D = 4096 · Reasoner and Generator streams run independently and synchronize only at Shared Multimodal Attention.',
        layerHdr: 'ONE MIXTURE-OF-TRANSFORMERS LAYER (×36 LAYERS)',
        badge: 'Cosmos3-Nano · up to 1.50× E2E speedup',
        encTop: ['ViT + Tokenizer', 'Image + Edit Prompt', '0.3K–10K tok'],
        encMid: 'Shared VLM → MoT ↑↑',
        encBot: ['3D VAE + Noise', 'Video Latents', '1.8K–111K tok'],
        streamU: 'Reasoner stream (Understanding ↑)',
        streamG: 'Generator stream (Diffusion ↑)',
        attn: ['Shared', 'MM-Attn'],
        opsU: ['RMSNorm', 'QKV', 'RoPE', 'RMSNorm', 'Gate-Up', 'SwiGLU', 'Down'],
        opsG: ['AdaLN', 'QKV', 'RoPE', 'AdaLN', 'Gate-Up', 'SwiGLU', 'Down'],
      },
      univideo: {
        title: 'Inside one dual-stream block — UniVideo (13B MMDiT)',
        sub: '60 Dual-Stream MMDiT layers · D = 3072 · MLLM semantic conditions and 3D VAE video latents evolve along parallel streams between Joint Self-Attention.',
        layerHdr: 'ONE DUAL-STREAM MMDIT LAYER (×60 LAYERS)',
        badge: 'UniVideo · up to 1.30× E2E speedup',
        encTop: ['MLLM (ViT + Text)', 'Semantic Conditions', '0.1K–3.5K tok'],
        encMid: 'Dual-Tower → MMDiT ↑↑',
        encBot: ['3D VAE + MLP', 'Noisy Video Latents', '0.9K–58K tok'],
        streamU: 'Understanding stream (MLLM ↑)',
        streamG: 'Generation stream (Video DiT ↑)',
        attn: ['Joint', 'Self-Attn'],
        opsU: ['LayerNorm', 'QKV', 'QK-Norm', 'LayerNorm', 'Up GEMM', 'GeLU', 'Down'],
        opsG: ['AdaLN', 'QKV', 'QK-Norm', 'AdaLN', 'Up GEMM', 'GeLU', 'Down'],
      },
      qwen: {
        title: 'Inside one dual-stream block — QwenImage (20B MMDiT)',
        sub: '60 Dual-Stream MMDiT layers · D = 3072 · Qwen2.5-VL condition tokens and image latent patches run in parallel across independent GEMMs and norms.',
        layerHdr: 'ONE DUAL-STREAM MMDIT LAYER (×60 LAYERS)',
        badge: 'QwenImage · up to 1.53× E2E speedup',
        encTop: ['Qwen2.5-VL', 'Text + Ref Image', '0.1K–2.8K tok'],
        encMid: 'Dual-Tower → MMDiT ↑↑',
        encBot: ['2D VAE Patchifier', 'Image Diffusion Latents', '0.9K–4.7K tok'],
        streamU: 'Condition stream (Text / VL ↑)',
        streamG: 'Generation stream (Image DiT ↑)',
        attn: ['Joint', 'MM-Attn'],
        opsU: ['RMSNorm', 'QKV', 'QK-Norm', 'RMSNorm', 'Gate-Up', 'SwiGLU', 'Down'],
        opsG: ['AdaLN', 'QKV', 'QK-Norm', 'AdaLN', 'Gate-Up', 'SwiGLU', 'Down'],
      },
    };

    // Operator kinds along each stream: 0:RowOp, 1:GEMM, 2:RowOp |Attn| 3:RowOp, 4:GEMM, 5:RowOp, 6:GEMM
    const KINDS = ['sym', 'host', 'sym', 'sym', 'host', 'sym', 'host'];

    // State 0 (Parallel Streams): 3 Pre-Attn cols + 4 Post-Attn cols
    const X_SEP = [258, 352, 446, 616, 704, 792, 880];
    const Y_TOP = 88, Y_BOT = 192;

    // State 1 (Lichen Paired Graph — staggered cross-stream topological pairing into H1..H5):
    // Pre-Attn: U0 (245) -> H1 [U1+G0] (318) -> H2 [U2+G1] (396) -> G2 (469)
    // Post-Attn: U3 (608) -> H3 [U4+G3] (680) -> H4 [U5+G4] (756) -> H5 [U6+G5] (832) -> G6 (904)
    const Y_MID = 140;
    const POS_U_PAIR = [
      [245, Y_MID],       // U0 standalone norm
      [318, Y_MID - 18],  // U1 GEMM in H1
      [396, Y_MID - 18],  // U2 RowOp in H2
      [608, Y_MID],       // U3 standalone norm
      [680, Y_MID - 18],  // U4 GEMM in H3
      [756, Y_MID - 18],  // U5 RowOp in H4
      [832, Y_MID - 18],  // U6 GEMM in H5
    ];
    const POS_G_PAIR = [
      [318, Y_MID + 18],  // G0 RowOp in H1
      [396, Y_MID + 18],  // G1 GEMM in H2
      [469, Y_MID],       // G2 standalone RowOp
      [680, Y_MID + 18],  // G3 RowOp in H3
      [756, Y_MID + 18],  // G4 GEMM in H4
      [832, Y_MID + 18],  // G5 RowOp in H5
      [904, Y_MID],       // G6 standalone GEMM
    ];
    const HOLOS = [
      { id: 'H1', cx: 318 },
      { id: 'H2', cx: 396 },
      { id: 'H3', cx: 680 },
      { id: 'H4', cx: 756 },
      { id: 'H5', cx: 832 },
    ];

    let curModel = 'cosmos';
    let targetMode = 0; // 0 = parallel streams, 1 = Lichen holobionts
    let blend = 0;      // smooth [0..1]
    let blendFrom = 0, blendStart = 0, blending = false;
    let autoPlay = !SHOT;
    let hovered = false;
    let lastSwitch = performance.now();

    const card = $('#ummFlowCard');
    const autoBtn = $('#ummAutoBtn');
    const modeTabs = $$('[data-ufmode]');
    const modelPills = $$('[data-umm]');

    const lerpN = (a, b, t) => a + (b - a) * t;
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

    function setMode(m, manual = false) {
      if (manual) {
        autoPlay = false;
        if (autoBtn) { autoBtn.setAttribute('aria-pressed', 'false'); autoBtn.textContent = 'Paused'; }
      }
      modeTabs.forEach((b) => b.classList.toggle('active', +b.dataset.ufmode === m));
      if (m === targetMode && !blending) return;
      blendFrom = blend;
      targetMode = m;
      blendStart = performance.now();
      blending = true;
      lastSwitch = performance.now();
    }

    // Build persistent SVG DOM once so 60fps animation only updates transforms & opacities
    svg.innerHTML = '';
    const sTxt = (parent, x, y, str, { sz = 10, wt = 600, fill = '#232328', anc = 'middle', mono = true } = {}) => {
      const t = el('text', {
        x, y, fill, 'text-anchor': anc,
        'font-family': mono ? 'IBM Plex Mono' : 'Space Grotesk',
        'font-size': sz, 'font-weight': wt,
      }, parent);
      t.textContent = str;
      return t;
    };

    // Left encoder card
    sTxt(svg, 98, 15, 'MULTIMODAL INPUTS', { sz: 9.5, fill: '#6f6c76' });
    el('rect', { x: 12, y: 24, width: 172, height: 226, rx: 8, fill: '#faf7f3', stroke: '#dfd8cf' }, svg);

    el('rect', { x: 22, y: 36, width: 152, height: 70, rx: 6, fill: '#eef4fb', stroke: '#93c5fd' }, svg);
    const uiEncTop0 = sTxt(svg, 98, 56, '', { sz: 11, wt: 700, fill: '#1e3a5f', mono: false });
    const uiEncTop1 = sTxt(svg, 98, 73, '', { sz: 9.3, wt: 500, fill: '#475569' });
    const uiEncTop2 = sTxt(svg, 98, 91, '', { sz: 9, wt: 600, fill: '#2563eb' });

    el('rect', { x: 25, y: 122, width: 146, height: 22, rx: 11, fill: '#fff5ec', stroke: '#e8b796' }, svg);
    const uiEncMid = sTxt(svg, 98, 136.5, '', { sz: 9.2, wt: 600, fill: '#b34d11' });

    el('rect', { x: 22, y: 160, width: 152, height: 74, rx: 6, fill: '#f0fdfa', stroke: '#5eead4' }, svg);
    const uiEncBot0 = sTxt(svg, 98, 181, '', { sz: 11, wt: 700, fill: '#0f766e', mono: false });
    const uiEncBot1 = sTxt(svg, 98, 198, '', { sz: 9.3, wt: 500, fill: '#475569' });
    const uiEncBot2 = sTxt(svg, 98, 216, '', { sz: 9, wt: 600, fill: '#0f766e' });

    // Right transformer block container
    const uiLayerHdr = sTxt(svg, 574, 15, '', { sz: 9.5, fill: '#6f6c76' });
    el('rect', { x: 200, y: 24, width: 748, height: 226, rx: 8, fill: '#fffdfa', stroke: '#d8d0c6' }, svg);

    // Zone captions
    const uiZonePre = sTxt(svg, 355, 42, 'PRE-ATTENTION · 0 CROSS-STREAM EDGES', { sz: 9, wt: 600, fill: '#0f766e' });
    const uiZonePost = sTxt(svg, 756, 42, 'POST-ATTENTION FFN · 0 CROSS-STREAM EDGES', { sz: 9, wt: 600, fill: '#0f766e' });

    // Stream rail lines + entry curves from encoder
    const railGroup = el('g', {}, svg);
    const pathInU = el('path', { fill: 'none', stroke: '#60a5fa', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, railGroup);
    const pathInG = el('path', { fill: 'none', stroke: '#2dd4bf', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, railGroup);
    const railPreU = el('line', { x1: 214, y1: Y_TOP, x2: 508, y2: Y_TOP, stroke: '#93c5fd', 'stroke-width': 2 }, railGroup);
    const railPreG = el('line', { x1: 214, y1: Y_BOT, x2: 508, y2: Y_BOT, stroke: '#5eead4', 'stroke-width': 2 }, railGroup);
    const railPostU = el('line', { x1: 572, y1: Y_TOP, x2: 934, y2: Y_TOP, stroke: '#93c5fd', 'stroke-width': 2 }, railGroup);
    const railPostG = el('line', { x1: 572, y1: Y_BOT, x2: 934, y2: Y_BOT, stroke: '#5eead4', 'stroke-width': 2 }, railGroup);
    const railMergedPre = el('line', { x1: 216, y1: Y_MID, x2: 508, y2: Y_MID, stroke: '#d9621c', 'stroke-width': 2.6, opacity: 0 }, railGroup);
    const railMergedPost = el('line', { x1: 572, y1: Y_MID, x2: 934, y2: Y_MID, stroke: '#d9621c', 'stroke-width': 2.6, opacity: 0 }, railGroup);

    // Animated flowing token particles along rails
    const particlesG = el('g', {}, svg);
    const tokPreA = el('circle', { r: 3.8, fill: '#2563eb' }, particlesG);
    const tokPreB = el('circle', { r: 3.8, fill: '#0d9488' }, particlesG);
    const tokPostA = el('circle', { r: 3.8, fill: '#2563eb' }, particlesG);
    const tokPostB = el('circle', { r: 3.8, fill: '#0d9488' }, particlesG);

    // Stream labels (visible in Parallel Streams state)
    const sepLabelsG = el('g', {}, svg);
    const uiStreamU = sTxt(sepLabelsG, 218, 63, '', { sz: 10.5, wt: 700, fill: '#1e3a5f', anc: 'start', mono: false });
    const uiStreamG = sTxt(sepLabelsG, 218, 228, '', { sz: 10.5, wt: 700, fill: '#0f766e', anc: 'start', mono: false });
    sTxt(sepLabelsG, 355, 143, 'independent parallel execution', { sz: 9, wt: 500, fill: '#8e8a94' });
    sTxt(sepLabelsG, 756, 143, 'independent parallel execution', { sz: 9, wt: 500, fill: '#8e8a94' });

    // Merged state callout label
    const mergedLabelG = el('g', { opacity: 0 }, svg);
    sTxt(mergedLabelG, 357, 78, '2 CROSS-STREAM HOLOBIONTS', { sz: 9.2, wt: 700, fill: '#b34d11' });
    sTxt(mergedLabelG, 756, 78, '3 CROSS-STREAM HOLOBIONTS', { sz: 9.2, wt: 700, fill: '#b34d11' });
    sTxt(mergedLabelG, 574, 234, '10 / 14 block kernels paired across streams · 100% topological dependencies preserved', { sz: 9.5, wt: 600, fill: '#9a3412' });

    // Holobiont amber capsules (H1..H5)
    const holoCapsG = el('g', { opacity: 0 }, svg);
    HOLOS.forEach((h) => {
      el('rect', {
        x: h.cx - 35, y: Y_MID - 38, width: 70, height: 76, rx: 9,
        fill: '#fff5ec', stroke: '#d9621c', 'stroke-width': 1.8,
      }, holoCapsG);
      sTxt(holoCapsG, h.cx, Y_MID - 43, h.id, { sz: 9.5, wt: 700, fill: '#b34d11' });
    });

    // Central Joint Attention Synchronization Barrier (x = 508..572)
    const attnG = el('g', {}, svg);
    el('rect', { x: 508, y: 54, width: 64, height: 174, rx: 7, fill: '#eef2ff', stroke: '#6366f1', 'stroke-width': 1.5 }, attnG);
    const uiAttn0 = sTxt(attnG, 540, 128, '', { sz: 10.5, wt: 700, fill: '#312e81', mono: false });
    const uiAttn1 = sTxt(attnG, 540, 143, '', { sz: 10.5, wt: 700, fill: '#312e81', mono: false });
    sTxt(attnG, 540, 162, 'SYNC', { sz: 8.5, wt: 700, fill: '#4f46e5' });

    // 14 operator pill nodes (7 top stream + 7 bottom stream)
    const pillsU = [], pillsG = [];
    for (let i = 0; i < 7; i++) {
      const makePill = (kind) => {
        const g = el('g', {}, svg);
        const isHost = kind === 'host';
        const rect = el('rect', {
          x: -30, y: -14, width: 60, height: 28, rx: 5,
          fill: isHost ? '#3b74b8' : '#0d9488',
          stroke: '#ffffff', 'stroke-width': 1,
        }, g);
        const label = sTxt(g, 0, 3.5, '', { sz: 9.2, wt: 600, fill: '#ffffff' });
        return { g, rect, label };
      };
      pillsU.push(makePill(KINDS[i]));
      pillsG.push(makePill(KINDS[i]));
    }

    function applyModelCopy() {
      const m = UMM_MODELS[curModel];
      $('#ummTitle').textContent = m.title;
      $('#ummSub').textContent = m.sub;
      $('#ummBadge').textContent = m.badge;
      uiLayerHdr.textContent = m.layerHdr;
      uiEncTop0.textContent = m.encTop[0];
      uiEncTop1.textContent = m.encTop[1];
      uiEncTop2.textContent = m.encTop[2];
      uiEncMid.textContent = m.encMid;
      uiEncBot0.textContent = m.encBot[0];
      uiEncBot1.textContent = m.encBot[1];
      uiEncBot2.textContent = m.encBot[2];
      uiStreamU.textContent = m.streamU;
      uiStreamG.textContent = m.streamG;
      uiAttn0.textContent = m.attn[0];
      uiAttn1.textContent = m.attn[1];
      for (let i = 0; i < 7; i++) {
        pillsU[i].label.textContent = m.opsU[i];
        pillsG[i].label.textContent = m.opsG[i];
      }
    }

    function renderFrame(now) {
      if (autoPlay && !hovered && !blending && now - lastSwitch > 3600) {
        setMode(targetMode === 0 ? 1 : 0, false);
      }
      if (blending) {
        const u = Math.min(1, (now - blendStart) / 680);
        blend = lerpN(blendFrom, targetMode, ease(u));
        if (u >= 1) { blend = targetMode; blending = false; lastSwitch = now; }
      }

      const b = blend;
      sepLabelsG.setAttribute('opacity', Math.max(0, 1 - b * 2.1).toFixed(3));
      mergedLabelG.setAttribute('opacity', Math.max(0, (b - 0.45) / 0.55).toFixed(3));
      holoCapsG.setAttribute('opacity', Math.max(0, (b - 0.35) / 0.65).toFixed(3));

      uiZonePre.textContent = b > 0.5 ? 'PRE-ATTENTION · PAIRED INTO HOLOBIONTS' : 'PRE-ATTENTION · 0 CROSS-STREAM EDGES';
      uiZonePost.textContent = b > 0.5 ? 'POST-ATTENTION FFN · PAIRED INTO HOLOBIONTS' : 'POST-ATTENTION FFN · 0 CROSS-STREAM EDGES';
      uiZonePre.setAttribute('fill', b > 0.5 ? '#b34d11' : '#0f766e');
      uiZonePost.setAttribute('fill', b > 0.5 ? '#b34d11' : '#0f766e');

      const curYU = lerpN(Y_TOP, Y_MID, b);
      const curYG = lerpN(Y_BOT, Y_MID, b);
      pathInU.setAttribute('d', `M 174 71 C 194 71, 194 ${curYU.toFixed(1)}, 216 ${curYU.toFixed(1)}`);
      pathInG.setAttribute('d', `M 174 197 C 194 197, 194 ${curYG.toFixed(1)}, 216 ${curYG.toFixed(1)}`);
      pathInU.setAttribute('stroke', b > 0.5 ? '#d9621c' : '#60a5fa');
      pathInG.setAttribute('stroke', b > 0.5 ? '#d9621c' : '#2dd4bf');

      const sepRailOp = Math.max(0, 1 - b * 1.4).toFixed(3);
      railPreU.setAttribute('opacity', sepRailOp);
      railPreG.setAttribute('opacity', sepRailOp);
      railPostU.setAttribute('opacity', sepRailOp);
      railPostG.setAttribute('opacity', sepRailOp);
      const mRailOp = Math.max(0, (b - 0.3) / 0.7).toFixed(3);
      railMergedPre.setAttribute('opacity', mRailOp);
      railMergedPost.setAttribute('opacity', mRailOp);

      // Interpolate all 14 operator pills
      for (let i = 0; i < 7; i++) {
        const ux = lerpN(X_SEP[i], POS_U_PAIR[i][0], b);
        const uy = lerpN(Y_TOP, POS_U_PAIR[i][1], b);
        const gx = lerpN(X_SEP[i], POS_G_PAIR[i][0], b);
        const gy = lerpN(Y_BOT, POS_G_PAIR[i][1], b);
        const w = lerpN(68, 58, b);
        const h = lerpN(32, 26, b);

        pillsU[i].g.setAttribute('transform', `translate(${ux.toFixed(1)} ${uy.toFixed(1)})`);
        pillsU[i].rect.setAttribute('x', (-w / 2).toFixed(1));
        pillsU[i].rect.setAttribute('y', (-h / 2).toFixed(1));
        pillsU[i].rect.setAttribute('width', w.toFixed(1));
        pillsU[i].rect.setAttribute('height', h.toFixed(1));

        pillsG[i].g.setAttribute('transform', `translate(${gx.toFixed(1)} ${gy.toFixed(1)})`);
        pillsG[i].rect.setAttribute('x', (-w / 2).toFixed(1));
        pillsG[i].rect.setAttribute('y', (-h / 2).toFixed(1));
        pillsG[i].rect.setAttribute('width', w.toFixed(1));
        pillsG[i].rect.setAttribute('height', h.toFixed(1));
      }

      // Flowing stream particles (continuous left -> Joint Attn -> right)
      const ph1 = ((now * 0.00042) % 1);
      const ph2 = (((now * 0.00042) + 0.5) % 1);
      const preX1 = lerpN(216, 506, ph1), postX1 = lerpN(574, 932, ph2);
      tokPreA.setAttribute('cx', preX1.toFixed(1));
      tokPreA.setAttribute('cy', curYU.toFixed(1));
      tokPreB.setAttribute('cx', preX1.toFixed(1));
      tokPreB.setAttribute('cy', curYG.toFixed(1));
      tokPostA.setAttribute('cx', postX1.toFixed(1));
      tokPostA.setAttribute('cy', curYU.toFixed(1));
      tokPostB.setAttribute('cx', postX1.toFixed(1));
      tokPostB.setAttribute('cy', curYG.toFixed(1));
      const pColA = b > 0.5 ? '#d9621c' : '#2563eb';
      const pColB = b > 0.5 ? '#d9621c' : '#0d9488';
      tokPreA.setAttribute('fill', pColA);
      tokPostA.setAttribute('fill', pColA);
      tokPreB.setAttribute('fill', pColB);
      tokPostB.setAttribute('fill', pColB);

      if (!SHOT) requestAnimationFrame(renderFrame);
    }

    modeTabs.forEach((btn) => btn.addEventListener('click', () => setMode(+btn.dataset.ufmode, true)));
    modelPills.forEach((btn) => btn.addEventListener('click', () => {
      curModel = btn.dataset.umm;
      modelPills.forEach((x) => x.classList.toggle('active', x === btn));
      applyModelCopy();
    }));
    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        autoPlay = !autoPlay;
        autoBtn.setAttribute('aria-pressed', String(autoPlay));
        autoBtn.textContent = autoPlay ? 'Auto' : 'Paused';
        if (autoPlay) setMode(targetMode === 0 ? 1 : 0, false);
      });
    }
    if (card) {
      card.addEventListener('mouseenter', () => { hovered = true; });
      card.addEventListener('mouseleave', () => { hovered = false; lastSwitch = performance.now(); });
    }

    applyModelCopy();
    renderFrame(performance.now());
  })();

  // ------------------------------------------------------------ Section 03: Interactive Symbiosis & SM Pipeline Simulator
  const HOLO_WORKLOADS = {
    qwen: {
      shapeNote: 'QwenImage (20B MMDiT) · FFN-down GEMM || QK-RMSNorm · H100 SXM5',
      maxUs: 160,
      modes: {
        seq: {
          title: 'Sequential — cuBLAS GEMM then Transformer Engine RMSNorm',
          sub: 'Tensor cores run at 86% while DRAM idles at 24%; then tensor cores sit at 0% while RMSNorm streams DRAM.',
          us: 131, speedup: '1.00×', zone: 'Neutral',
          pt: [0, 0],
          tensor: [{ t0: 0, t1: 94, kind: 'host', label: 'Host GEMM (86% tensor)' }],
          dram: [{ t0: 0, t1: 94, kind: 'dim', label: '24% BW' }, { t0: 94, t1: 131, kind: 'sym', label: 'QK-Norm' }],
          regs: 'Standalone envelopes: GEMM 168 regs (16 warps) · Norm 48 regs (40 warps)',
        },
        stream: {
          title: 'Separate CUDA streams (NanoFlow) — Parasitism',
          sub: 'Hardware admits RMSNorm CTAs only during the GEMM tail wave, where DRAM bursts slow the remaining GEMM tiles.',
          us: 126, speedup: '1.04×', zone: 'Parasitism',
          pt: [-8.5, 48],
          tensor: [{ t0: 0, t1: 103, kind: 'host', label: 'GEMM stretched (+9.5% tail)' }],
          dram: [{ t0: 0, t1: 76, kind: 'dim', label: '24% BW' }, { t0: 76, t1: 126, kind: 'stall', label: 'Tail DRAM contention' }],
          regs: 'Hardware stream scheduler · overlaps tail wave only',
        },
        naive: {
          title: 'Naive CTA / Warp fusion (POD-Attention / HFuse) — Amensalism',
          sub: 'Fused CTA launches with GEMM’s 168-register, 202 KiB SMEM envelope — collapsing QK-Norm occupancy from 40 to 12 warps.',
          us: 151, speedup: '0.87×', zone: 'Amensalism',
          pt: [-1.2, -19],
          tensor: [{ t0: 0, t1: 96, kind: 'host', label: 'GEMM time-sliced' }, { t0: 96, t1: 151, kind: 'stall', label: 'SM stalled' }],
          dram: [{ t0: 0, t1: 151, kind: 'stall', label: 'Inflated 168 regs → 12-warp QK-Norm straggler' }],
          regs: '48 / 168 registers used by symbiont · 71% registers wasted',
        },
        lichen: {
          title: 'Lichen Holobiont — CTA complementary schedule + register prefetch',
          sub: 'QK-RMSNorm turns inherited registers into bytes-in-flight and fills 49% of idle DRAM bandwidth with 0.1% GEMM impact.',
          us: 95, speedup: '1.38×', zone: 'Mutualism',
          pt: [2.4, 92],
          tensor: [{ t0: 0, t1: 94.2, kind: 'host', label: 'Host GEMM (86% tensor · 0.1% delta)' }],
          dram: [{ t0: 2, t1: 95, kind: 'sym', label: 'QK-Norm hidden (73% combined BW)' }],
          regs: 'Spare host regs → 2.1× symbiont bytes-in-flight · L2 phase skew bounded',
        },
      },
    },
    cosmos: {
      shapeNote: 'Cosmos3-Nano (16B MoT) · K-Proj GEMM || RoPE (Image Edit 14K–21K tok) · H100 SXM5',
      maxUs: 430,
      modes: {
        seq: {
          title: 'Sequential — K-Projection GEMM then Rotary Embedding (RoPE)',
          sub: 'Back-to-back kernel launches leave DRAM underutilized during K-Proj and tensor cores idle during RoPE.',
          us: 338, speedup: '1.00×', zone: 'Neutral',
          pt: [0, 0],
          tensor: [{ t0: 0, t1: 256, kind: 'host', label: 'K-Proj GEMM' }],
          dram: [{ t0: 0, t1: 256, kind: 'dim', label: '22% BW' }, { t0: 256, t1: 338, kind: 'sym', label: 'RoPE' }],
          regs: 'Back-to-back launches · 82 µs exposed RoPE tail',
        },
        stream: {
          title: 'Separate CUDA streams (NanoFlow) — Parasitism',
          sub: 'RoPE sneaks into the final wave of K-Proj but stalls DRAM reads for the last GEMM tiles.',
          us: 331, speedup: '1.02×', zone: 'Parasitism',
          pt: [-6.4, 34],
          tensor: [{ t0: 0, t1: 273, kind: 'host', label: 'K-Proj slowed' }],
          dram: [{ t0: 0, t1: 215, kind: 'dim', label: '22% BW' }, { t0: 215, t1: 331, kind: 'stall', label: 'DRAM contention' }],
          regs: 'Separate streams · minimal overlap on compact shapes',
        },
        naive: {
          title: 'Static warp partition (HFuse) — Competition (0.81×)',
          sub: 'Uniform 128-reg budget spills GEMM warps while fixed warp ranges leave GEMM warps idle waiting for RoPE.',
          us: 417, speedup: '0.81×', zone: 'Competition',
          pt: [-16.5, -14],
          tensor: [{ t0: 0, t1: 305, kind: 'stall', label: 'GEMM register spill' }],
          dram: [{ t0: 0, t1: 417, kind: 'stall', label: 'Fixed 3 RoPE warps straggle to 417 µs' }],
          regs: '128 regs/thread cap · both host & symbiont degrade',
        },
        lichen: {
          title: 'Lichen Holobiont — Warp-specialized repartition + dynamic warp switch',
          sub: 'Asymmetric register budgets prevent GEMM spills, and finished GEMM warps join RoPE (3 → 11 warps) to drain the tail.',
          us: 304, speedup: '1.11×', zone: 'Commensalism',
          pt: [1.1, 64],
          tensor: [{ t0: 0, t1: 258, kind: 'host', label: 'K-Proj GEMM (zero spill)' }],
          dram: [{ t0: 0, t1: 258, kind: 'sym', label: 'RoPE (3 warps)' }, { t0: 258, t1: 304, kind: 'sym', label: '11w' }],
          regs: 'Asymmetric regs + dynamic warp switch cuts exposed RoPE tail by 44%',
        },
      },
    },
    video: {
      shapeNote: 'Cosmos3-Nano (TP=8 · Long-Video Edit 54K–103K tok) · Gate-Up GEMM || RMSNorm',
      maxUs: 260,
      modes: {
        seq: {
          title: 'Sequential — TP=8 sharded Gate-Up GEMM then full-row RMSNorm',
          sub: 'Higher TP shrinks per-GPU GEMM while leaving 54K-token RMSNorm unsharded — exposing a long memory-bound tail.',
          us: 234, speedup: '1.00×', zone: 'Neutral',
          pt: [0, 0],
          tensor: [{ t0: 0, t1: 146, kind: 'host', label: 'Gate-Up GEMM (TP=8)' }],
          dram: [{ t0: 0, t1: 146, kind: 'dim', label: '26% BW' }, { t0: 146, t1: 234, kind: 'sym', label: 'RMSNorm (88 µs)' }],
          regs: 'TP=8 balances host (146 µs) and symbiont (88 µs) durations',
        },
        stream: {
          title: 'Separate CUDA streams (NanoFlow) — Limited tail overlap',
          sub: 'Only the final GEMM wave overlaps with 54K-token RMSNorm, leaving most of the 88 µs stream exposed.',
          us: 198, speedup: '1.18×', zone: 'Parasitism',
          pt: [-4.2, 46],
          tensor: [{ t0: 0, t1: 152, kind: 'host', label: 'GEMM (+4% tail)' }],
          dram: [{ t0: 0, t1: 112, kind: 'dim', label: '26% BW' }, { t0: 112, t1: 198, kind: 'sym', label: 'RMSNorm tail' }],
          regs: 'Coarse stream dispatch misses first-wave bandwidth',
        },
        naive: {
          title: 'Naive CTA interleaving (POD-Attention) — L2 phase drift',
          sub: 'Unbounded CTA switching drifts GEMM wave phases apart, evicting shared tiles from L2 and triggering extra DRAM reads.',
          us: 192, speedup: '1.22×', zone: 'Amensalism',
          pt: [-5.0, 52],
          tensor: [{ t0: 0, t1: 164, kind: 'host', label: 'GEMM + L2 misses' }],
          dram: [{ t0: 0, t1: 192, kind: 'stall', label: '1.45× compound DRAM re-reads + 12-warp Norm' }],
          regs: 'Unbounded inter-CTA phase skew breaks L2 tile reuse',
        },
        lichen: {
          title: 'Lichen Holobiont — TMA circular SMEM + L2-bounded CTA waves',
          sub: 'TMA streams wide D=4096 rows into circular SMEM without register overhead while keeping GEMM tiles resident in L2.',
          us: 152, speedup: '1.54×', zone: 'Mutualism',
          pt: [3.8, 94],
          tensor: [{ t0: 0, t1: 147, kind: 'host', label: 'Gate-Up GEMM (L2 reuse preserved)' }],
          dram: [{ t0: 2, t1: 152, kind: 'sym', label: 'TMA circular SMEM hides 94% of RMSNorm' }],
          regs: 'Hopper TMA circular buffer + bounded phase skew → 1.54× speedup',
        },
      },
    },
  };

  let curWk = 'qwen';
  let curHMode = 'lichen';
  let holoRaf = null;

  function drawHoloDemo(animate = false) {
    const svg = $('#holoSvg');
    if (!svg) return;
    if (holoRaf) { cancelAnimationFrame(holoRaf); holoRaf = null; }

    const wk = HOLO_WORKLOADS[curWk];
    const cfg = wk.modes[curHMode];

    $('#hdTitle').textContent = cfg.title;
    $('#hdSub').textContent = cfg.sub;
    $('#hdSpeedup').textContent = cfg.speedup;
    $('#hdLatency').textContent = `${cfg.us} µs`;
    $('#hdZone').textContent = cfg.zone;
    $('#hdZone').style.color = curHMode === 'lichen' ? '#0d9488' : curHMode === 'seq' ? '#56545d' : '#b91c1c';
    $('#hdShapeNote').textContent = wk.shapeNote;

    $('#tabSeq').textContent = `${wk.modes.seq.us} µs`;
    $('#tabStream').textContent = `${wk.modes.stream.us} µs`;
    $('#tabNaive').textContent = `${wk.modes.naive.us} µs`;
    $('#tabLichen').textContent = `${wk.modes.lichen.us} µs`;

    svg.innerHTML = '';
    const defs = el('defs', {}, svg);
    const pat = el('pattern', { id: 'holoHatch', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    el('rect', { width: 6, height: 6, fill: '#fff1f2' }, pat);
    el('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: '#ef4444', 'stroke-width': 1.4, opacity: 0.65 }, pat);

    // ---------------- Left Half: 2D Ecological Symbiosis Map (x: 50..336, y: 28..270)
    const qx = 50, qy = 28, qw = 286, qh = 242;
    const QX = (gx) => qx + ((gx + 22) / 33) * qw; // [-22, +11]
    const QY = (ry) => qy + qh - ((ry + 36) / 154) * qh; // [-36, +118]
    const zx = QX(0), zy = QY(0);

    el('rect', { x: qx, y: qy, width: zx - qx, height: zy - qy, fill: '#fef2f2' }, svg);
    el('rect', { x: qx, y: zy, width: zx - qx, height: qy + qh - zy, fill: '#fee2e2' }, svg);
    el('rect', { x: zx, y: zy, width: qx + qw - zx, height: qy + qh - zy, fill: '#fff7ed' }, svg);
    el('rect', { x: zx, y: qy, width: qx + qw - zx, height: zy - qy, fill: '#ecfdf5' }, svg);
    el('rect', { x: qx, y: qy, width: qw, height: qh, rx: 5, fill: 'none', stroke: '#d7d2cc', 'stroke-width': 1.2 }, svg);

    el('line', { x1: zx, y1: qy, x2: zx, y2: qy + qh, stroke: '#9ca3af', 'stroke-dasharray': '3 3' }, svg);
    el('line', { x1: qx, y1: zy, x2: qx + qw, y2: zy, stroke: '#9ca3af', 'stroke-dasharray': '3 3' }, svg);

    const qTxt = (x, y, s, col, sz = 9.5, anchor = 'start', wt = 600) => {
      const t = el('text', { x, y, fill: col, 'text-anchor': anchor, 'font-family': 'IBM Plex Mono', 'font-size': sz, 'font-weight': wt }, svg);
      t.textContent = s;
    };
    qTxt(qx + 8, qy + 15, 'PARASITISM', '#b91c1c');
    qTxt(qx + 8, qy + qh - 8, 'COMPETITION', '#991b1b');
    qTxt(qx + qw - 8, qy + qh - 8, 'AMENSAL', '#c2410c', 9.5, 'end');
    qTxt(qx + qw - 8, qy + 15, 'MUTUAL', '#047857', 9.5, 'end');

    qTxt(qx + qw / 2, qy - 9, 'ECOLOGICAL SYMBIOSIS MAP', '#6f6c76', 10, 'middle');
    qTxt(qx + qw / 2, qy + qh + 20, 'Host GEMM delta (%)', '#6f6c76', 10, 'middle', 500);
    const yAx = el('text', { x: 15, y: qy + qh / 2, fill: '#6f6c76', 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono', 'font-size': 10, transform: `rotate(-90 15 ${qy + qh / 2})` }, svg);
    yAx.textContent = 'Symbiont hidden (%)';

    const dotMeta = [
      ['seq', 'Seq', '#78716c'],
      ['stream', 'Stream', '#3b74b8'],
      ['naive', 'Naive', '#8b5cf6'],
      ['lichen', 'Lichen', '#d9621c'],
    ];
    dotMeta.forEach(([k, lbl, col]) => {
      const m = wk.modes[k];
      const cx = QX(m.pt[0]), cy = QY(m.pt[1]);
      const act = k === curHMode;
      if (act) el('circle', { cx, cy, r: 10.5, fill: col, opacity: 0.2 }, svg);
      el('circle', { cx, cy, r: act ? 6.2 : 4.2, fill: col, stroke: '#fff', 'stroke-width': 1.5 }, svg);
      let lx = cx + 8, ly = cy + 3.5, anc = 'start';
      if (k === 'lichen') {
        lx = cx - 9; anc = 'end'; ly = cy + 4;
      } else if (k === 'seq') {
        lx = cx + 8; anc = 'start'; ly = cy - 4;
      } else if (k === 'naive' && m.pt[0] > -6) {
        lx = cx - 8; anc = 'end'; ly = m.pt[1] > 0 ? cy - 2 : cy + 3.5;
      } else if (k === 'stream' && curWk === 'video') {
        lx = cx + 8; anc = 'start'; ly = cy + 6;
      }
      qTxt(lx, ly, lbl, act ? '#18181b' : '#6f6c76', act ? 10.5 : 9.5, anc, act ? 700 : 500);
    });

    // ---------------- Right Half: SM Hardware Pipeline Timeline (x: 382..940)
    const tx = 488, ty = 34, tw = 446;
    const X = (u) => tx + (u / wk.maxUs) * tw;

    qTxt(tx + tw / 2, 19, 'SM HARDWARE PIPELINES (SHARED TIME SCALE)', '#6f6c76', 10, 'middle');

    const stepTick = wk.maxUs <= 180 ? 40 : wk.maxUs <= 280 ? 60 : 100;
    for (let u = 0; u <= wk.maxUs; u += stepTick) {
      el('line', { x1: X(u), y1: ty, x2: X(u), y2: 224, stroke: '#ebe6e0', 'stroke-dasharray': u === 0 ? '' : '3 3' }, svg);
      qTxt(X(u), 242, `${u}µs`, '#6f6c76', 10, 'middle', 400);
    }

    const clipPath = el('clipPath', { id: 'holoRevealClip' }, defs);
    const clipRect = el('rect', { x: tx, y: 26, width: tw + 8, height: 204 }, clipPath);

    const tracks = [
      { label: 'Tensor Cores', sub: 'WGMMA math', y: 46, h: 66, segs: cfg.tensor },
      { label: 'DRAM / L2 BW', sub: 'HBM stream', y: 136, h: 66, segs: cfg.dram },
    ];

    tracks.forEach((tr) => {
      const lt = el('text', { x: 374, y: tr.y + 28, fill: '#232328', 'font-family': 'Space Grotesk', 'font-size': 13, 'font-weight': 600 }, svg);
      lt.textContent = tr.label;
      qTxt(374, tr.y + 45, tr.sub, '#6f6c76', 10, 'start', 400);
      el('rect', { x: tx, y: tr.y, width: tw, height: tr.h, rx: 5, fill: '#f7f5f2', stroke: '#e6e0d9' }, svg);
    });

    const barsLayer = el('g', { 'clip-path': 'url(#holoRevealClip)' }, svg);
    tracks.forEach((tr) => {
      tr.segs.forEach((s) => {
        const sx = X(s.t0), sw = Math.max(3, X(s.t1) - X(s.t0));
        const g = el('g', {}, barsLayer);
        if (s.kind === 'stall') {
          el('rect', { x: sx, y: tr.y + 6, width: sw, height: tr.h - 12, rx: 4, fill: 'url(#holoHatch)', stroke: '#f87171' }, g);
        } else {
          const fill = s.kind === 'host' ? '#3b74b8' : s.kind === 'sym' ? '#0d9488' : '#cbd5e1';
          el('rect', { x: sx, y: tr.y + 6, width: sw, height: tr.h - 12, rx: 4, fill, stroke: '#fff', 'stroke-width': 0.8 }, g);
        }
        if (s.label && sw > 46) {
          const txtCol = s.kind === 'stall' ? '#b91c1c' : s.kind === 'dim' ? '#334155' : '#fff';
          qTxt(sx + sw / 2, tr.y + tr.h / 2 + 4, s.label, txtCol, sw > 150 ? 10.5 : 9.5, 'middle', 600);
          barsLayer.appendChild(svg.lastChild);
        }
      });
    });

    // Finish marker line
    const msG = el('g', {}, svg);
    const fx = X(cfg.us);
    el('line', { x1: fx, y1: 30, x2: fx, y2: 226, stroke: '#18181b', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, msG);
    const tagX = Math.min(tx + tw - 62, Math.max(tx, fx - 31));
    el('rect', { x: tagX, y: 24, width: 62, height: 18, rx: 9, fill: curHMode === 'lichen' ? '#d9621c' : '#18181b' }, msG);
    qTxt(tagX + 31, 36.5, `${cfg.us} µs`, '#fff', 10.2, 'middle', 600);

    // Bottom resource allocation callout strip inside right half
    el('rect', { x: 374, y: 260, width: 560, height: 42, rx: 6, fill: curHMode === 'lichen' ? '#f9eae0' : '#f4f4f5', stroke: curHMode === 'lichen' ? '#e7b696' : '#e4e4e7' }, svg);
    qTxt(654, 285, cfg.regs, curHMode === 'lichen' ? '#9a3412' : '#52525b', 10.5, 'middle', 600);

    if (animate && !SHOT) {
      const sweep = el('line', { x1: tx, y1: 32, x2: tx, y2: 224, stroke: '#d9621c', 'stroke-width': 2 }, svg);
      clipRect.setAttribute('width', '0');
      msG.style.opacity = '0';
      const dur = 580;
      const tStart = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - tStart) / dur);
        const curU = p * cfg.us;
        const curX = X(curU);
        sweep.setAttribute('x1', curX);
        sweep.setAttribute('x2', curX);
        clipRect.setAttribute('width', Math.max(0, curX - tx));
        if (p < 1) {
          holoRaf = requestAnimationFrame(step);
        } else {
          holoRaf = null;
          sweep.remove();
          clipRect.setAttribute('width', tw + 8);
          msG.style.opacity = '1';
        }
      };
      holoRaf = requestAnimationFrame(step);
    }
  }

  $$('#holoDemo .wk-pill').forEach((b) => b.addEventListener('click', () => {
    curWk = b.dataset.wk;
    $$('#holoDemo .wk-pill').forEach((x) => x.classList.toggle('active', x === b));
    drawHoloDemo(true);
  }));
  $$('#holoDemo .tab').forEach((b) => b.addEventListener('click', () => {
    curHMode = b.dataset.hmode;
    $$('#holoDemo .tab').forEach((x) => x.classList.toggle('active', x === b));
    drawHoloDemo(true);
  }));
  $('#hdReplay').addEventListener('click', () => drawHoloDemo(true));
  drawHoloDemo(false);

  // ------------------------------------------------------------ Section 04: Mechanisms Accordion & Inter-SM L2 Simulator
  const accItems = $$('#mechAcc .acc-item'), panes = $$('.preview-pane');
  accItems.forEach((it) => it.addEventListener('click', () => {
    accItems.forEach((x) => {
      x.classList.toggle('open', x === it);
      $('.acc-pm', x).textContent = x === it ? '−' : '+';
    });
    panes.forEach((p) => p.classList.toggle('show', p.dataset.pane === it.dataset.idx));
  }));

  const L2_MODES = {
    solo: {
      smRoles: ['H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'],
      skewPct: 18, winPct: 72,
      dramReads: '1.00× baseline', dramIdle: '49% DRAM BW left idle',
      ok: true,
      cap: 'Solo GEMM keeps peer CTAs tightly aligned in L2 (δ ≪ w), but leaves nearly half of HBM bandwidth unused.',
    },
    naive: {
      smRoles: ['H', 'S', 'H', 'S', 'S', 'H', 'S', 'H'],
      skewPct: 86, winPct: 44,
      dramReads: '1.53× DRAM re-reads!', dramIdle: 'L2 operand tiles evicted',
      ok: false,
      cap: 'Unbounded CTA interleaving drifts host wave phases apart while symbiont traffic shrinks w — compounding extra DRAM reads to 1.41–1.53×.',
    },
    lichen: {
      smRoles: ['H', 'H', 'S', 'H', 'H', 'S', 'H', 'H'],
      skewPct: 46, winPct: 62,
      dramReads: '1.001× GEMM time', dramIdle: '49% idle BW utilized ✓',
      ok: true,
      cap: 'Phase skew δ stays inside L2 residence window w — filling 49% of idle DRAM BW with just 0.1% median GEMM impact.',
    },
  };

  function drawL2(mode) {
    const svg = $('#l2Svg');
    if (!svg) return;
    const cfg = L2_MODES[mode];
    svg.innerHTML = '';

    const txt = (x, y, s, col = '#cbd5e1', sz = 11, anc = 'middle', mono = true, wt = 500) => {
      const t = el('text', { x, y, fill: col, 'text-anchor': anc, 'font-family': mono ? 'IBM Plex Mono' : 'Space Grotesk', 'font-size': sz, 'font-weight': wt }, svg);
      t.textContent = s;
    };

    txt(26, 22, '8-SM Wave Role Allocation (H = Host GEMM · S = Symbiont RowOp)', '#e2e8f0', 12.5, 'start', false, 600);
    cfg.smRoles.forEach((r, i) => {
      const x = 26 + i * 64.5;
      const isS = r === 'S';
      el('rect', {
        x, y: 34, width: 56, height: 48, rx: 6,
        fill: isS ? '#113332' : '#1b2a42',
        stroke: isS ? '#14b8a6' : '#4774a6', 'stroke-width': 1.5,
      }, svg);
      txt(x + 28, 55, `SM ${i}`, '#94a3b8', 9.5);
      txt(x + 28, 72, isS ? 'RowOp' : 'GEMM', isS ? '#5eead4' : '#bfdbfe', 10.5, 'middle', true, 700);
    });

    // Shared L2 Cache Residence Window Gauge
    txt(26, 114, 'Shared L2 Cache Residence Window (δ ≤ w)', '#e2e8f0', 12.5, 'start', false, 600);
    el('rect', { x: 26, y: 126, width: 508, height: 44, rx: 7, fill: '#171d29', stroke: '#334155' }, svg);

    const winW = (cfg.winPct / 100) * 488;
    el('rect', { x: 36, y: 134, width: winW, height: 28, rx: 5, fill: 'rgba(20, 184, 166, 0.18)', stroke: '#14b8a6', 'stroke-dasharray': '4 3' }, svg);
    txt(36 + winW - 8, 152, 'window w', '#5eead4', 10, 'end');

    const skewX = 36 + (cfg.skewPct / 100) * 488;
    el('line', { x1: skewX, y1: 122, x2: skewX, y2: 174, stroke: cfg.ok ? '#f59e0b' : '#f87171', 'stroke-width': 2.5 }, svg);
    el('rect', { x: skewX - 38, y: 176, width: 76, height: 18, rx: 9, fill: cfg.ok ? '#422006' : '#7f1d1d', stroke: cfg.ok ? '#f59e0b' : '#f87171' }, svg);
    txt(skewX, 188.5, cfg.ok ? 'skew δ ≤ w' : 'δ > w THRASH', '#fff', 9.5, 'middle', true, 600);

    // Bottom outcome boxes
    el('rect', { x: 26, y: 214, width: 244, height: 68, rx: 8, fill: '#1b2130', stroke: cfg.ok ? '#334155' : '#ef4444' }, svg);
    txt(148, 239, 'Host GEMM L2 / DRAM Traffic', '#94a3b8', 10.5);
    txt(148, 264, cfg.dramReads, cfg.ok ? '#f8fafc' : '#fca5a5', 14, 'middle', true, 700);

    el('rect', { x: 290, y: 214, width: 244, height: 68, rx: 8, fill: mode === 'lichen' ? '#241a14' : '#1b2130', stroke: mode === 'lichen' ? '#d9621c' : '#334155' }, svg);
    txt(412, 239, 'Complementary Bandwidth Use', '#94a3b8', 10.5);
    txt(412, 264, cfg.dramIdle, mode === 'lichen' ? '#fed7aa' : '#cbd5e1', 13, 'middle', true, 700);

    $('#l2Cap').textContent = cfg.cap;
  }
  $$('[data-l2]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-l2]').forEach((x) => x.classList.toggle('active', x === b));
    drawL2(b.dataset.l2);
  }));
  drawL2('lichen');

  // ------------------------------------------------------------ Section 06: Evidence (Evolving Infra 3-card layout)
  const EV_COL = {
    seq: '#d4d0ca', seqStroke: '#a8a29e',
    co: '#8b95a3', coStroke: '#64748b',
    lich: '#d9621c', lichStroke: '#b34d11',
  };

  function drawAnnotatedBars(svg, { groups, series, yMin = 0.8, yMax = 1.72, yTicks = [0.8, 1.0, 1.2, 1.4, 1.6], refOne = true, fmtVal, fmtTick, callout = null }) {
    if (!svg) return;
    svg.innerHTML = '';
    const W = 460, H = 250;
    const ox = 48, oy = 26, pw = W - ox - 14, ph = H - oy - 42;
    const Y = (v) => oy + ph - ((v - yMin) / (yMax - yMin)) * ph;

    const defs = el('defs', {}, svg);
    const mkId = `evArr_${svg.id}`;
    const mk = el('marker', { id: mkId, viewBox: '0 0 8 8', refX: 4, refY: 4, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M1 1 L7 4 L1 7 z', fill: EV_COL.lich }, mk);

    yTicks.forEach((tk) => {
      const y = Y(tk);
      if (tk > yMin) el('line', { x1: ox, y1: y, x2: ox + pw, y2: y, stroke: '#ece7e1', 'stroke-dasharray': '3 3' }, svg);
      const t = el('text', { x: ox - 8, y: y + 4, 'text-anchor': 'end', fill: '#6f6c76', 'font-family': 'IBM Plex Mono', 'font-size': 10.5 }, svg);
      t.textContent = fmtTick ? fmtTick(tk) : `${tk.toFixed(1)}×`;
    });

    if (refOne && yMin < 1.0 && yMax > 1.0) {
      el('line', { x1: ox, y1: Y(1.0), x2: ox + pw, y2: Y(1.0), stroke: '#78716c', 'stroke-width': 1.1, 'stroke-dasharray': '4 3' }, svg);
    }

    el('line', { x1: ox, y1: oy, x2: ox, y2: oy + ph, stroke: '#27272a', 'stroke-width': 1.2 }, svg);
    el('line', { x1: ox, y1: oy + ph, x2: ox + pw, y2: oy + ph, stroke: '#27272a', 'stroke-width': 1.2 }, svg);

    const nG = groups.length;
    const nS = series.length;
    const slotW = pw / nG;
    const gap = nG >= 5 ? 2.5 : nG === 4 ? 3.5 : 5;
    const barW = Math.min(30, (slotW * (nG >= 5 ? 0.82 : 0.75) - gap * (nS - 1)) / nS);
    const groupW = barW * nS + gap * (nS - 1);
    const valSz = nG >= 5 ? 9.2 : nG === 4 ? 9.8 : 10.8;

    const barMeta = [];
    groups.forEach((g, gi) => {
      const gx = ox + gi * slotW + (slotW - groupW) / 2;
      const gCenter = ox + gi * slotW + slotW / 2;
      const metas = [];
      g.values.forEach((v, si) => {
        const s = series[si];
        const x = gx + si * (barW + gap);
        const clamped = Math.max(yMin, v);
        const y = Y(clamped);
        const bh = Math.max(2, oy + ph - y);
        el('rect', { x, y, width: barW, height: bh, rx: 1.8, fill: s.fill, stroke: s.stroke, 'stroke-width': 0.9 }, svg);
        const valTxt = el('text', {
          x: x + barW / 2, y: y - 5, 'text-anchor': 'middle',
          fill: s.highlight ? EV_COL.lichStroke : '#3f3f46',
          'font-family': 'Space Grotesk', 'font-size': valSz,
          'font-weight': s.highlight ? 700 : 500,
        }, svg);
        valTxt.textContent = fmtVal(v);
        metas.push({ x, w: barW, cx: x + barW / 2, y, v });
      });
      barMeta.push(metas);

      g.label.split('\n').forEach((line, li) => {
        const xl = el('text', {
          x: gCenter, y: oy + ph + 16 + li * 12.5, 'text-anchor': 'middle',
          fill: li === 0 ? '#27272a' : '#6f6c76',
          'font-family': li === 0 ? 'Space Grotesk' : 'IBM Plex Mono',
          'font-size': nG >= 5 ? (li === 0 ? 10.5 : 9.2) : (li === 0 ? 11.2 : 9.8),
          'font-weight': li === 0 ? 600 : 400,
        }, svg);
        xl.textContent = line;
      });
    });

    if (callout && barMeta[callout.groupIdx]) {
      const grp = barMeta[callout.groupIdx];
      const mFrom = grp[callout.fromIdx], mTo = grp[callout.toIdx];
      const lo = Math.min(callout.fromIdx, callout.toIdx), hi = Math.max(callout.fromIdx, callout.toIdx);
      const topLabelY = Math.min(...grp.slice(lo, hi + 1).map((m) => m.y)) - 20;
      const bracketY = Math.max(18, topLabelY);
      const midX = (mFrom.cx + mTo.cx) / 2;

      el('line', { x1: mFrom.cx, y1: bracketY, x2: mTo.cx, y2: bracketY, stroke: EV_COL.lich, 'stroke-width': 1.35, 'stroke-dasharray': '3 2.5' }, svg);
      [mFrom, mTo].forEach((m) => {
        const tickEnd = m.y - 16;
        el('line', { x1: m.cx, y1: bracketY, x2: m.cx, y2: tickEnd > bracketY + 2 ? tickEnd : bracketY + 5, stroke: EV_COL.lich, 'stroke-width': 1.35 }, svg);
      });
      const ct = el('text', {
        x: midX, y: Math.max(13, bracketY - 5), 'text-anchor': 'middle',
        fill: EV_COL.lich, 'font-family': 'Space Grotesk', 'font-size': 13.5, 'font-weight': 700,
      }, svg);
      ct.textContent = callout.label;
    }
  }

  // Card 1: 3-tab whole-system evaluation
  const SERIES_DEFAULT = [
    { name: 'NanoFlow', fill: EV_COL.seq, stroke: EV_COL.seqStroke },
    { name: 'Best Static Fusion', fill: EV_COL.co, stroke: EV_COL.coStroke },
    { name: 'Lichen', fill: EV_COL.lich, stroke: EV_COL.lichStroke, highlight: true },
  ];

  function renderCard1(tab) {
    const svgL = $('#evChartL'), svgR = $('#evChartR');
    if (tab === 'e2e') {
      $('#evWholeMeta').textContent = '5 Unified Multimodal Models (4B–64B) · 8–32 H100 GPUs · Megatron-LM (normalized to 1.00× Sequential)';
      $('#evTitleL').textContent = 'Peak end-to-end training speedup';
      $('#evSubL').textContent = 'Speedup over Sequential (1.0×) · higher is better';
      $('#evTitleR').textContent = 'Mean speedup across all 5 (TP × CP) layouts';
      $('#evSubR').textContent = '5 parallel configs per model · higher is better';
      $('#evWholeLegend').innerHTML = '<span><i class="sw sw-seq"></i>NanoFlow (Stream)</span><span><i class="sw sw-co"></i>Best Static Fusion (POD / HFuse)</span><span><i class="sw sw-lich"></i>Lichen</span>';

      const shorts = ['Edge\n4B', 'Nano\n16B', 'UniVideo\n13B', 'QwenImg\n20B', 'Super\n64B'];
      drawAnnotatedBars(svgL, {
        groups: D.models.map((m, i) => ({
          label: shorts[i],
          values: [m.peak.NanoFlow, Math.max(m.peak['POD-Attention'], m.peak.HFuse), m.peak.Lichen],
        })),
        series: SERIES_DEFAULT,
        yMin: 0.85, yMax: 1.76, yTicks: [1.0, 1.2, 1.4, 1.6],
        fmtVal: (v) => v.toFixed(2),
        callout: { groupIdx: 3, fromIdx: 0, toIdx: 2, label: '1.53×' },
      });

      drawAnnotatedBars(svgR, {
        groups: D.models.map((m, i) => ({
          label: shorts[i],
          values: [m.mean.NanoFlow, Math.max(m.mean['POD-Attention'], m.mean.HFuse), m.mean.Lichen],
        })),
        series: SERIES_DEFAULT,
        yMin: 0.85, yMax: 1.68, yTicks: [1.0, 1.2, 1.4, 1.6],
        fmtVal: (v) => v.toFixed(2),
        callout: { groupIdx: 3, fromIdx: 1, toIdx: 2, label: '1.26× avg' },
      });

      $('#evWholeTake').innerHTML = 'Across all <b>25 model × parallelism layouts</b>, Lichen achieves <b>1.26× mean (up to 1.53×)</b> end-to-end speedup over Sequential and <b>1.18× mean (up to 1.41×)</b> over the strongest co-execution baseline — accelerating every layout while static baselines degrade below 1.0× in 6 of 25 runs.';
    } else if (tab === 'scaling') {
      $('#evWholeMeta').textContent = 'Isolated CUTLASS 4.5.2 holobiont benchmark · Gate-Up GEMM || RMSNorm across TP degrees and multimodal tasks';
      $('#evTitleL').textContent = 'Tensor-parallel scaling (TP = 1 → 8)';
      $('#evSubL').textContent = 'Speedup over Sequential · higher is better';
      $('#evTitleR').textContent = 'Multimodal task sweep (image → video)';
      $('#evSubR').textContent = 'Und. / Gen. token ratio · higher is better';
      $('#evWholeLegend').innerHTML = '<span><i class="sw sw-seq"></i>NanoFlow (Stream)</span><span><i class="sw sw-co"></i>POD-Attention (CTA)</span><span><i class="sw sw-lich"></i>Lichen</span>';

      drawAnnotatedBars(svgL, {
        groups: D.kernelScaling.tp.map((g) => ({ label: g.label, values: [g.NanoFlow, g['POD-Attention'], g.Lichen] })),
        series: SERIES_DEFAULT,
        yMin: 0.85, yMax: 1.76, yTicks: [1.0, 1.2, 1.4, 1.6],
        fmtVal: (v) => v.toFixed(2),
        callout: { groupIdx: 3, fromIdx: 0, toIdx: 2, label: '1.54×' },
      });

      drawAnnotatedBars(svgR, {
        groups: D.kernelScaling.tasks.map((g) => ({ label: g.label, values: [g.NanoFlow, g['POD-Attention'], g.Lichen] })),
        series: SERIES_DEFAULT,
        yMin: 0.85, yMax: 1.64, yTicks: [1.0, 1.2, 1.4, 1.6],
        fmtVal: (v) => v.toFixed(2),
        callout: { groupIdx: 3, fromIdx: 0, toIdx: 2, label: '1.39×' },
      });

      $('#evWholeTake').innerHTML = 'Speedup climbs from <b>1.17× (TP=1)</b> to <b>1.54× (TP=8)</b> as tensor parallelism shards GEMM weights to match row-operator duration, and rises from <b>1.09× (T2I)</b> to <b>1.39× (V2V-Edit)</b> as video tasks generate 12–22× more tokens than understanding streams.';
    } else {
      $('#evWholeMeta').textContent = 'AKO4ALL kernel-optimization harness · 90-minute / 300-call budget per holobiont · medians across 3 runs';
      $('#evTitleL').textContent = 'Kernel speedup vs. AI coding agents';
      $('#evSubL').textContent = 'Speedup over Sequential · higher is better';
      $('#evTitleR').textContent = 'Agent tuning wall-time cut with Lichen skill';
      $('#evSubR').textContent = 'Minutes to reach best kernel · lower is better';
      $('#evWholeLegend').innerHTML = '<span><i class="sw sw-seq"></i>Best Agent Alone</span><span><i class="sw sw-co"></i>Best Agent + Lichen Skill</span><span><i class="sw sw-lich"></i>Lichen Compiler (instant)</span>';

      drawAnnotatedBars(svgL, {
        groups: D.codingAgents.map((c) => {
          const bestBase = Math.max(...c.agents.map((a) => a.base));
          const bestSkill = Math.max(...c.agents.map((a) => a.skill));
          return { label: c.short.replace(' || ', '\n|| '), values: [bestBase, bestSkill, c.lichen] };
        }),
        series: SERIES_DEFAULT,
        yMin: 1.0, yMax: 1.56, yTicks: [1.0, 1.2, 1.4], refOne: false,
        fmtVal: (v) => `${v.toFixed(2)}×`,
        callout: { groupIdx: 2, fromIdx: 0, toIdx: 2, label: '1.42× ($0)' },
      });

      // Right chart: Codex / Claude tuning time (minutes) Alone vs With Lichen Skill vs Lichen (<0.1 min)
      drawAnnotatedBars(svgR, {
        groups: [
          { label: 'Codex\ndgrad || RoPE', values: [21.1, 8.6, 0.1] },
          { label: 'Claude\nproj || LN', values: [17.7, 12.1, 0.1] },
          { label: 'Codex\nwgrad || SwiGLU', values: [34.7, 9.7, 0.1] },
        ],
        series: [
          { name: 'Agent Alone', fill: EV_COL.seq, stroke: EV_COL.seqStroke },
          { name: 'Agent + Skill', fill: EV_COL.co, stroke: EV_COL.coStroke },
          { name: 'Lichen', fill: EV_COL.lich, stroke: EV_COL.lichStroke, highlight: true },
        ],
        yMin: 0, yMax: 44, yTicks: [0, 10, 20, 30, 40], refOne: false,
        fmtVal: (v) => (v < 0.5 ? '<1s' : `${v.toFixed(1)}m`),
        fmtTick: (v) => `${v}m`,
        callout: { groupIdx: 2, fromIdx: 0, toIdx: 1, label: '−72% time' },
      });

      $('#evWholeTake').innerHTML = 'Lichen outperforms 90-minute coding-agent runs (<b>Claude Code Opus 5.5</b>, <b>Codex GPT-6.1-sol</b>, <b>DeepSeek V4-Pro</b>) across every tested holobiont (<b>1.42×, 1.24×, 1.42×</b>), while distilling Lichen’s physics rules into an agent skill improves agent speedups in <b>8 of 9 cases</b> and cuts tuning time &amp; cost in every run.';
    }
  }

  $$('#evWhole .ev-tab').forEach((b) => b.addEventListener('click', () => {
    $$('#evWhole .ev-tab').forEach((x) => x.classList.toggle('active', x === b));
    renderCard1(b.dataset.evtab);
  }));
  renderCard1('e2e');

  // Populate Card 1 drawer tables (25-config summary + Coding Agents table)
  (() => {
    $('#e2eFullTable').innerHTML = `
      <thead>
        <tr>
          <th>Model (Arch · GPUs)</th>
          <th>Layouts<span>TP × CP</span></th>
          <th>NanoFlow<span>Peak / Mean</span></th>
          <th>POD-Attention<span>Peak / Mean</span></th>
          <th>HFuse<span>Peak / Mean</span></th>
          <th>Lichen<span>Peak / Mean</span></th>
        </tr>
      </thead>
      <tbody>
        ${D.models.map((m) => `
          <tr>
            <td><b>${m.name}</b> (${m.params} ${m.arch} · ${m.gpus} GPUs)</td>
            <td>${m.layouts.join(', ')}</td>
            <td>${m.peak.NanoFlow.toFixed(2)}× / ${m.mean.NanoFlow.toFixed(2)}×</td>
            <td>${m.peak['POD-Attention'].toFixed(2)}× / ${m.mean['POD-Attention'].toFixed(2)}×</td>
            <td class="${m.mean.HFuse < 1 ? 'slow' : ''}">${m.peak.HFuse.toFixed(2)}× / ${m.mean.HFuse.toFixed(2)}×</td>
            <td style="color:#b34d11;font-weight:700;background:#f9eae0">${m.peak.Lichen.toFixed(2)}× / ${m.mean.Lichen.toFixed(2)}×</td>
          </tr>`).join('')}
      </tbody>`;

    $('#agentFullTable').innerHTML = `
      <thead>
        <tr>
          <th>Agent / Compiler</th>
          <th>Speedup<span>w/o → w/ skill</span></th>
          <th>Search Time<span>min</span></th>
          <th>Output Tokens<span>k tok</span></th>
          <th>API Cost<span>USD</span></th>
        </tr>
      </thead>
      <tbody>
        ${D.codingAgents.map((c) => `
          <tr class="subhdr"><td colspan="5">${c.pair} &nbsp;·&nbsp; Lichen Compiler: ${c.lichen.toFixed(2)}× (instant · $0)</td></tr>
          ${c.agents.map((a) => `
            <tr>
              <td>${a.name}</td>
              <td>${a.base.toFixed(2)}× → <b>${a.skill.toFixed(2)}×</b></td>
              <td>${a.timeBase.toFixed(1)} → ${a.timeSkill.toFixed(1)}</td>
              <td>${a.tokBase.toFixed(1)}k → ${a.tokSkill.toFixed(1)}k</td>
              <td>$${a.costBase.toFixed(2)} → $${a.costSkill.toFixed(2)}</td>
            </tr>`).join('')}`).join('')}
      </tbody>`;
  })();

  // ------------------------------------------------------------ Card 2: 20-step workload shift replay
  (function initAdaptReplay() {
    const tr = D.adaptTrace;
    const total = tr.steps.length;
    let idx = 7; // Step 8 mixed regime on static load
    let playing = !SHOT;
    let timer = null;

    const btnToggle = $('#adaptToggle');
    const phaseBtns = $$('#evShift .rep-phase');
    const fill = $('#adaptFill');
    const lbl = $('#adaptStepLbl');
    const meters = $('#adaptMeters');

    const rows = [
      { key: 'CTA-only', label: 'CTA-only', color: '#a8a29e', ours: false },
      { key: 'Warp-only', label: 'Warp-only', color: '#8b95a3', ours: false },
      { key: 'Stream-only', label: 'Stream-only', color: '#64748b', ours: false },
      { key: 'Lichen', label: 'Lichen', color: EV_COL.lich, ours: true },
    ];

    const modeFull = { warp: 'Warp-specialized', cta: 'CTA-persistent', stream: 'Separate streams' };

    function renderStrip(elId, modeId, arr) {
      $(modeId).textContent = `Step ${idx + 1}: ${modeFull[arr[idx]]}`;
      $(elId).innerHTML = arr.map((m, i) => {
        const cls = m === 'warp' ? 'p-warp' : m === 'cta' ? 'p-cta' : 'p-stream';
        const state = i === idx ? ' cur' : i > idx ? ' future' : '';
        return `<div class="holo-cell ${cls}${state}" title="Step ${i + 1}: ${modeFull[m]}">${m[0].toUpperCase()}</div>`;
      }).join('');
    }

    function paint() {
      const phaseIdx = idx < 6 ? 0 : idx < 14 ? 1 : 2;
      const phaseNames = ['IMAGE EDITING', 'MIXED TASKS', 'LONG-VIDEO EDIT'];
      lbl.textContent = `STEP ${idx + 1} / ${total} · ${phaseNames[phaseIdx]} (${tr.undTokK[idx].toFixed(1)}K UND / ${tr.genTokK[idx].toFixed(1)}K GEN TOK)`;
      fill.style.width = `${((idx + 1) / total) * 100}%`;
      phaseBtns.forEach((b, bi) => b.classList.toggle('active', bi === phaseIdx));

      meters.innerHTML = rows.map((r) => {
        const v = tr.speedup[r.key][idx];
        const w = Math.max(8, Math.min(100, ((v - 0.85) / 0.75) * 100));
        return `
          <div class="cv-m-row ${r.ours ? 'ours' : ''}">
            <span class="cv-m-name">${r.label}</span>
            <div class="cv-m-track"><div class="cv-m-fill" style="width:${w.toFixed(1)}%;background:${r.color}"></div></div>
            <span class="cv-m-val">${v.toFixed(2)}×</span>
          </div>`;
      }).join('');

      renderStrip('#holoStripA', '#holoAMode', tr.choices.A);
      renderStrip('#holoStripB', '#holoBMode', tr.choices.B);
      renderStrip('#holoStripC', '#holoCMode', tr.choices.C);
      btnToggle.textContent = playing ? 'Pause' : 'Play';
    }

    function start() {
      if (timer) clearInterval(timer);
      playing = true;
      timer = setInterval(() => { idx = (idx + 1) % total; paint(); }, 580);
      paint();
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      playing = false;
      paint();
    }

    btnToggle.addEventListener('click', () => (playing ? stop() : start()));
    phaseBtns.forEach((b) => b.addEventListener('click', () => {
      idx = Number(b.dataset.start);
      paint();
    }));

    paint();
    if (!SHOT) start();
  })();

  // Card 2 Drawer: CPU Look-ahead Overhead & Cross-GPU Portability (A100 / B300)
  function drawPortDrawer(view) {
    const svg = $('#portSvg');
    if (!svg) return;
    svg.innerHTML = '';
    const ox = 52, oy = 18, pw = 468, ph = 174;

    if (view === 'overhead') {
      $('#portTitle').textContent = 'Per-iteration CPU decision time vs. GPU step time (log scale)';
      $('#portSub').textContent = 'Cosmos3-Edge (8 GPUs), Nano (16 GPUs), and Super (32 GPUs) across 15 TP×CP layouts';
      $('#portNote').textContent = 'Decision time (0.09–0.28 s) stays 8×–58× shorter than GPU iteration time (1.08–16.4 s) and runs in parallel on host CPUs via dataloader prefetching — adding 0 ms exposed overhead.';

      const iters = D.overhead.groups.flatMap((g) => g.iterSec);
      const decs = D.overhead.groups.flatMap((g) => g.decSec);
      const layouts = D.overhead.groups.flatMap((g) => g.layouts);
      const n = iters.length;
      const X = (i) => ox + (i / (n - 1)) * pw;
      const Y = (v) => {
        const lv = Math.log10(v); // range [-1.3, 1.4]
        return oy + ph - ((lv + 1.3) / 2.7) * ph;
      };

      [0.1, 1, 10].forEach((tk) => {
        el('line', { x1: ox, y1: Y(tk), x2: ox + pw, y2: Y(tk), stroke: '#ece7e1' }, svg);
        const t = el('text', { x: ox - 8, y: Y(tk) + 3.5, 'text-anchor': 'end', fill: '#6f6c76', 'font-family': 'IBM Plex Mono', 'font-size': 10 }, svg);
        t.textContent = `${tk}s`;
      });
      [5, 10].forEach((sp) => el('line', { x1: X(sp - 0.5), y1: oy, x2: X(sp - 0.5), y2: oy + ph, stroke: '#cbd5e1', 'stroke-dasharray': '3 3' }, svg));
      D.overhead.groups.forEach((g, gi) => {
        const cx = X(gi * 5 + 2);
        const t = el('text', { x: cx, y: oy + 12, 'text-anchor': 'middle', fill: '#52525b', 'font-family': 'Space Grotesk', 'font-size': 10.5, 'font-weight': 600 }, svg);
        t.textContent = g.label;
      });
      layouts.forEach((l, i) => {
        if (i % 2 === 0 || i === 14) {
          const t = el('text', { x: X(i), y: oy + ph + 15, 'text-anchor': 'middle', fill: '#6f6c76', 'font-family': 'IBM Plex Mono', 'font-size': 9.2 }, svg);
          t.textContent = l;
        }
      });

      const mkLine = (arr, col, dash = '') => {
        const pts = arr.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
        el('polyline', { points: pts, fill: 'none', stroke: col, 'stroke-width': 2.2, 'stroke-dasharray': dash }, svg);
        arr.forEach((v, i) => el('circle', { cx: X(i), cy: Y(v), r: 3, fill: '#fff', stroke: col, 'stroke-width': 1.7 }, svg));
      };
      mkLine(iters, '#1e3a5f');
      mkLine(decs, '#d9621c', '5 3');

      const badge = el('text', { x: ox + pw / 2, y: Y(0.7), 'text-anchor': 'middle', fill: '#0d9488', 'font-family': 'IBM Plex Mono', 'font-size': 10.5, 'font-weight': 600 }, svg);
      badge.textContent = '▲ GPU Iteration Time   |   ▼ Host CPU Decision Time (100% overlapped)';
    } else {
      const P = D.portability;
      $('#portTitle').textContent = 'Cross-GPU calibration accuracy on NVIDIA A100 & B300';
      $('#portSub').textContent = 'Initialized from H100 model + ~2 min hardware micro-probe, refined online during training';
      $('#portNote').textContent = 'Without online calibration, borrowed H100 constants reach 75–78% accuracy; online Bayesian updates lift unseen-shape accuracy to 86–95% and timed-shape accuracy to 95.8% (A100) and 96.4% (B300).';

      const n = P.shapes.length;
      const X = (i) => ox + (i / (n - 1)) * pw;
      const Y = (v) => oy + ph - ((v - 70) / 30) * ph;

      [70, 80, 90, 100].forEach((tk) => {
        el('line', { x1: ox, y1: Y(tk), x2: ox + pw, y2: Y(tk), stroke: '#ece7e1' }, svg);
        const t = el('text', { x: ox - 8, y: Y(tk) + 3.5, 'text-anchor': 'end', fill: '#6f6c76', 'font-family': 'IBM Plex Mono', 'font-size': 10 }, svg);
        t.textContent = `${tk}%`;
      });
      P.shapes.forEach((s, i) => {
        const t = el('text', { x: X(i), y: oy + ph + 16, 'text-anchor': 'middle', fill: '#6f6c76', 'font-family': 'IBM Plex Mono', 'font-size': 10 }, svg);
        t.textContent = s;
      });
      const xl = el('text', { x: ox + pw / 2, y: oy + ph + 32, 'text-anchor': 'middle', fill: '#6f6c76', 'font-family': 'IBM Plex Mono', 'font-size': 10 }, svg);
      xl.textContent = 'WORKLOAD SHAPES OBSERVED ONLINE';

      el('line', { x1: ox, y1: Y(76.6), x2: ox + pw, y2: Y(76.6), stroke: '#94a3b8', 'stroke-dasharray': '4 3', 'stroke-width': 1.5 }, svg);
      const mLbl = el('text', { x: ox + pw - 6, y: Y(76.6) - 6, 'text-anchor': 'end', fill: '#64748b', 'font-family': 'IBM Plex Mono', 'font-size': 9.8 }, svg);
      mLbl.textContent = 'Uncalibrated H100 prior (~76–77%)';

      [
        { arr: P.a100.before, col: '#3b74b8', dash: '4 3', label: 'A100 unseen shape' },
        { arr: P.a100.after, col: '#1e3a5f', dash: '', label: 'A100 calibrated (95.8%)' },
        { arr: P.b300.after, col: '#d9621c', dash: '', label: 'B300 calibrated (96.4%)' },
      ].forEach((s, si) => {
        const pts = s.arr.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
        el('polyline', { points: pts, fill: 'none', stroke: s.col, 'stroke-width': 2.3, 'stroke-dasharray': s.dash }, svg);
        s.arr.forEach((v, i) => el('circle', { cx: X(i), cy: Y(v), r: 3.2, fill: '#fff', stroke: s.col, 'stroke-width': 1.8 }, svg));
        const lx = ox + 10 + si * 158;
        el('line', { x1: lx, y1: oy + 8, x2: lx + 14, y2: oy + 8, stroke: s.col, 'stroke-width': 2.3, 'stroke-dasharray': s.dash }, svg);
        const lt = el('text', { x: lx + 18, y: oy + 12, fill: '#3f3f46', 'font-family': 'Space Grotesk', 'font-size': 10.5, 'font-weight': 600 }, svg);
        lt.textContent = s.label;
      });
    }
  }
  $$('#portTabs .m-tab').forEach((b) => b.addEventListener('click', () => {
    $$('#portTabs .m-tab').forEach((x) => x.classList.toggle('active', x === b));
    drawPortDrawer(b.dataset.pt);
  }));
  drawPortDrawer('overhead');

  // ------------------------------------------------------------ Card 3: Discovery Coverage & Attribution Bars
  (function renderCard3() {
    const svg = $('#evCovSvg');
    if (svg) {
      const ox = 46, oy = 18, pw = 398, ph = 182;
      const X = (p) => ox + (p / 100) * pw;
      const Y = (v) => oy + ph - ((v - 1.0) / 0.52) * ph;

      [1.0, 1.1, 1.2, 1.3, 1.4, 1.5].forEach((tk) => {
        if (tk > 1.0) el('line', { x1: ox, y1: Y(tk), x2: ox + pw, y2: Y(tk), stroke: '#ece7e1', 'stroke-dasharray': '3 3' }, svg);
        const t = el('text', { x: ox - 7, y: Y(tk) + 3.5, 'text-anchor': 'end', fill: '#6f6c76', 'font-family': 'IBM Plex Mono', 'font-size': 10 }, svg);
        t.textContent = `${tk.toFixed(1)}×`;
      });
      el('line', { x1: ox, y1: oy, x2: ox, y2: oy + ph, stroke: '#27272a', 'stroke-width': 1.2 }, svg);
      el('line', { x1: ox, y1: oy + ph, x2: ox + pw, y2: oy + ph, stroke: '#27272a', 'stroke-width': 1.2 }, svg);

      D.coverage.pct.forEach((p) => {
        const t = el('text', { x: X(p), y: oy + ph + 16, 'text-anchor': 'middle', fill: '#6f6c76', 'font-family': 'IBM Plex Mono', 'font-size': 10 }, svg);
        t.textContent = `${p}%`;
      });
      const xl = el('text', { x: ox + pw / 2, y: oy + ph + 32, 'text-anchor': 'middle', fill: '#6f6c76', 'font-family': 'IBM Plex Mono', 'font-size': 10 }, svg);
      xl.textContent = 'DISCOVERED HOLOBIONTS CO-EXECUTED (%)';

      const cols = {
        QwenImage: '#d9621c',
        'Cosmos3-Edge': '#1e3a5f',
        'Cosmos3-Nano': '#0d9488',
        UniVideo: '#7c5cc4',
        'Cosmos3-Super': '#94a3b8',
      };
      Object.entries(D.coverage.series).forEach(([name, arr]) => {
        const c = cols[name];
        const pts = arr.map((v, i) => `${X(D.coverage.pct[i]).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
        el('polyline', { points: pts, fill: 'none', stroke: c, 'stroke-width': name === 'QwenImage' ? 2.6 : 2.0 }, svg);
        arr.forEach((v, i) => el('circle', { cx: X(D.coverage.pct[i]), cy: Y(v), r: 3.2, fill: '#fff', stroke: c, 'stroke-width': 1.7 }, svg));
      });
    }

    const rows = [
      { label: 'Lichen · schedule + spare-register prefetch', val: 1.38, extra: '95 µs · +58% vs. naive', fill: EV_COL.lich, ours: true },
      { label: '+ Complementary SM wave scheduling only', val: 1.36, extra: '96 µs · L2 reuse preserved', fill: '#0d9488' },
      { label: 'Sequential execution (cuBLAS + TE)', val: 1.00, extra: '131 µs · baseline', fill: '#94a3b8' },
      { label: 'Naive CTA fusion (inflated 168-reg envelope)', val: 0.87, extra: '151 µs · 13% slower', fill: '#cbd5e1' },
    ];
    $('#attrNormBars').innerHTML = rows.map((r) => {
      const pct = (r.val / 1.42) * 100;
      return `
        <div class="norm-row ${r.ours ? 'ours' : ''}">
          <div class="norm-top">
            <span class="norm-label">${r.label}</span>
            <span class="norm-val">${r.val.toFixed(2)}× <small>${r.extra}</small></span>
          </div>
          <div class="norm-track"><div class="norm-fill" style="width:${pct.toFixed(1)}%;background:${r.fill}"></div></div>
        </div>`;
    }).join('');
  })();

  // ------------------------------------------------------------ Hidden-by-default 3-state Concurrency Granularity Explainer
  const granCtrl = (function initGranExplainer() {
    const card = $('#granExplainer');
    const svg = $('#granSvg');
    if (!card || !svg) return null;

    const MODES = [
      {
        title: 'Separate CUDA streams — tail-only overlap & DRAM contention',
        sub: 'Hardware dispatches Kernel B only after Kernel A releases SM slots in its final wave, contending for DRAM bandwidth.',
        badge: 'Tail overlap only · Host GEMM slowed',
        endT: 44, speedLbl: '1.04×',
      },
      {
        title: 'Naive static fusion — resource inflation or register spilling',
        sub: 'A uniform CTA or warp envelope either inflates Kernel B to 168 registers (cutting occupancy) or spills Kernel A registers.',
        badge: 'Occupancy collapse / spill · 0.87× slower',
        endT: 50, speedLbl: '0.87×',
      },
      {
        title: 'Adaptive holobiont — spare resources & dynamic warps',
        sub: 'Symbiont warps turn spare registers and TMA buffers into loads-in-flight while finished GEMM warps dynamically join the symbiont queue.',
        badge: 'Commensal / mutual speedup · 1.38×',
        endT: 32, speedLbl: '1.38×',
      },
    ];

    const openByParam = new URLSearchParams(location.search).get('grandemo') === '1';
    let modeIdx = 2;
    let autoCycle = !SHOT;
    let hovered = false;
    let visible = openByParam;
    let rafId = null;
    let holdTimer = null;

    const tabs = $$('.dp-tab', card);
    const autoBtn = $('#granAutoBtn');
    const closeBtn = $('#granCloseBtn');

    function syncAutoBtn() {
      if (!autoBtn) return;
      autoBtn.setAttribute('aria-pressed', String(autoCycle));
      autoBtn.textContent = autoCycle ? 'Auto' : 'Paused';
    }
    function stopTimers() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
    }

    const box = (p, x, y, w, h, rx, fill, stroke, dash = '') => el('rect', { x, y, width: w, height: h, rx, fill, stroke, 'stroke-width': 1.2, 'stroke-dasharray': dash }, p);
    const txt = (p, x, y, s, { sz = 10.5, wt = 600, fill = '#27272a', anc = 'middle', mono = true } = {}) => {
      const t = el('text', { x, y, fill, 'text-anchor': anc, 'font-family': mono ? 'IBM Plex Mono' : 'Space Grotesk', 'font-size': sz, 'font-weight': wt }, p);
      t.textContent = s;
      return t;
    };

    function renderGran(idx, animate = false) {
      stopTimers();
      modeIdx = idx;
      const cfg = MODES[idx];
      tabs.forEach((b) => b.classList.toggle('active', +b.dataset.gran === idx));
      $('#granTitle').textContent = cfg.title;
      $('#granSub').textContent = cfg.sub;
      $('#granBadge').textContent = cfg.badge;

      svg.innerHTML = '';
      const defs = el('defs', {}, svg);
      const pat = el('pattern', { id: 'granDot', width: 7, height: 7, patternUnits: 'userSpaceOnUse' }, defs);
      el('rect', { width: 7, height: 7, fill: '#fdf2f2' }, pat);
      el('circle', { cx: 3.5, cy: 3.5, r: 0.95, fill: '#dc827f' }, pat);

      el('line', { x1: 388, y1: 12, x2: 388, y2: 172, stroke: '#e6e0d9', 'stroke-dasharray': '3 3' }, svg);
      txt(svg, 196, 18, 'SM RESOURCE ENVELOPE (HOST A + SYMBIONT B)', { sz: 9.8, fill: '#6f6c76' });
      txt(svg, 652, 18, 'PIPELINE EXECUTION TIME (TENSOR + DRAM)', { sz: 9.8, fill: '#6f6c76' });

      if (idx === 0) {
        box(svg, 22, 30, 164, 62, 6, '#eef4fb', '#93c5fd');
        txt(svg, 104, 52, 'Stream 1 · Host GEMM', { sz: 10.5, fill: '#1e3a5f', mono: false });
        txt(svg, 104, 72, 'Occupies all SMs in Wave 0', { sz: 9.5, wt: 500, fill: '#475569' });

        box(svg, 202, 30, 164, 62, 6, '#f0fdfa', '#5eead4');
        txt(svg, 284, 52, 'Stream 2 · RowOp', { sz: 10.5, fill: '#0f766e', mono: false });
        txt(svg, 284, 72, 'Blocked until tail wave', { sz: 9.5, wt: 500, fill: '#475569' });

        box(svg, 22, 104, 344, 56, 6, 'url(#granDot)', '#dc827f', '4 3');
        txt(svg, 194, 127, 'Hardware stream dispatch: no first-wave co-location', { sz: 10.5, fill: '#991b1b', mono: false });
        txt(svg, 194, 145, 'Tail DRAM bursts collide with remaining GEMM tiles', { sz: 9.5, wt: 500, fill: '#b91c1c' });
      } else if (idx === 1) {
        box(svg, 22, 30, 344, 72, 6, 'url(#granDot)', '#dc827f', '4 3');
        txt(svg, 36, 49, 'Uniform Fused CTA / Warp Budget', { sz: 10.8, fill: '#991b1b', anc: 'start', mono: false });
        box(svg, 36, 58, 152, 32, 4, '#3b74b8', '#1e3a5f');
        txt(svg, 112, 78, 'GEMM (spills @ 128r)', { sz: 9.5, fill: '#fff' });
        box(svg, 198, 58, 154, 32, 4, '#0d9488', '#0f766e');
        txt(svg, 275, 78, 'RowOp (12 warps only)', { sz: 9.5, fill: '#fff' });

        box(svg, 22, 112, 344, 48, 6, '#f8fafc', '#cbd5e1');
        txt(svg, 194, 133, 'Fixed warp slots & inflated 168-reg CTA envelope', { sz: 10.5, fill: '#334155', mono: false });
        txt(svg, 194, 149, 'Completed warps sit stranded behind straggling operator', { sz: 9.5, wt: 500, fill: '#64748b' });
      } else {
        box(svg, 22, 30, 344, 74, 6, '#fffaf5', '#d9621c');
        txt(svg, 36, 49, 'Symbiotic Holobiont (Adaptive CTA / Warp)', { sz: 10.8, fill: '#b34d11', anc: 'start', mono: false });
        box(svg, 36, 58, 154, 34, 4, '#3b74b8', '#1e3a5f');
        txt(svg, 113, 79, 'Host GEMM (0% spill)', { sz: 9.5, fill: '#fff' });
        box(svg, 198, 58, 154, 34, 4, '#0d9488', '#0f766e');
        txt(svg, 275, 79, 'Prefetch + TMA SMEM', { sz: 9.5, fill: '#fff' });

        box(svg, 22, 114, 344, 46, 6, '#ecfdf5', '#34d399');
        txt(svg, 194, 134, 'Idle host warps switch to drain symbiont queue (3 → 11 warps)', { sz: 10.2, fill: '#065f46', mono: false });
        txt(svg, 194, 149, 'L2 phase skew bounded · 49% idle DRAM BW filled', { sz: 9.5, wt: 500, fill: '#047857' });
      }

      // Right timeline (0..52 scale)
      const ox = 414, oy = 36, pw = 484, ph = 112, maxT = 54;
      const X = (t) => ox + (t / maxT) * pw;
      for (let t = 0; t <= 50; t += 10) {
        el('line', { x1: X(t), y1: oy, x2: X(t), y2: oy + ph, stroke: t === 0 ? '#d7d2cc' : '#EFEAE4', 'stroke-dasharray': t === 0 ? '' : '3 3' }, svg);
      }
      el('line', { x1: ox, y1: oy + ph, x2: ox + pw, y2: oy + ph, stroke: '#d7d2cc' }, svg);
      el('line', { x1: X(45.5), y1: oy + 2, x2: X(45.5), y2: oy + ph, stroke: '#cbd5e1', 'stroke-dasharray': '2 3' }, svg);
      txt(svg, X(45.5), oy + ph + 14, 'sequential (1.00×)', { sz: 9.2, wt: 400, fill: '#8e8e98' });
      txt(svg, ox + pw / 2, oy + ph + 27, 'PAIR COMPLETION TIME (SAME GPU · SAME TENSOR SHAPES)', { sz: 9.5, wt: 500, fill: '#787882' });

      const granClip = el('clipPath', { id: 'granRevealClip' }, svg.querySelector('defs') || el('defs', {}, svg));
      const granClipRect = el('rect', { x: ox, y: oy - 4, width: pw + 8, height: ph + 8 }, granClip);

      const tracks = idx === 0
        ? [
            { y: oy + 10, h: 40, t0: 0, t1: 35, kind: 'host', lbl: 'Host GEMM (tail slowed)' },
            { y: oy + 60, h: 40, t0: 25, t1: 44, kind: 'sym', lbl: 'RowOp (tail)' },
          ]
        : idx === 1
        ? [
            { y: oy + 10, h: 40, t0: 0, t1: 38, kind: 'stall', lbl: 'GEMM contention / spill' },
            { y: oy + 60, h: 40, t0: 0, t1: 50, kind: 'stall', lbl: 'Inflated low-occupancy straggler' },
          ]
        : [
            { y: oy + 10, h: 40, t0: 0, t1: 31.5, kind: 'host', lbl: 'Host GEMM (full speed)' },
            { y: oy + 60, h: 40, t0: 1, t1: 32, kind: 'sym', lbl: 'Symbiont hidden concurrently' },
          ];

      const barsLayer = el('g', { 'clip-path': 'url(#granRevealClip)' }, svg);
      tracks.forEach((tr) => {
        const g = el('g', {}, barsLayer);
        const sx = X(tr.t0), sw = X(tr.t1) - sx;
        if (tr.kind === 'stall') {
          box(g, sx, tr.y, sw, tr.h, 4.5, 'url(#granDot)', '#dc827f', '4 3');
          txt(g, sx + sw / 2, tr.y + 24, tr.lbl, { sz: 10, fill: '#991b1b' });
        } else {
          box(g, sx, tr.y, sw, tr.h, 4.5, tr.kind === 'host' ? '#3b74b8' : '#0d9488', '#fff');
          txt(g, sx + sw / 2, tr.y + 24, tr.lbl, { sz: 10, fill: '#fff' });
        }
      });

      const msG = el('g', {}, svg);
      const fx = X(cfg.endT);
      el('line', { x1: fx, y1: oy - 2, x2: fx, y2: oy + ph + 4, stroke: '#18181b', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, msG);
      const tagX = Math.min(ox + pw - 56, Math.max(ox, fx - 28));
      box(msG, tagX, oy - 16, 56, 17, 8.5, idx === 2 ? '#d9621c' : '#18181b', idx === 2 ? '#d9621c' : '#18181b');
      txt(msG, tagX + 28, oy - 4, cfg.speedLbl, { sz: 10, fill: '#fff' });

      if (animate && !SHOT) {
        const sweep = el('line', { x1: ox, y1: oy, x2: ox, y2: oy + ph, stroke: '#d9621c', 'stroke-width': 2 }, svg);
        granClipRect.setAttribute('width', '0');
        msG.style.opacity = '0';
        const dur = 980, start = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const cur = p * cfg.endT;
          const curX = X(cur);
          sweep.setAttribute('x1', curX);
          sweep.setAttribute('x2', curX);
          granClipRect.setAttribute('width', Math.max(0, curX - ox));
          if (p < 1) rafId = requestAnimationFrame(step);
          else { rafId = null; sweep.remove(); granClipRect.setAttribute('width', pw + 8); msG.style.opacity = '1'; scheduleNext(); }
        };
        rafId = requestAnimationFrame(step);
      } else {
        scheduleNext();
      }
    }

    function scheduleNext() {
      if (holdTimer) clearTimeout(holdTimer);
      if (!autoCycle || hovered || !visible || SHOT) return;
      holdTimer = setTimeout(() => {
        if (!autoCycle || hovered || !visible) return;
        renderGran((modeIdx + 1) % MODES.length, true);
      }, 2400);
    }

    tabs.forEach((b) => b.addEventListener('click', () => {
      autoCycle = false; syncAutoBtn(); renderGran(+b.dataset.gran, true);
    }));
    if (autoBtn) autoBtn.addEventListener('click', () => {
      autoCycle = !autoCycle; syncAutoBtn();
      if (autoCycle) renderGran((modeIdx + 1) % MODES.length, true);
      else if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
    });

    function openGran() {
      card.hidden = false; visible = true; hovered = false; autoCycle = !SHOT;
      syncAutoBtn(); renderGran(0, !SHOT);
      requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        if (r.bottom > window.innerHeight - 20 || r.top < 76) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
    function closeGran() { stopTimers(); visible = false; card.hidden = true; }
    if (closeBtn) closeBtn.addEventListener('click', closeGran);

    card.addEventListener('mouseenter', () => { hovered = true; if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; } });
    card.addEventListener('mouseleave', () => { hovered = false; if (!card.hidden && autoCycle && !rafId) scheduleNext(); });

    card.hidden = !openByParam;
    syncAutoBtn();
    if (openByParam) renderGran(2, false);

    return { isOpen: () => !card.hidden, toggle: () => (card.hidden ? openGran() : closeGran()) };
  })();

  // ------------------------------------------------------------ Inline Technical Term Popovers
  (function initTermPopovers() {
    const TERMS = {
      umm: {
        title: 'Unified Multimodal Models (UMMs)',
        tag: 'Architecture',
        body: 'Single models that integrate multimodal understanding (MLLM / ViT reasoner) and visual generation (MMDiT / diffusion generator) via two parallel streams that synchronize at joint-attention layers.',
        ex: '<b>Understanding stream:</b> text &amp; visual reasoning<br><b>Generation stream:</b> image &amp; video latent denoising',
      },
      occupancy: {
        title: 'SM Warp Occupancy',
        tag: 'GPU execution',
        body: 'Ratio of active resident warps on a Streaming Multiprocessor (SM) to its hardware maximum (64 warps on Hopper). Heavy GEMM kernels consume 98–100% of registers, capping occupancy at 19–25%.',
        ex: '<b>High-register GEMM:</b> 12–16 / 64 warps (1 CTA/SM)<br><b>Lightweight RowOp:</b> up to 40+ warps standalone',
      },
      cta: {
        title: 'CTA vs. Warp Concurrency',
        tag: 'Granularity',
        body: 'CTA-parallel fusion assigns separate thread blocks (CTAs) to each operator within one launch; warp-parallel fusion places both operators inside the same CTA across distinct warp groups.',
        ex: '<b>CTA-parallel:</b> flexible SM ratio, shared max envelope<br><b>Warp-parallel:</b> guaranteed SM co-residency, split regs',
      },
      holobiont: {
        title: 'Kernel Holobiont',
        tag: 'Core abstraction',
        body: 'A first-class concurrent execution unit pairing a compute-dominant host kernel (e.g., GEMM) with a data-independent, memory-bound symbiont kernel (e.g., RMSNorm, RoPE, SwiGLU) plus its workload-adaptive schedule.',
        ex: '<b>Sequential / blind overlap:</b> idle pipes or contention<br><b>Holobiont:</b> complementary compute + memory symbiosis',
        hasDemo: true,
      },
      tma: {
        title: 'Hopper TMA Circular SMEM',
        tag: 'SM90 hardware',
        body: 'NVIDIA Tensor Memory Accelerator asynchronously copies wide tensor rows between global HBM and circular shared-memory (SMEM) buffers without consuming per-thread registers.',
        ex: 'Lets wide D=3072 symbiont rows keep bytes in flight at zero register cost',
      },
      warpspec: {
        title: 'Dynamic Warp Specialization',
        tag: 'Intra-SM control',
        body: 'Instead of locking warp groups to one operator until the entire CTA exits, warps finishing their GEMM tiles dynamically switch roles to help drain remaining rows from the symbiont queue.',
        ex: '<b>Static warp split:</b> finished warps wait on stragglers<br><b>Dynamic switch:</b> 3 &rarr; 11 warps cut tail time by 44%',
      },
      phaseskew: {
        title: 'Inter-CTA Phase Skew & L2 Window',
        tag: 'Cache hierarchy',
        body: 'Peer GEMM CTAs reuse shared weight/activation tiles in L2 only while their execution progress stays within the L2 residence window. Interleaving too many symbiont CTAs drifts waves apart and triggers DRAM re-reads.',
        ex: '<b>Unbounded drift:</b> 1.41–1.53&times; extra DRAM reads<br><b>Bounded skew (&delta; &le; w):</b> L2 tile hits preserved',
      },
      copyengine: {
        title: 'SM-Free Copy Engine vs. SM Collectives',
        tag: 'Cross-device',
        body: 'Hardware DMA engines transfer distributed tensors asynchronously without occupying GPU SMs, whereas NCCL/NVLS communication kernels borrow k SMs from active compute.',
        ex: '<b>Light compute (&lt;3K tok):</b> SM partitioning wins<br><b>Heavy compute (&ge;3K tok):</b> Copy Engine wins by 18%',
      },
      tpcp: {
        title: 'TP & CP Shape Reshaping',
        tag: 'Distributed training',
        body: 'Tensor Parallelism (TP) shards matrix weights across GPUs while leaving row-wise normalizations unsharded; Context Parallelism (CP) shards sequence length across both.',
        ex: 'Higher TP shrinks GEMM toward RowOp duration &rArr; larger co-execution speedup',
      },
      torchcompile: {
        title: 'Source-to-Source torch.compile Backend',
        tag: 'Compiler',
        body: 'Captures forward and backward FX graphs without model edits, reassembles primitive ops into typed operators, pairs holobionts via depth-first search, and dispatches precompiled CUTLASS kernels.',
        ex: 'Zero model code changes &middot; 100% rank consensus across multi-node Megatron-LM',
      },
    };

    const triggers = $$('.term[data-term]');
    if (!triggers.length) return;

    const pop = document.createElement('div');
    pop.id = 'termPopover';
    pop.className = 'term-pop';
    pop.setAttribute('role', 'tooltip');
    pop.hidden = true;
    document.body.appendChild(pop);

    let activeEl = null, pinned = false, hideTimer = null;
    const clearHide = () => { if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; } };

    function positionPop(target) {
      const r = target.getBoundingClientRect();
      const pw = pop.offsetWidth, ph = pop.offsetHeight;
      let left = Math.max(12, Math.min(window.innerWidth - pw - 12, r.left + r.width / 2 - pw / 2));
      let top = r.top - ph - 10;
      if (top < 78) top = r.bottom + 10;
      pop.style.left = `${Math.round(left)}px`;
      pop.style.top = `${Math.round(top)}px`;
    }

    function openPop(target, pin = false) {
      const info = TERMS[target.dataset.term];
      if (!info) return;
      clearHide();
      if (activeEl && activeEl !== target) activeEl.classList.remove('term-open');
      activeEl = target;
      pinned = pin;
      target.classList.add('term-open');
      target.setAttribute('aria-describedby', 'termPopover');

      const actionHtml = info.hasDemo && granCtrl
        ? `<div class="term-pop-actions"><button type="button" class="term-pop-btn" data-gran-toggle="1">${
            granCtrl.isOpen() ? 'Hide animated demo ×' : '▸ Animated demo · Concurrency Granularities'
          }</button></div>`
        : '';

      pop.innerHTML =
        `<div class="term-pop-head"><span class="term-pop-title">${info.title}</span><span class="term-pop-tag">${info.tag}</span></div>` +
        `<p class="term-pop-body">${info.body}</p>` +
        `<p class="term-pop-ex">${info.ex}</p>` +
        actionHtml;

      pop.hidden = false;
      pop.classList.remove('show');
      positionPop(target);
      requestAnimationFrame(() => pop.classList.add('show'));
    }

    function closePop(immediate = false) {
      clearHide();
      const doClose = () => {
        if (activeEl) {
          activeEl.classList.remove('term-open');
          activeEl.removeAttribute('aria-describedby');
          activeEl = null;
        }
        pinned = false;
        pop.classList.remove('show');
        pop.hidden = true;
      };
      if (immediate) doClose();
      else hideTimer = setTimeout(doClose, 220);
    }

    triggers.forEach((t) => {
      t.addEventListener('mouseenter', () => { if (!pinned || activeEl === t) openPop(t, pinned && activeEl === t); });
      t.addEventListener('mouseleave', () => { if (!pinned) closePop(false); });
      t.addEventListener('focus', () => openPop(t, false));
      t.addEventListener('blur', () => { if (!pinned) closePop(false); });
      t.addEventListener('click', (e) => {
        e.stopPropagation();
        if (pinned && activeEl === t) closePop(true);
        else openPop(t, true);
      });
      t.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault(); e.stopPropagation();
          if (pinned && activeEl === t) closePop(true);
          else openPop(t, true);
        }
      });
    });

    pop.addEventListener('mouseenter', clearHide);
    pop.addEventListener('mouseleave', () => { if (!pinned) closePop(false); });
    pop.addEventListener('click', (e) => {
      e.stopPropagation();
      if (e.target.closest('[data-gran-toggle]') && granCtrl) {
        closePop(true);
        granCtrl.toggle();
      }
    });

    document.addEventListener('click', () => { if (activeEl) closePop(true); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && activeEl) closePop(true); });
    window.addEventListener('scroll', () => { if (activeEl) closePop(true); }, { passive: true });
    window.addEventListener('resize', () => { if (activeEl) positionPop(activeEl); });
  })();

  // ------------------------------------------------------------ BibTeX copy
  $('#copyBib').addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText($('#bibText').textContent); e.target.textContent = 'Copied'; }
    catch { e.target.textContent = 'Select & copy'; }
    setTimeout(() => (e.target.textContent = 'Copy'), 1600);
  });
})();
