// Real measured experimental data for Lichen / Kernel Holobionts (H100, A100, B300).
window.LICHEN_DATA = {
  headline: {
    meanSpeedup: 1.26,
    peakSpeedup: 1.53,
    meanOverCoexec: 1.18,
    peakOverCoexec: 1.41,
    peakOverHfuse: 1.59,
    layerCoverage: [71, 90],
  },
  // 5 UMM architectures & end-to-end speedups across 5 (TP x CP) layouts each (25 configs total)
  models: [
    {
      key: 'edge',
      name: 'Cosmos3-Edge',
      short: 'Cosmos3-Edge',
      params: '4B',
      arch: 'MoT',
      streams: 'Reasoner / Generator',
      layers: 28,
      hidden: 2048,
      heads: '16 / 8',
      hw: '1 node · 8 H100s',
      gpus: 8,
      layouts: ['1×2', '2×2', '4×2', '1×4', '1×8'],
      speedups: {
        Sequential: [1.00, 1.00, 1.00, 1.00, 1.00],
        NanoFlow: [1.03, 1.08, 1.13, 1.05, 1.08],
        'POD-Attention': [1.04, 1.10, 1.14, 1.07, 1.12],
        HFuse: [1.02, 1.07, 1.16, 1.05, 1.09],
        Lichen: [1.16, 1.26, 1.37, 1.20, 1.29],
      },
      peakLayout: '4×2',
      peak: { NanoFlow: 1.13, 'POD-Attention': 1.14, HFuse: 1.16, Lichen: 1.37 },
      mean: { NanoFlow: 1.07, 'POD-Attention': 1.09, HFuse: 1.08, Lichen: 1.26 },
    },
    {
      key: 'nano',
      name: 'Cosmos3-Nano',
      short: 'Cosmos3-Nano',
      params: '16B',
      arch: 'MoT',
      streams: 'Reasoner / Generator',
      layers: 36,
      hidden: 4096,
      heads: '32 / 8',
      hw: '2 nodes · 16 H100s',
      gpus: 16,
      layouts: ['2×2', '4×2', '8×2', '2×4', '2×8'],
      speedups: {
        Sequential: [1.00, 1.00, 1.00, 1.00, 1.00],
        NanoFlow: [1.02, 1.10, 1.16, 1.03, 1.06],
        'POD-Attention': [0.97, 1.08, 1.18, 1.01, 1.05],
        HFuse: [0.95, 1.02, 0.94, 0.98, 1.01],
        Lichen: [1.12, 1.28, 1.50, 1.15, 1.21],
      },
      peakLayout: '8×2',
      peak: { NanoFlow: 1.16, 'POD-Attention': 1.18, HFuse: 0.94, Lichen: 1.50 },
      mean: { NanoFlow: 1.07, 'POD-Attention': 1.06, HFuse: 0.98, Lichen: 1.25 },
    },
    {
      key: 'univideo',
      name: 'UniVideo',
      short: 'UniVideo',
      params: '13B',
      arch: 'MMDiT',
      streams: 'MLLM / Video DiT',
      layers: 60,
      hidden: 3072,
      heads: '24 / 24',
      hw: '2 nodes · 16 H100s',
      gpus: 16,
      layouts: ['2×2', '4×2', '8×2', '2×4', '2×8'],
      speedups: {
        Sequential: [1.00, 1.00, 1.00, 1.00, 1.00],
        NanoFlow: [1.05, 1.07, 1.09, 1.07, 1.05],
        'POD-Attention': [1.04, 1.09, 1.12, 1.08, 1.06],
        HFuse: [1.03, 1.06, 1.04, 1.06, 1.04],
        Lichen: [1.20, 1.23, 1.30, 1.23, 1.20],
      },
      peakLayout: '8×2',
      peak: { NanoFlow: 1.09, 'POD-Attention': 1.12, HFuse: 1.04, Lichen: 1.30 },
      mean: { NanoFlow: 1.07, 'POD-Attention': 1.08, HFuse: 1.05, Lichen: 1.23 },
    },
    {
      key: 'qwen',
      name: 'QwenImage',
      short: 'QwenImage',
      params: '20B',
      arch: 'MMDiT',
      streams: 'Text / Image Latents',
      layers: 60,
      hidden: 3072,
      heads: '24 / 24',
      hw: '2 nodes · 16 H100s',
      gpus: 16,
      layouts: ['2×2', '4×2', '8×2', '2×4', '2×8'],
      speedups: {
        Sequential: [1.00, 1.00, 1.00, 1.00, 1.00],
        NanoFlow: [1.04, 1.08, 1.09, 1.09, 1.11],
        'POD-Attention': [1.02, 1.04, 1.13, 1.12, 1.14],
        HFuse: [1.03, 1.12, 1.15, 1.15, 1.17],
        Lichen: [1.23, 1.46, 1.53, 1.42, 1.45],
      },
      peakLayout: '8×2',
      peak: { NanoFlow: 1.09, 'POD-Attention': 1.13, HFuse: 1.15, Lichen: 1.53 },
      mean: { NanoFlow: 1.08, 'POD-Attention': 1.09, HFuse: 1.12, Lichen: 1.42 },
    },
    {
      key: 'super',
      name: 'Cosmos3-Super',
      short: 'Cosmos3-Super',
      params: '64B',
      arch: 'MoT',
      streams: 'Reasoner / Generator',
      layers: 64,
      hidden: 5120,
      heads: '64 / 8',
      hw: '4 nodes · 32 H100s',
      gpus: 32,
      layouts: ['2×2', '4×2', '8×2', '2×4', '2×8'],
      speedups: {
        Sequential: [1.00, 1.00, 1.00, 1.00, 1.00],
        NanoFlow: [0.93, 1.04, 1.11, 0.96, 0.98],
        'POD-Attention': [0.91, 1.05, 1.14, 0.95, 0.97],
        HFuse: [0.88, 0.99, 1.06, 0.92, 0.94],
        Lichen: [1.05, 1.22, 1.34, 1.13, 1.13],
      },
      peakLayout: '8×2',
      peak: { NanoFlow: 1.11, 'POD-Attention': 1.14, HFuse: 1.06, Lichen: 1.34 },
      mean: { NanoFlow: 1.00, 'POD-Attention': 1.00, HFuse: 0.96, Lichen: 1.17 },
    },
  ],

  // Kernel-level TP scaling & multimodal task sweeps (Holobiont A: gate_up GEMM || RMSNorm)
  kernelScaling: {
    tp: [
      { label: 'TP = 1\n24.6K cols', NanoFlow: 1.03, 'POD-Attention': 0.96, HFuse: 0.94, Lichen: 1.17 },
      { label: 'TP = 2\n12.3K cols', NanoFlow: 1.07, 'POD-Attention': 1.04, HFuse: 1.01, Lichen: 1.29 },
      { label: 'TP = 4\n6.1K cols', NanoFlow: 1.12, 'POD-Attention': 1.14, HFuse: 1.09, Lichen: 1.43 },
      { label: 'TP = 8\n3.1K cols', NanoFlow: 1.18, 'POD-Attention': 1.22, HFuse: 1.14, Lichen: 1.54 },
    ],
    tasks: [
      { label: 'T2I\n0.8K / 1.2K', NanoFlow: 1.01, 'POD-Attention': 0.98, HFuse: 1.03, Lichen: 1.09 },
      { label: 'I2I-Edit\n2.0K / 3.1K', NanoFlow: 1.03, 'POD-Attention': 1.01, HFuse: 1.06, Lichen: 1.13 },
      { label: 'T2V\n1.2K / 27K', NanoFlow: 1.09, 'POD-Attention': 1.14, HFuse: 1.05, Lichen: 1.28 },
      { label: 'V2V-Edit\n4.4K / 54K', NanoFlow: 1.13, 'POD-Attention': 1.21, HFuse: 1.07, Lichen: 1.39 },
    ],
  },

  // Coding-agent benchmark (AKO4ALL harness, 90-min / 300-call budget, medians of 3 runs)
  codingAgents: [
    {
      pair: 'dgrad GEMM ∥ RoPE bwd',
      short: 'dgrad ∥ RoPE',
      lichen: 1.42,
      agents: [
        { name: 'Claude Code (Opus 5.5)', base: 1.29, skill: 1.33, timeBase: 10.2, timeSkill: 8.6, tokBase: 64.7, tokSkill: 51.9, costBase: 3.25, costSkill: 2.48 },
        { name: 'Codex (GPT-6.1-sol)', base: 1.19, skill: 1.30, timeBase: 21.1, timeSkill: 8.6, tokBase: 11.6, tokSkill: 9.4, costBase: 0.96, costSkill: 0.73 },
        { name: 'DeepSeek (V4-Pro)', base: 1.19, skill: 1.28, timeBase: 8.2, timeSkill: 5.9, tokBase: 109.2, tokSkill: 44.5, costBase: 0.48, costSkill: 0.20 },
      ],
    },
    {
      pair: 'projection GEMM ∥ LayerNorm',
      short: 'proj ∥ LayerNorm',
      lichen: 1.24,
      agents: [
        { name: 'Claude Code (Opus 5.5)', base: 1.19, skill: 1.20, timeBase: 17.7, timeSkill: 12.1, tokBase: 68.3, tokSkill: 61.9, costBase: 3.10, costSkill: 3.02 },
        { name: 'Codex (GPT-6.1-sol)', base: 1.23, skill: 1.20, timeBase: 18.9, timeSkill: 15.4, tokBase: 85.0, tokSkill: 46.8, costBase: 2.41, costSkill: 1.20 },
        { name: 'DeepSeek (V4-Pro)', base: 1.05, skill: 1.14, timeBase: 13.4, timeSkill: 11.5, tokBase: 116.6, tokSkill: 91.7, costBase: 0.58, costSkill: 0.42 },
      ],
    },
    {
      pair: 'wgrad GEMM ∥ SwiGLU bwd',
      short: 'wgrad ∥ SwiGLU',
      lichen: 1.42,
      agents: [
        { name: 'Claude Code (Opus 5.5)', base: 1.30, skill: 1.32, timeBase: 17.1, timeSkill: 6.4, tokBase: 57.0, tokSkill: 29.6, costBase: 2.94, costSkill: 1.79 },
        { name: 'Codex (GPT-6.1-sol)', base: 1.27, skill: 1.30, timeBase: 34.7, timeSkill: 9.7, tokBase: 48.6, tokSkill: 13.7, costBase: 1.94, costSkill: 1.78 },
        { name: 'DeepSeek (V4-Pro)', base: 1.16, skill: 1.31, timeBase: 15.9, timeSkill: 6.6, tokBase: 111.6, tokSkill: 76.0, costBase: 0.55, costSkill: 0.34 },
      ],
    },
  ],

  // 20-step dynamic granularity trace across Image-Edit -> Mixed -> Long-Video regimes
  adaptTrace: {
    steps: Array.from({ length: 20 }, (_, i) => i + 1),
    // Token counts (thousands): understanding vs generation stream
    undTokK: [1.4, 1.8, 1.6, 2.1, 1.9, 1.7, 0.9, 2.4, 1.3, 3.1, 1.1, 2.8, 1.6, 2.2, 4.1, 5.2, 6.4, 4.8, 7.6, 8.9],
    genTokK: [14.2, 18.6, 15.8, 21.4, 19.2, 16.5, 4.2, 24.8, 8.6, 26.4, 5.1, 22.0, 11.4, 25.6, 38.4, 54.0, 76.2, 49.5, 88.4, 102.6],
    // Selected paradigms per step for Holobionts A, B, C: 'warp' | 'cta' | 'stream'
    choices: {
      A: ['warp', 'warp', 'warp', 'warp', 'warp', 'warp', 'stream', 'cta', 'warp', 'cta', 'stream', 'cta', 'warp', 'cta', 'cta', 'cta', 'cta', 'cta', 'cta', 'cta'],
      B: ['warp', 'warp', 'warp', 'cta', 'warp', 'warp', 'warp', 'cta', 'stream', 'cta', 'warp', 'cta', 'stream', 'cta', 'cta', 'stream', 'cta', 'cta', 'cta', 'cta'],
      C: ['warp', 'warp', 'warp', 'warp', 'warp', 'warp', 'stream', 'cta', 'warp', 'warp', 'stream', 'cta', 'warp', 'cta', 'cta', 'cta', 'cta', 'cta', 'cta', 'cta'],
    },
    // Step speedup over Sequential for Lichen vs locked single-granularity policies
    speedup: {
      Lichen:     [1.31, 1.34, 1.32, 1.36, 1.35, 1.33, 1.19, 1.38, 1.25, 1.41, 1.21, 1.37, 1.28, 1.39, 1.44, 1.48, 1.51, 1.46, 1.52, 1.54],
      'CTA-only': [1.05, 1.07, 1.06, 1.09, 1.08, 1.06, 0.96, 1.38, 1.02, 1.40, 0.98, 1.36, 1.07, 1.39, 1.44, 1.47, 1.51, 1.46, 1.52, 1.54],
      'Warp-only':[1.31, 1.34, 1.32, 1.35, 1.35, 1.33, 1.04, 1.12, 1.25, 1.10, 1.08, 1.13, 1.28, 1.11, 1.14, 1.13, 1.12, 1.14, 1.11, 1.10],
      'Stream-only':[1.08, 1.09, 1.08, 1.10, 1.09, 1.08, 1.19, 1.14, 1.12, 1.15, 1.21, 1.13, 1.11, 1.14, 1.16, 1.17, 1.18, 1.16, 1.18, 1.18],
    },
  },

  // Discovery coverage sweep (TP4 x CP2)
  coverage: {
    pct: [0, 25, 50, 75, 100],
    series: {
      QwenImage:     [1.00, 1.11, 1.23, 1.35, 1.46],
      'Cosmos3-Edge':[1.00, 1.08, 1.17, 1.26, 1.37],
      'Cosmos3-Nano':[1.00, 1.06, 1.13, 1.20, 1.28],
      UniVideo:      [1.00, 1.05, 1.11, 1.17, 1.23],
      'Cosmos3-Super':[1.00, 1.05, 1.10, 1.16, 1.22],
    },
  },

  // Cross-device communication co-scheduling (Cosmos3-Nano, 2 nodes, CP=2)
  commOverlap: [
    { tp: 'TP = 2', without: 1.113, full: 1.120, gain: '+0.6%' },
    { tp: 'TP = 4', without: 1.253, full: 1.280, gain: '+2.1%' },
    { tp: 'TP = 8', without: 1.409, full: 1.500, gain: '+6.1%' },
  ],

  // Per-iteration CPU decision time vs GPU step time (fully overlapped)
  overhead: {
    groups: [
      { label: 'Edge (8 GPUs)', layouts: ['1×2', '2×2', '4×2', '1×4', '1×8'], iterSec: [1.85, 1.42, 1.12, 1.38, 1.08], decSec: [0.16, 0.13, 0.10, 0.12, 0.09] },
      { label: 'Nano (16 GPUs)', layouts: ['2×2', '4×2', '8×2', '2×4', '2×8'], iterSec: [4.60, 3.35, 2.48, 3.20, 2.35], decSec: [0.21, 0.16, 0.12, 0.15, 0.11] },
      { label: 'Super (32 GPUs)', layouts: ['2×2', '4×2', '8×2', '2×4', '2×8'], iterSec: [16.4, 11.8, 8.70, 11.2, 8.10], decSec: [0.28, 0.22, 0.16, 0.20, 0.14] },
    ],
  },

  // Cross-GPU portability (H100 prior -> A100 & B300 online calibration)
  portability: {
    shapes: ['<10', '<30', '<100', '<300', '300+'],
    a100: { modelOnly: 76.0, before: [79.5, 84.0, 88.5, 91.5, 93.2], after: [83.5, 88.8, 92.4, 94.6, 95.8] },
    b300: { modelOnly: 77.2, before: [80.8, 85.4, 89.6, 92.8, 94.5], after: [84.6, 89.8, 93.4, 95.3, 96.4] },
  },
};
