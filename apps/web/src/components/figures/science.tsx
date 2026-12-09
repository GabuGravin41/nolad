import { Arrow, Box, Svg } from "./primitives";

export function VesuviusDepthInvariance() {
  const sx = 24;
  const sy = 54;
  return (
    <Svg
      id="vesuvius"
      width={720}
      height={240}
      label="Depth-invariant 3D-to-2D ink detection: a 16-slice micro-CT sub-volume is encoded by shared 3D blocks, collapsed along the depth axis with an amax reduction, and decoded by a 2D SegFormer head into a surface ink map."
    >
      {/* 3D sub-volume stack */}
      <text x={sx} y={24} className="dg-title">Micro-CT sub-volume</text>
      <text x={sx} y={40} className="dg-small">16–24 slices around sheet</text>
      {[3, 2, 1, 0].map((k) => (
        <rect
          key={k}
          x={sx + k * 9}
          y={sy + (3 - k) * 9}
          width={98}
          height={98}
          rx={4}
          className={k === 1 ? "dg-cell dg-cell-on" : "dg-grid-back"}
        />
      ))}
      {/* Warped ink stroke drifting in depth */}
      <path d="M48,130 Q74,104 106,118" className="dg-vessel dg-vessel-thin" />
      <text x={sx} y={196} className="dg-small">ink drifts across z-slices</text>
      <text x={sx} y={212} className="dg-faint">single 2D surface label</text>

      <Arrow fig="vesuvius" x1={156} y1={116} x2={192} y2={116} />

      <Box
        x={196}
        y={56}
        w={146}
        h={120}
        title="3D Encoder"
        lines={["shared weights across", "the depth axis z", "preserves local", "crack & ink texture"]}
      />

      <Arrow fig="vesuvius" x1={344} y1={116} x2={382} y2={116} />

      <Box
        x={386}
        y={56}
        w={136}
        h={120}
        title="Depth amax"
        tone="accent"
        lines={["max over z at each", "(x, y) position", "invariant to sheet", "depth shift"]}
      />

      <Arrow fig="vesuvius" x1={524} y1={116} x2={560} y2={116} />

      <Box
        x={564}
        y={56}
        w={140}
        h={120}
        title="2D Decoder"
        lines={["SegFormer / FPN", "spatial context", "over 2D feature map", "→ ink mask p(x, y)"]}
      />
    </Svg>
  );
}

export function ContrailsPixelShift() {
  const gx = 28;
  const gy = 68;
  const step = 30;
  return (
    <Svg
      id="contrails"
      width={720}
      height={265}
      label="Left: the 0.5-pixel alignment offset between the 256x256 GOES-16 grid and contrail annotation masks corrected via grid_sample. Right: the vit4 4-panel temporal tile stacking frames t=1..4 into a 1024x1024 input."
    >
      {/* Left panel: 0.5-pixel shift */}
      <text x={gx} y={24} className="dg-title">1 · Sub-pixel label alignment</text>
      <text x={gx} y={42} className="dg-small">mask shifted by +0.5 px on 256×256 grid</text>
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 5 }).map((__, c) => (
          <rect
            key={`${r}-${c}`}
            x={gx + c * step}
            y={gy + r * step}
            width={step}
            height={step}
            className="dg-cell"
          />
        )),
      )}
      {/* Shifted label overlay */}
      <rect
        x={gx + step + 15}
        y={gy + step + 15}
        width={step * 2}
        height={step}
        className="dg-cell-on"
        fillOpacity={0.75}
      />
      <line x1={gx + step} y1={gy + step} x2={gx + step + 15} y2={gy + step + 15} className="dg-link" />
      <text x={gx} y={208} className="dg-small">grid_sample(offset = 0.5 / 128)</text>
      <text x={gx} y={226} className="dg-faint">restores exact flip &amp; rotation symmetry</text>

      {/* Divider */}
      <line x1={264} y1={18} x2={264} y2={245} className="dg-guide" />

      {/* Right panel: 4-panel temporal vit4 */}
      <text x={290} y={24} className="dg-title">2 · Temporal 4-panel tiling (vit4)</text>
      <text x={290} y={42} className="dg-small">four 512×512 ash-RGB frames tiled into 1024×1024</text>

      <rect x={290} y={64} width={74} height={62} className="dg-cell" />
      <text x={327} y={99} className="dg-small" textAnchor="middle">t = 1</text>
      <rect x={366} y={64} width={74} height={62} className="dg-cell" />
      <text x={403} y={99} className="dg-small" textAnchor="middle">t = 2</text>
      <rect x={290} y={128} width={74} height={62} className="dg-cell" />
      <text x={327} y={163} className="dg-small" textAnchor="middle">t = 3</text>
      <rect x={366} y={128} width={74} height={62} className="dg-cell dg-cell-on" />
      <text x={403} y={163} className="dg-title" textAnchor="middle">t = 4</text>
      <text x={365} y={210} className="dg-small" textAnchor="middle">1024 × 1024 composite</text>
      <text x={365} y={228} className="dg-faint" textAnchor="middle">t = 4 is the labelled frame</text>

      <Arrow fig="contrails" x1={446} y1={126} x2={480} y2={126} />

      <Box
        x={484}
        y={64}
        w={218}
        h={126}
        title="MaxViT + asym_conv"
        tone="accent"
        lines={["global attention across all 4", "time steps in one pass", "stride-2 decoder → 512×512", "trained on soft label mean"]}
      />
    </Svg>
  );
}

