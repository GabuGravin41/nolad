import { Arrow, Box, Svg } from "./primitives";

export function EediRetrievalRerank() {
  const xs = [10, 188, 366, 544];
  return (
    <Svg
      id="eedi"
      width={720}
      height={240}
      label="Four-stage LLM retrieval and re-ranking pipeline for Eedi mathematical misconception matching: bi-encoder retrieval narrows 2,587 misconceptions to top 32-64, reasoners generate error traces, pointwise 14B/32B models narrow to top 5, and a listwise 72B model produces the final MAP@25 ranking."
    >
      <Box
        x={xs[0]}
        y={24}
        w={154}
        h={138}
        title="1 · Bi-Encoder"
        lines={["E5-Mistral-7B, BGE,", "Qwen2.5-14B (LoRA)", "query + distractor", "vs 2,587 catalogue", "→ top 32–64"]}
      />
      <Box
        x={xs[1]}
        y={24}
        w={154}
        h={138}
        title="2 · Reasoners"
        lines={["Qwen2.5-Math-7B,", "14B, 32B (AWQ 4-bit)", "generates CoT trace:", "why student chose", "wrong answer"]}
      />
      <Box
        x={xs[2]}
        y={24}
        w={154}
        h={138}
        title="3 · Pointwise"
        tone="accent"
        lines={["Qwen2.5-14B & 32B", "scores each candidate", "with CoT + teacher", "distillation logits", "→ top 5"]}
      />
      <Box
        x={xs[3]}
        y={24}
        w={162}
        h={138}
        title="4 · Listwise 72B"
        tone="accent"
        lines={["Qwen2.5-72B-Instruct", "AWQ 4-bit via vLLM", "compares top 5 side", "by side in context", "→ final MAP@25 list"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="eedi" x1={xs[i] + 156} y1={93} x2={xs[i + 1] - 4} y2={93} />
      ))}

      {/* Funnel bar */}
      <text x={10} y={194} className="dg-title">Candidate funnel (served offline via vLLM within 9 h GPU limit)</text>
      <rect x={10} y={204} width={220} height={20} className="dg-seg dg-seg-a" />
      <rect x={230} y={204} width={180} height={20} className="dg-seg dg-seg-b" />
      <rect x={410} y={204} width={160} height={20} className="dg-seg dg-seg-c" />
      <rect x={570} y={204} width={136} height={20} className="dg-cell-on" />
      <text x={120} y={218} className="dg-small" textAnchor="middle">2,587 catalogue</text>
      <text x={320} y={218} className="dg-small" textAnchor="middle">top 32–64</text>
      <text x={490} y={218} className="dg-small" textAnchor="middle">top 5</text>
      <text x={638} y={218} className="dg-small" textAnchor="middle">rank 1–25</text>
    </Svg>
  );
}

export function OttoTwoStage() {
  return (
    <Svg
      id="otto"
      width={720}
      height={265}
      label="Two-stage multi-objective recommender architecture for OTTO: parallel co-visitation matrices and a top-k negative-sampled neural retriever generate ~1,200 candidates per session, ranked by 9 LightGBM models into separate click, cart, and order lists."
    >
      <Box
        x={12}
        y={78}
        w={136}
        h={106}
        title="User Session"
        lines={["1.86M catalogue", "event stream:", "clicks, carts,", "orders + time"]}
      />

      <Arrow fig="otto" x1={150} y1={110} x2={192} y2={68} />
      <Arrow fig="otto" x1={150} y1={152} x2={192} y2={194} />

      <Box
        x={196}
        y={16}
        w={200}
        h={104}
        title="1a · Co-Visitation Matrices"
        lines={["multi-hop & beam search", "time-decayed + type-weighted", "in-session history items", "fast sparse retrieval"]}
      />
      <Box
        x={196}
        y={142}
        w={200}
        h={104}
        title="1b · NN Session Retriever"
        tone="accent"
        lines={["MLP / Transformer encoder", "cosine similarity over items", "top-k hard-negative CE loss", "+0.005 Recall@20 gain"]}
      />

      <Arrow fig="otto" x1={398} y1={68} x2={438} y2={114} />
      <Arrow fig="otto" x1={398} y1={194} x2={438} y2={148} />

      <Box
        x={442}
        y={58}
        w={132}
        h={146}
        title="2 · LGBM Ranker"
        tone="accent"
        lines={["~1,200 candidates", "9 ranker models", "neg. sampling:", "5% / 25% / 40%", "score: 0.605"]}
      />

      <Arrow fig="otto" x1={576} y1={131} x2={606} y2={131} />

      <Box
        x={610}
        y={58}
        w={100}
        h={146}
        title="Recall@20"
        lines={["0.10 clicks", "0.30 carts", "0.60 orders", "top 20 per", "action type"]}
      />
    </Svg>
  );
}

