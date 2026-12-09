import { Arrow, Box, Svg } from "./primitives";

export function CmiSleepDetection() {
  const sx = 22;
  const sy = 152;
  // Staircase widths (in px from centre cx) for tolerances from 30 min down to 1 min
  const cx = 114;
  const steps = [
    { halfW: 88, h: 12 },
    { halfW: 68, h: 24 },
    { halfW: 50, h: 38 },
    { halfW: 34, h: 52 },
    { halfW: 20, h: 68 },
    { halfW: 10, h: 86 },
  ];
  return (
    <Svg
      id="cmi-sleep"
      width={720}
      height={252}
      label="Left: decaying soft target staircase around a sleep event, starting wide from ±30 min (0.1) to ±1 min (1.0) in epoch 1 and narrowing each epoch until only ±1 min remains. Right: Level 1 CNN-BiGRU-CNN (0.829 private) feeds Level 2 ±8 min peak windows and greedy expected-AP selection with tolerance discounting (0.852 private)."
    >
      {/* Left panel: Decaying soft target */}
      <text x={sx} y={24} className="dg-title">1 · Decaying soft target</text>
      <text x={sx} y={40} className="dg-small">staircase narrows by 1/E per epoch</text>

      {/* Baseline axis */}
      <line x1={sx} y1={sy} x2={sx + 184} y2={sy} className="dg-guide-solid" />
      <line x1={cx} y1={56} x2={cx} y2={sy + 4} className="dg-guide" />

      {/* Epoch 1 wide staircase */}
      {steps.map((s, i) => (
        <rect
          key={i}
          x={cx - s.halfW}
          y={sy - s.h}
          width={s.halfW * 2}
          height={s.h}
          className={i === steps.length - 1 ? "dg-cell-on" : "dg-seg-a"}
          fillOpacity={i === steps.length - 1 ? 0.9 : 0.45}
        />
      ))}
      <text x={cx} y={sy + 18} className="dg-small" textAnchor="middle">event (±1 min)</text>
      <text x={sx + 4} y={sy + 18} className="dg-faint">−30m</text>
      <text x={sx + 180} y={sy + 18} className="dg-faint" textAnchor="end">+30m</text>
      <text x={cx + 16} y={74} className="dg-faint">final epoch: 1.0</text>
      <text x={sx} y={206} className="dg-small">CV 0.7510 → 0.7699</text>
      <text x={sx} y={224} className="dg-faint">largest single level-1 gain</text>

      {/* Divider */}
      <line x1={222} y1={16} x2={222} y2={236} className="dg-guide" />

      {/* Right panel: Two-level + greedy selection */}
      <text x={240} y={24} className="dg-title">2 · Two-level pipeline &amp; greedy expected-AP selection</text>
      <text x={240} y={40} className="dg-small">metric averages AP over 10 tolerances (1 to 30 min)</text>

      <Box
        x={240}
        y={56}
        w={144}
        h={126}
        title="Level 1 (5 s)"
        lines={["SEScale + Conv1d", "8× residual BiGRU", "+ minute embed", "non-wear zeroed", "private: 0.829"]}
      />
      <Arrow fig="cmi-sleep" x1={386} y1={119} x2={412} y2={119} />

      <Box
        x={416}
        y={56}
        w={136}
        h={126}
        title="Level 2 (1 min)"
        lines={["peaks ±8 min", "(98.45% recall)", "LGBM, CatBoost,", "small seq models", "→ calibrated q_m"]}
      />
      <Arrow fig="cmi-sleep" x1={554} y1={119} x2={578} y2={119} />

      <Box
        x={582}
        y={56}
        w={128}
        h={126}
        title="Greedy AP"
        tone="accent"
        lines={["pick max Σ v_w(t)", "at :15 / :45 s", "zero q_m inside", "matched window w", "private: 0.852"]}
      />

      <rect x={240} y={200} width={470} height={26} rx={4} className="dg-seg-b" />
      <text x={475} y={217} className="dg-small" textAnchor="middle">
        Level 2 + greedy tolerance discounting raised private AP by +0.023 (0.829 → 0.852)
      </text>
    </Svg>
  );
}