export function IceCubeGeometry() {
  const ax = 30;
  const ay = 52;
  return (
    <Svg
      id="icecube"
      width={720}
      height={275}
      label="Schematic of the IceCube cubic-kilometre detector array from 1450 to 2450 m depth, showing the dust layer near 2000 m, denser DeepCore strings, a directional Cherenkov muon track, and the Minkowski causal attention bias."
    >
      <text x={ax} y={24} className="dg-title">South Pole ice array (5,160 DOMs, 86 strings)</text>
      <text x={ax} y={40} className="dg-small">depth 1,450 m – 2,450 m; dust layer ≈ 2,000 m</text>

      {/* Detector frame */}
      <rect x={ax} y={ay} width={250} height={170} rx={6} className="dg-box" />
      {/* Dust layer */}
      <rect x={ax + 1} y={ay + 82} width={248} height={26} className="dg-seg-a" />
      <text x={ax + 242} y={ay + 99} className="dg-faint" textAnchor="end">dust layer (~2000 m)</text>

      {/* Main strings */}
      {[32, 68, 104, 140, 176, 212].map((dx) => (
        <g key={dx}>
          <line x1={ax + dx} y1={ay + 12} x2={ax + dx} y2={ay + 158} className="dg-guide" />
          {[28, 56, 84, 114, 144].map((dy) => (
            <circle key={dy} cx={ax + dx} cy={ay + dy} r={2.4} className="dg-arrowhead" />
          ))}
        </g>
      ))}
      {/* DeepCore highlight */}
      <rect x={ax + 114} y={ay + 110} width={44} height={48} rx={4} className="dg-cell-on" fillOpacity={0.35} />
      <text x={ax + 136} y={ay + 167} className="dg-faint" textAnchor="middle">DeepCore</text>

      {/* Muon track & Cherenkov cone */}
      <line x1={ax + 24} y1={ay + 148} x2={ax + 216} y2={ay + 24} className="dg-vessel dg-vessel-thin" />
      <line x1={ax + 78} y1={ay + 112} x2={ax + 160} y2={ay + 36} className="dg-guide-solid" />
      <line x1={ax + 78} y1={ay + 112} x2={ax + 188} y2={ay + 74} className="dg-guide-solid" />
      <text x={ax + 38} y={ay + 26} className="dg-small">muon track + Cherenkov cone</text>

      <text x={ax} y={244} className="dg-small">pulse features: (x, y, z, t, charge q, auxiliary)</text>

      <Arrow fig="icecube" x1={288} y1={136} x2={326} y2={136} />

      <Box
        x={330}
        y={52}
        w={184}
        h={170}
        title="Graph + Attention"
        tone="accent"
        lines={["1st: EdgeConv (k=6 NN)", "  interleaved w/ Transformer", "2nd: Fourier pos. encoding", "  + Minkowski bias ds²:", "  c²Δt² − Δr² in blocks 1–4", "separates light from noise"]}
      />

      <Arrow fig="icecube" x1={518} y1={136} x2={550} y2={136} />

      <Box
        x={554}
        y={52}
        w={150}
        h={170}
        title="3D Direction Head"
        lines={["unit vector (nx, ny, nz)", "→ (azimuth, zenith)", "vMF + angle loss", "3-layer MLP stacker", "→ 0.960 rad MAE"]}
      />
    </Svg>
  );
}