export function OptiverAuctionFusion() {
  return (
    <Svg
      id="optiver"
      width={720}
      height={278}
      label="Closing-auction forecasting architecture for Optiver: 300 order-book and imbalance features across 55 ten-second buckets feed CatBoost, a 4-layer GRU over time, and a 4-layer Transformer over 200 stocks, combined with weighted-mean zero-centering and 12-day online retraining."
    >
      {/* Top timeline */}
      <text x={14} y={22} className="dg-title">NASDAQ closing auction (10 min = 55 buckets, 0..540 s)</text>
      <rect x={14} y={32} width={380} height={20} className="dg-seg dg-seg-a" />
      <rect x={394} y={32} width={220} height={20} className="dg-seg dg-seg-b" />
      <rect x={614} y={32} width={92} height={20} className="dg-cell-on" />
      <text x={204} y={46} className="dg-small" textAnchor="middle">0–290 s (early book)</text>
      <text x={504} y={46} className="dg-small" textAnchor="middle">300–470 s (MOC lock-in)</text>
      <text x={660} y={46} className="dg-small" textAnchor="middle">480–540 s</text>

      {/* Three orthogonal model axes */}
      <Box
        x={14}
        y={74}
        w={196}
        h={62}
        title="CatBoost (weight 0.5)"
        lines={["300 engineered book features", "Private MAE: 5.4165"]}
      />
      <Box
        x={14}
        y={144}
        w={196}
        h={62}
        title="4-Layer GRU (weight 0.3)"
        lines={["axis: 55 time steps per stock", "Private MAE: 5.4259"]}
      />
      <Box
        x={14}
        y={214}
        w={196}
        h={62}
        title="4-Layer Transformer (0.2)"
        lines={["axis: 200 stocks per bucket", "Private MAE: 5.4296"]}
      />

      <Arrow fig="optiver" x1={212} y1={105} x2={262} y2={158} />
      <Arrow fig="optiver" x1={212} y1={175} x2={262} y2={175} />
      <Arrow fig="optiver" x1={212} y1={245} x2={262} y2={192} />

      <Box
        x={266}
        y={114}
        w={188}
        h={122}
        title="Blend + Zero-Centre"
        tone="accent"
        lines={["weighted blend (0.5 / 0.3 / 0.2)", "subtract index-weighted mean", "Σ w_i ŷ_i / Σ w_i per bucket", "Private MAE: 5.4030"]}
      />

      <Arrow fig="optiver" x1={456} y1={175} x2={492} y2={175} />

      <Box
        x={496}
        y={114}
        w={210}
        h={122}
        title="Online Retraining Loop"
        lines={["live API reveals prior-day target", "append day to HDF5 store", "retrain every 12 trading days", "5.4438 → 5.4030 (−0.0408)"]}
      />
    </Svg>
  );
}

export function NflMultimodalContact() {
  const xs = [10, 186, 366, 546];
  return (
    <Svg
      id="nfl"
      width={720}
      height={240}
      label="Three-stage multimodal NFL player contact detection pipeline: 10 Hz tracking and broadcast video enter an XGBoost kinematic pre-filter, surviving pairs are cropped over 11-15 frames for a 3D ResNet-CSN video classifier, and separate player-player and player-ground XGBoost stackers optimize MCC."
    >
      <Box
        x={xs[0]}
        y={24}
        w={152}
        h={142}
        title="Multimodal Inputs"
        lines={["10 Hz tracking:", "x, y, speed, accel,", "angle, distance", "+ Sideline & Endzone", "video + helmet boxes"]}
      />
      <Box
        x={xs[1]}
        y={24}
        w={156}
        h={142}
        title="1 · XGB Pre-Filter"
        lines={["tracking-only filter", "discards trivial", "distant pairs early", "keeps recall near 1", "cuts 3D video load"]}
      />
      <Box
        x={xs[2]}
        y={24}
        w={156}
        h={142}
        title="2 · 3D ResNet-CSN"
        tone="accent"
        lines={["11 or 15 frame ROI", "Sideline + Endzone", "pool stage-3 (1024)", "+ stage-4 (2048)", "→ Linear(3072, 1)"]}
      />
      <Box
        x={xs[3]}
        y={24}
        w={164}
        h={142}
        title="3 · Temporal Stacker"
        tone="accent"
        lines={["separate PP & PG", "XGBoost stackers", "fuses 3D CNN probs", "+ temporal windows", "→ split MCC cutoff"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="nfl" x1={xs[i] + 154} y1={95} x2={xs[i + 1] - 4} y2={95} />
      ))}

      <text x={10} y={200} className="dg-title">Two distinct physical regimes trained and thresholded separately</text>
      <rect x={10} y={210} width={344} height={22} className="dg-seg dg-seg-b" />
      <rect x={362} y={210} width={348} height={22} className="dg-seg dg-seg-c" />
      <text x={182} y={225} className="dg-small" textAnchor="middle">Player–Player (PP): pairwise distance + relative velocity</text>
      <text x={536} y={225} className="dg-small" textAnchor="middle">Player–Ground (PG): deceleration spike + vertical drop</text>
    </Svg>
  );
}