export function AslSqueezeformer() {
  const xs = [12, 186, 368, 550];
  return (
    <Svg
      id="asl-sf"
      width={720}
      height={252}
      label="Winning ASL fingerspelling architecture within the 40 MB TFLite CPU limit: 130 MediaPipe landmarks enter a two-branch 2D convolutional extractor (208 + 208 dims), a Squeezeformer encoder with rotary position embeddings and no temporal downsampling, a two-layer causal transformer decoder with a reversed auxiliary decoder in training, and a confidence head with fallback string."
    >
      <Box
        x={xs[0]}
        y={22}
        w={150}
        h={142}
        title="130 Landmarks"
        lines={["42 hands (21 × 2)", "12 arm pose", "76 lips/nose/eyes", "normalised (x, y, z)", "≤384 frames (train)"]}
      />
      <Box
        x={xs[1]}
        y={22}
        w={156}
        h={142}
        title="2-Branch 2D Conv"
        lines={["branch A: all 130", "  → 208 dim/frame", "branch B: 4 groups", "  4 × 52 = 208 dim", "masked for padding"]}
      />
      <Box
        x={xs[2]}
        y={22}
        w={156}
        h={142}
        title="RoPE Squeezeformer"
        tone="accent"
        lines={["self-attn + DWConv", "no downsampling", "RoPE: 3× faster", "  TFLite, −20% params", "FP16 from start"]}
      />
      <Box
        x={xs[3]}
        y={22}
        w={158}
        h={142}
        title="2-Layer Decoder"
        tone="accent"
        lines={["causal char-by-char", "KV-cached + early stop", "train: reversed aux", "confidence < 0.15 →", "fallback string"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="asl-sf" x1={xs[i] + (i === 0 ? 152 : 158)} y1={93} x2={xs[i + 1] - 4} y2={93} />
      ))}

      {/* Bottom TFLite budget & step-wise ensemble bar */}
      <text x={12} y={196} className="dg-title">Two-seed TFLite FP16 ensemble (39,988 KB / 40 MB limit, CPU ≤ 5 h)</text>
      <rect x={12} y={208} width={290} height={24} className="dg-seg dg-seg-a" />
      <rect x={302} y={208} width={250} height={24} className="dg-seg dg-seg-b" />
      <rect x={552} y={208} width={156} height={24} className="dg-cell-on" />
      <text x={157} y={224} className="dg-small" textAnchor="middle">step-wise logit average (2 seeds)</text>
      <text x={427} y={224} className="dg-small" textAnchor="middle">finger/face dropout + CutMix</text>
      <text x={630} y={224} className="dg-small" textAnchor="middle">12 KB under cap</text>
    </Svg>
  );
}