export function ClimSimColumn() {
  const cx = 24;
  const cy = 54;
  return (
    <Svg
      id="climsim"
      width={720}
      height={255}
      label="Vertical atmospheric column architecture for ClimSim: 60 pressure levels with 9 profiles and 16 broadcast scalars pass through multi-scale normalisation and a 12-layer Squeezeformer to predict 6 tendency profiles and 8 surface fluxes."
    >
      <text x={cx} y={24} className="dg-title">Atmospheric column (60 vertical levels)</text>
      <text x={cx} y={40} className="dg-small">556 inputs: 9 profiles × 60 levels + 16 scalars</text>

      {/* Stacked atmospheric layers */}
      {[
        ["L0 · Stratosphere", "dg-seg-a"],
        ["L15 · Upper troposphere", "dg-seg-b"],
        ["L35 · Cloud / convection", "dg-cell-on"],
        ["L59 · Surface boundary", "dg-seg-c"],
      ].map(([label, cls], i) => (
        <g key={label}>
          <rect x={cx} y={cy + i * 36} width={164} height={32} rx={4} className={cls} />
          <text x={cx + 82} y={cy + i * 36 + 20} className="dg-small" textAnchor="middle">
            {label}
          </text>
        </g>
      ))}
      <text x={cx} y={218} className="dg-faint">scalars broadcast across all 60 levels</text>

      <Arrow fig="climsim" x1={194} y1={124} x2={228} y2={124} />

      <Box
        x={232}
        y={54}
        w={136}
        h={142}
        title="Dual Normalise"
        lines={["per-level z-score", "+ per-variable norm", "sqrt / log soft clip", "for extreme outliers", "concatenated channels"]}
      />

      <Arrow fig="climsim" x1={372} y1={124} x2={404} y2={124} />

      <Box
        x={408}
        y={54}
        w={144}
        h={142}
        title="12× Squeezeformer"
        tone="accent"
        lines={["sequence length 60", "dim 256 / 384 / 512", "conv + self-attention", "no dropout", "LR + HR (2:1 mix)"]}
      />

      <Arrow fig="climsim" x1={556} y1={124} x2={586} y2={124} />

      <Box
        x={590}
        y={54}
        w={118}
        h={142}
        title="SwiGLU Head"
        lines={["6 profiles × 60", "+ 8 surface fluxes", "MAE + confidence", "+ aux lat/lon", "R² = 0.79123"]}
      />
    </Svg>
  );
}

export function BiohubLineage() {
  const xs = [12, 192, 372, 552];
  return (
    <Svg
      id="biohub"
      width={720}
      height={235}
      label="Four-stage 4D zebrafish cell tracking pipeline: 3D U-Net with Cellpose flows finds cell centres, a 3-frame Soon Net detects divisions, LightGlue links cells across time, and graph assembly builds the lineage tree."
    >
      <Box
        x={xs[0]}
        y={24}
        w={154}
        h={136}
        title="1 · 3D Detection"
        lines={["3D U-Net backbone", "Cellpose flow vectors", "+ centre heatmaps", "locates every nucleus", "in 4D light-sheet"]}
      />
      <Box
        x={xs[1]}
        y={24}
        w={154}
        h={136}
        title="2 · Mitosis Detector"
        lines={["Soon Net (3 frames)", "t−1, t, t+1 crops", "flags dividing mothers", "before daughter split", "resolves branch points"]}
      />
      <Box
        x={xs[2]}
        y={24}
        w={154}
        h={136}
        title="3 · LightGlue Linker"
        tone="accent"
        lines={["cross-attention over", "candidate pairs t→t+1", "geometric + visual", "descriptor matching", "replaces heavy ILP"]}
      />
      <Box
        x={xs[3]}
        y={24}
        w={154}
        h={136}
        title="4 · Lineage Graph"
        lines={["1→1 continuation", "1→2 division edges", "sparse ground-truth", "compatible scoring", "tracks whole embryo"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="biohub" x1={xs[i] + 156} y1={92} x2={xs[i + 1] - 4} y2={92} />
      ))}

      {/* Bottom schematic lineage tree */}
      <text x={12} y={196} className="dg-small">Frame t−1</text>
      <circle cx={96} cy={192} r={5} className="dg-mark" />
      <line x1={102} y1={192} x2={222} y2={192} className="dg-link" />
      <circle cx={228} cy={192} r={6} className="dg-cell-on" />
      <text x={228} y={214} className="dg-faint" textAnchor="middle">mitosis (Soon Net)</text>
      <line x1={234} y1={190} x2={364} y2={176} className="dg-link" />
      <line x1={234} y1={194} x2={364} y2={208} className="dg-link" />
      <circle cx={370} cy={176} r={5} className="dg-mark" />
      <circle cx={370} cy={208} r={5} className="dg-mark" />
      <line x1={376} y1={176} x2={526} y2={176} className="dg-link" />
      <line x1={376} y1={208} x2={526} y2={208} className="dg-link" />
      <circle cx={532} cy={176} r={5} className="dg-mark" />
      <circle cx={532} cy={208} r={5} className="dg-mark" />
      <text x={556} y={196} className="dg-small">two tracked daughter cells</text>
    </Svg>
  );
}