export function Aimo2Pipeline() {
  return (
    <Svg
      id="aimo2"
      width={720}
      height={294}
      label="NemoSkills AIMO-2 pipeline: Qwen2.5-14B fine-tuned on 2.2M verified DeepSeek-R1 chain-of-thought traces is linearly merged (0.3 CoT + 0.7 TIR) with a 15K tool-integrated reasoning model, raising Comp-Math-24-25 maj@16 to 69.1 while shortening outputs, then served in FP8 with ReDrafter speculative decoding (554 tok/s) across 12 parallel samples with early stopping to score 34/50."
    >
      {/* Top row: Training & Linear Weight Merge */}
      <text x={14} y={20} className="dg-title">1 · Rejection-sampled fine-tuning &amp; linear weight merge (Qwen2.5-14B, RoPE base 500k)</text>

      <Box
        x={14}
        y={32}
        w={196}
        h={90}
        title="CoT SFT (weight 0.3)"
        lines={["2.2M DeepSeek-R1 traces", "Comp-Math maj@16: 62.9", "mean 11,203 tok, 0 calls"]}
      />
      <Box
        x={236}
        y={32}
        w={196}
        h={90}
        title="TIR SFT (weight 0.7)"
        lines={["15K bootstrapped code traces", "Comp-Math maj@16: 66.8", "mean 15,834 tok, 2.73 calls"]}
      />
      <Arrow fig="aimo2" x1={212} y1={77} x2={232} y2={77} />
      <Arrow fig="aimo2" x1={434} y1={77} x2={468} y2={77} />

      <Box
        x={472}
        y={32}
        w={234}
        h={90}
        title="Merged: 0.3 CoT + 0.7 TIR"
        tone="accent"
        lines={["Comp-Math maj@16: 69.1 (+2.3)", "shorter: 12,489 tok (−3,345)", "selective code: 0.85 calls"]}
      />

      {/* Divider */}
      <line x1={14} y1={138} x2={706} y2={138} className="dg-guide" />

      {/* Bottom row: Inference & Time-Budget Control */}
      <text x={14} y={160} className="dg-title">2 · Time-constrained serving (50 hidden problems in 5 h, one at a time)</text>

      <Box
        x={14}
        y={172}
        w={188}
        h={108}
        title="FP8 + ReDrafter"
        lines={["TensorRT-LLM engine", "3-token draft (~65% acc.)", "210 → 554 tok/s (1.8×)", "50 problems: 2 h → 1 h"]}
      />
      <Arrow fig="aimo2" x1={204} y1={226} x2={230} y2={226} />

      <Box
        x={234}
        y={172}
        w={222}
        h={108}
        title="12 Samples + Python"
        tone="accent"
        lines={["in-flight batching + sandbox", "base 350 s + 210 s buffer", "stop early: 4 of 5 agree", "or 10 of 12 complete"]}
      />
      <Arrow fig="aimo2" x1={458} y1={226} x2={484} y2={226} />

      <Box
        x={488}
        y={172}
        w={218}
        h={108}
        title="Majority Vote (0–999)"
        lines={["self-consistency across runs", "private score: 34 / 50", "(binomial SD ≈ 3.3)", "open weights on HF"]}
      />
    </Svg>
  );
}

export function Cafa5OntologyEnsemble() {
  return (
    <Svg
      id="cafa5"
      width={720}
      height={264}
      label="Left: Gene Ontology DAG with true-path upward propagation from specific terms (high information accretion) to the root (ia = 0), enforcing child scores at most parent scores. Right: GOCurator combines sequence, homology, structure, interaction network, and literature predictors through a species-aware learning-to-rank model to score 0.61623 private Fmax."
    >
      {/* Left panel: Gene Ontology DAG */}
      <text x={16} y={24} className="dg-title">1 · Gene Ontology DAG</text>
      <text x={16} y={40} className="dg-small">true-path rule &amp; IA weights</text>

      {/* DAG Nodes */}
      <rect x={54} y={54} width={118} height={30} rx={6} className="dg-box" />
      <text x={113} y={73} className="dg-small" textAnchor="middle">Root (ia = 0)</text>

      <rect x={16} y={114} width={92} height={30} rx={6} className="dg-seg-a" />
      <text x={62} y={133} className="dg-small" textAnchor="middle">Parent A</text>

      <rect x={118} y={114} width={92} height={30} rx={6} className="dg-seg-a" />
      <text x={164} y={133} className="dg-small" textAnchor="middle">Parent B</text>

      <rect x={44} y={176} width={138} height={34} rx={6} className="dg-cell-on" />
      <text x={113} y={197} className="dg-title" textAnchor="middle">Specific term f</text>

      {/* Upward propagation arrows */}
      <Arrow fig="cafa5" x1={90} y1={174} x2={68} y2={147} />
      <Arrow fig="cafa5" x1={136} y1={174} x2={158} y2={147} />
      <Arrow fig="cafa5" x1={68} y1={112} x2={96} y2={87} />
      <Arrow fig="cafa5" x1={158} y1={112} x2={130} y2={87} />

      <text x={16} y={232} className="dg-small">ia(f) = −log₂ P(f | Pa(f))</text>
      <text x={16} y={248} className="dg-faint">s(f) ≤ s(parent) consistency</text>

      {/* Divider */}
      <line x1={226} y1={16} x2={226} y2={250} className="dg-guide" />

      {/* Right panel: GOCurator multi-source fusion */}
      <text x={244} y={24} className="dg-title">2 · GOCurator multi-source fusion (1st place)</text>
      <text x={244} y={40} className="dg-small">each component scores candidate (protein, GO term) pairs</text>

      <Box x={244} y={54} w={180} h={42} title="LR-ESM &amp; BLAST" lines={[]} />
      <text x={256} y={89} className="dg-faint">ESM-1b + homology + InterPro</text>

      <Box x={244} y={104} w={180} h={42} title="FoldSeek-KNN" lines={[]} />
      <text x={256} y={139} className="dg-faint">predicted 3D neighbours</text>

      <Box x={244} y={154} w={180} h={42} title="STRING Net-KNN" lines={[]} />
      <text x={256} y={189} className="dg-faint">interactions (top 15 species)</text>

      <Box x={244} y={204} w={180} h={44} title="PubMed &amp; GOXML" lines={[]} />
      <text x={256} y={239} className="dg-faint">LR-MEM, GORetrieval (BERT)</text>

      <Arrow fig="cafa5" x1={426} y1={75} x2={460} y2={132} />
      <Arrow fig="cafa5" x1={426} y1={125} x2={460} y2={144} />
      <Arrow fig="cafa5" x1={426} y1={175} x2={460} y2={156} />
      <Arrow fig="cafa5" x1={426} y1={226} x2={460} y2={168} />

      <Box
        x={464}
        y={68}
        w={242}
        h={168}
        title="Learning-to-Rank Meta"
        tone="accent"
        lines={["combines ~12 component scores", "+ 20-species one-hot vector", "weights shared across all GO", "terms (helps rare functions)", "validated on test species mix", "private Fmax: 0.61623", "(2nd: ProtT5 + py-boost + GCN)"]}
      />
    </Svg>
  );
}

export function BelkaSmilesStages() {
  return (
    <Svg
      id="belka"
      width={720}
      height={262}
      label="Left: combinatorial BELKA triazine-core library (BB1 x BB2 x BB3 = 98.4M molecules) split by holding out 3% of building blocks (~9M validation molecules). Right: 3-stage training of a compact 4-layer d=32 SMILES transformer from masked language modelling to 2048-bit ECFP prediction to masked binary focal loss on BRD4, HSA, and sEH."
    >
      {/* Left panel: Triazine core & block split */}
      <text x={16} y={24} className="dg-title">1 · Combinatorial DEL split</text>
      <text x={16} y={40} className="dg-small">3 building-block pools on triazine core</text>

      {/* Hexagon triazine core */}
      <polygon
        points="110,96 138,112 138,144 110,160 82,144 82,112"
        className="dg-seg-b"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <text x={110} y={132} className="dg-small" textAnchor="middle">core</text>

      {/* Three building blocks */}
      <line x1={110} y1={96} x2={110} y2={76} className="dg-link" />
      <rect x={72} y={52} width={76} height={24} rx={5} className="dg-box" />
      <text x={110} y={68} className="dg-small" textAnchor="middle">BB₁</text>

      <line x1={82} y1={144} x2={60} y2={156} className="dg-link" />
      <rect x={16} y={154} width={72} height={24} rx={5} className="dg-box" />
      <text x={52} y={170} className="dg-small" textAnchor="middle">BB₂</text>

      <line x1={138} y1={144} x2={160} y2={156} className="dg-link" />
      <rect x={132} y={154} width={76} height={24} rx={5} className="dg-cell-on" />
      <text x={170} y={170} className="dg-small" textAnchor="middle">BB₃ (held)</text>

      <text x={16} y={204} className="dg-small">hold out 3% of blocks:</text>
      <text x={16} y={222} className="dg-small">1 − 0.97³ = 8.7% → ~9M val</text>
      <text x={16} y={240} className="dg-faint">mirrors unseen-block private test</text>

      {/* Divider */}
      <line x1={222} y1={16} x2={222} y2={248} className="dg-guide" />

      {/* Right panel: 3-stage SMILES transformer */}
      <text x={240} y={24} className="dg-title">2 · 4-layer d=32 SMILES transformer (43 tokens)</text>
      <text x={240} y={40} className="dg-small">8 heads, trained from scratch on one A100</text>

      <Box
        x={240}
        y={56}
        w={142}
        h={136}
        title="Stage 1 · MLM"
        lines={["train + test + ext", "15% mask (80/10/10)", "focal cross-entropy", "~20 passes over", "~100M molecules"]}
      />
      <Arrow fig="belka" x1={384} y1={124} x2={410} y2={124} />

      <Box
        x={414}
        y={56}
        w={136}
        h={136}
        title="Stage 2 · ECFP"
        tone="accent"
        lines={["frozen embeddings", "predict 2048-bit", "chiral fingerprints", "forces graph-level", "substructures"]}
      />
      <Arrow fig="belka" x1={552} y1={124} x2={576} y2={124} />

      <Box
        x={580}
        y={56}
        w={128}
        h={136}
        title="Stage 3 · Bind"
        tone="accent"
        lines={["BRD4, HSA, sEH", "+ external sEH", "masked binary", "focal loss (0.5%", "positive rate)"]}
      />

      <rect x={240} y={208} width={468} height={26} rx={4} className="dg-seg-a" />
      <text x={474} y={225} className="dg-small" textAnchor="middle">
        Tiny d=32 model beat d=64 and ZINC pre-training; hundreds of thousands of SMILES/s
      </text>
    </Svg>
  );
}

export function RibonanzaBppmAttention() {
  const gx = 20;
  const gy = 56;
  const cell = 18;
  // 7x7 schematic BPPM with anti-diagonal helix stripe (i+j = 6)
  const n = 7;
  return (
    <Svg
      id="ribonanza"
      width={720}
      height={260}
      label="Ribonanza 1st-place architecture: an L x L EternaFold base-pairing probability matrix with anti-diagonal helix stripes passes through a 2D Conv block to form per-head attention biases B(h), combined with a learned dynamic position bias MLP(i-j) and added to self-attention logits across 12 layers (dim 192) to predict per-nucleotide 2A3 and DMS reactivity."
    >
      {/* Left: BPPM grid with anti-diagonal helix */}
      <text x={gx} y={24} className="dg-title">1 · EternaFold BPPM (L × L)</text>
      <text x={gx} y={40} className="dg-small">helices form anti-diagonal stripes</text>

      {Array.from({ length: n }).map((_, r) =>
        Array.from({ length: n }).map((__, c) => {
          const isHelix = r + c === 6 && r >= 1 && r <= 5;
          const isDiag = r === c;
          return (
            <rect
              key={`${r}-${c}`}
              x={gx + c * cell}
              y={gy + r * cell}
              width={cell}
              height={cell}
              className={isHelix ? "dg-cell-on" : isDiag ? "dg-seg-a" : "dg-cell"}
            />
          );
        }),
      )}
      <text x={gx} y={gy + n * cell + 20} className="dg-small">P_ij: base-pair prob.</text>
      <text x={gx} y={gy + n * cell + 38} className="dg-faint">3×3 Conv detects stems</text>

      <Arrow fig="ribonanza" x1={154} y1={118} x2={186} y2={118} />

      {/* Middle: Conv2d BPPM bias + Dynamic position bias */}
      <Box
        x={190}
        y={34}
        w={172}
        h={90}
        title="2D Conv + SE → B⁽ʰ⁾"
        tone="accent"
        lines={["3×3 Conv + BN + γ_h", "6 channels (1 / head)", "links pairing partners"]}
      />
      <Box
        x={190}
        y={138}
        w={172}
        h={90}
        title="Dynamic Bias → D⁽ʰ⁾"
        lines={["MLP(i − j) per head", "extrapolates past", "train lengths (177/206)"]}
      />

      <Arrow fig="ribonanza" x1={364} y1={79} x2={398} y2={114} />
      <Arrow fig="ribonanza" x1={364} y1={183} x2={398} y2={150} />

      {/* Right: Biased attention & output */}
      <Box
        x={400}
        y={48}
        w={172}
        h={168}
        title="12× Transformer"
        tone="accent"
        lines={["tokens + SN_filter flag", "width 192, 6 heads", "attention logits:", "q·k/√d + B⁽ʰ⁾ + D⁽ʰ⁾", "SN-weighted L1 loss", "(median estimator)"]}
      />

      <Arrow fig="ribonanza" x1={574} y1={132} x2={600} y2={132} />

      <Box
        x={604}
        y={68}
        w={104}
        h={128}
        title="Reactivity"
        lines={["2 outputs per", "nucleotide:", "• 2A3 (all)", "• DMS (A/C)", "27-model avg"]}
      />
    </Svg>
  );
}
