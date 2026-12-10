import { Arrow, Box, Svg } from "./primitives";

export function M5DrfamPooling() {
  return (
    <Svg
      id="m5-drfam"
      width={720}
      height={264}
      label="YeonJun In's DRFAM architecture for M5 Forecasting Accuracy: 30,490 Walmart SKU-store series are partially pooled at store (10), store-category (30), and store-department (70) levels into 220 Tweedie LightGBM models combining recursive and direct 28-day horizons, averaged with equal weights to reach 0.520 WRMSSE."
    >
      <text x={14} y={20} className="dg-title">1 · Partial hierarchical pooling across 30,490 bottom-level series (42,840 total across 12 levels)</text>

      <Box
        x={14}
        y={34}
        w={172}
        h={136}
        title="Feature Matrix"
        lines={["1,941 training days", "lags &amp; rolling stats", "price &amp; calendar flags", "SNAP benefit dates", "(CA, TX, WI stores)"]}
      />
      <Arrow fig="m5-drfam" x1={188} y1={102} x2={216} y2={102} />

      <Box
        x={220}
        y={34}
        w={164}
        h={136}
        title="3 Pooling Levels"
        tone="accent"
        lines={["store (10 groups)", "store × cat (30)", "store × dept (70)", "avoids 1 global or", "30,490 local extremes"]}
      />

      <Arrow fig="m5-drfam" x1={386} y1={74} x2={418} y2={62} />
      <Arrow fig="m5-drfam" x1={386} y1={130} x2={418} y2={144} />

      <Box
        x={422}
        y={30}
        w={154}
        h={64}
        title="Recursive LGBM"
        lines={["feed ŷ_t into t+1", "Tweedie objective"]}
      />
      <Box
        x={422}
        y={108}
        w={154}
        h={64}
        title="Direct LGBM"
        lines={["horizon-specific h", "no error drift"]}
      />

      <Arrow fig="m5-drfam" x1={578} y1={62} x2={606} y2={92} />
      <Arrow fig="m5-drfam" x1={578} y1={140} x2={606} y2={112} />

      <Box
        x={610}
        y={34}
        w={98}
        h={136}
        title="DRFAM"
        tone="accent"
        lines={["220 models", "equal-wt", "mean →", "28-day", "WRMSSE", "0.520"]}
      />

      <text x={14} y={204} className="dg-title">Why equal averaging of direct + recursive models beat complex meta-weighting</text>
      <rect x={14} y={216} width={342} height={24} className="dg-seg dg-seg-a" />
      <rect x={364} y={216} width={342} height={24} className="dg-seg dg-seg-b" />
      <text x={185} y={232} className="dg-small" textAnchor="middle">Recursive: strong short-horizon lags (days 1–7)</text>
      <text x={535} y={232} className="dg-small" textAnchor="middle">Direct: avoids compounding drift (days 8–28)</text>
    </Svg>
  );
}

export function AmexStatementStack() {
  return (
    <Svg
      id="amex-stack"
      width={720}
      height={266}
      label="American Express Default Prediction winning pipeline: up to 13 monthly credit statements per customer branch into aggregated tabular features for LightGBM and CatBoost and raw statement sequences for GRU and Transformer models, stacked and evaluated under the weighted M = 0.5(G + D) metric with 20x negative downsampling weights (~0.8097 private)."
    >
      <Box
        x={12}
        y={56}
        w={150}
        h={148}
        title="13 Statements"
        lines={["per-customer history", "188 anonymised vars:", "delinquency, spend,", "payment, balance,", "risk (5% neg sample)"]}
      />

      <Arrow fig="amex-stack" x1={164} y1={102} x2={200} y2={68} />
      <Arrow fig="amex-stack" x1={164} y1={158} x2={200} y2={192} />

      <Box
        x={204}
        y={16}
        w={202}
        h={106}
        title="Branch A · Tabular GBDT"
        lines={["mean, std, min, max, last", "last − mean &amp; lag diffs", "LightGBM (DART) + CatBoost", "handles missingness natively"]}
      />
      <Box
        x={204}
        y={138}
        w={202}
        h={106}
        title="Branch B · Sequence NN"
        tone="accent"
        lines={["ordered 13-step tensor", "GRU + 1D CNN + Transformer", "captures trajectory shape", "high diversity vs trees"]}
      />

      <Arrow fig="amex-stack" x1={408} y1={68} x2={446} y2={114} />
      <Arrow fig="amex-stack" x1={408} y1={192} x2={446} y2={146} />

      <Box
        x={450}
        y={56}
        w={124}
        h={148}
        title="Meta Stack"
        tone="accent"
        lines={["5-fold OOF", "tree + neural", "logit blend /", "stacker", "private:", "~0.8097"]}
      />

      <Arrow fig="amex-stack" x1={576} y1={130} x2={600} y2={130} />

      <Box
        x={604}
        y={56}
        w={106}
        h={148}
        title="Metric M"
        lines={["½(G + D)", "w = 20 (neg)", "w = 1 (pos)", "G = 2AUC−1", "D = top-4%", "recall"]}
      />
    </Svg>
  );
}

export function FeedbackEllMcrmse() {
  const xs = [10, 184, 368, 550];
  return (
    <Svg
      id="feedback-ell"
      width={720}
      height={256}
      label="Rohit Singh 1st-place Feedback Prize ELL pipeline: 8th-12th grade student essays pass through multi-stage pseudo-labelled DeBERTa-v3 backbones alongside Ridge and SVR models on pooled transformer embeddings, combined by per-column non-negative least squares across the six 1.0-5.0 analytic rubric scores to minimise MCRMSE."
    >
      <Box
        x={xs[0]}
        y={22}
        w={150}
        h={146}
        title="1 · Essay + PL"
        lines={["3,911 labelled essays", "6 rubric traits (1–5)", "+ unlabelled essays", "from Feedback 1 &amp; 2", "for pseudo-labelling"]}
      />
      <Box
        x={xs[1]}
        y={22}
        w={160}
        h={146}
        title="2 · DeBERTa-v3"
        tone="accent"
        lines={["stage 1: pre-train", "  on pseudo-labels", "stage 2: fine-tune", "  on competition folds", "mean / attn pooling"]}
      />
      <Box
        x={xs[2]}
        y={22}
        w={158}
        h={146}
        title="3 · Linear + SVR"
        lines={["extract frozen OOF", "essay embeddings", "fit Ridge &amp; SVR heads", "regularises small-N", "regression targets"]}
      />
      <Box
        x={xs[3]}
        y={22}
        w={160}
        h={146}
        title="4 · Per-Trait NNLS"
        tone="accent"
        lines={["separate weights for", "each of 6 columns", "optimises MCRMSE", "on stratified OOF", "avoids single blend"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="feedback-ell" x1={xs[i] + (i === 0 ? 152 : i === 1 ? 162 : 160)} y1={95} x2={xs[i + 1] - 4} y2={95} />
      ))}

      <text x={10} y={198} className="dg-title">Six correlated analytic rubric scores (1.0–5.0 in 0.5 increments), averaged by MCRMSE</text>
      {["Cohesion", "Syntax", "Vocabulary", "Phraseology", "Grammar", "Conventions"].map((trait, i) => (
        <g key={trait}>
          <rect x={10 + i * 117} y={210} width={113} height={24} className={i % 2 === 0 ? "dg-seg dg-seg-a" : "dg-seg dg-seg-b"} />
          <text x={10 + i * 117 + 56} y={226} className="dg-small" textAnchor="middle">{trait}</text>
        </g>
      ))}
    </Svg>
  );
}

export function BengaliWhisperBpe() {
  const xs = [10, 184, 364, 548];
  return (
    <Svg
      id="bengali-asr"
      width={720}
      height={254}
      label="Erdene-Ochir Tuguldur (Tugstugi) 1st-place Bengali.AI Speech Recognition pipeline: noisy OOD audio undergoes 16k-8k-16k telephony resampling and spectrogram dithering, enters Whisper-Medium encoder, decodes with a custom 12,000-token Bengali BPE vocabulary spliced past token 10,000, and passes through an auxiliary punctuation restoration model."
    >
      <Box
        x={xs[0]}
        y={22}
        w={150}
        h={144}
        title="1 · OOD Audio Aug"
        lines={["16k→8k→16k Hz", "  telephony cycle", "spectrogram dither", "multi-source +", "pseudo-labelled YT"]}
      />
      <Box
        x={xs[1]}
        y={22}
        w={156}
        h={144}
        title="2 · Whisper Enc."
        lines={["Whisper-Medium", "80-mel spectrogram", "transformer encoder", "robust to dialects,", "sermons &amp; noise"]}
      />
      <Box
        x={xs[2]}
        y={22}
        w={160}
        h={144}
        title="3 · 12k BPE Splice"
        tone="accent"
        lines={["custom Bengali BPE", "(12,000 subwords)", "replaces tokens >10k", "cuts byte-level seq", "length &amp; speeds dec"]}
      />
      <Box
        x={xs[3]}
        y={22}
        w={162}
        h={144}
        title="4 · Punctuation"
        lines={["token-level RNN head", "restores Bengali", "danda (।), commas,", "?, ! required by", "WER evaluation"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="bengali-asr" x1={xs[i] + (i === 0 ? 152 : i === 1 ? 158 : 162)} y1={94} x2={xs[i + 1] - 4} y2={94} />
      ))}

      <text x={10} y={196} className="dg-title">Why splicing a 12k Bengali BPE tokenizer transformed Whisper-Medium</text>
      <rect x={10} y={208} width={344} height={24} className="dg-seg dg-seg-a" />
      <rect x={362} y={208} width={348} height={24} className="dg-cell-on" />
      <text x={182} y={224} className="dg-small" textAnchor="middle">Default Whisper: UTF-8 byte tokens → long slow decoding</text>
      <text x={536} y={224} className="dg-small" textAnchor="middle">Spliced 12k Bengali BPE: whole subwords → faster &amp; lower WER</text>
    </Svg>
  );
}

export function ArcArchitectsTtt() {
  const xs = [10, 184, 366, 548];
  return (
    <Svg
      id="arc-ttt"
      width={720}
      height={256}
      label="The ARChitects 1st-place ARC Prize 2024 pipeline: few-shot 2D puzzle grids undergo dihedral and colour-permutation augmentations, adapt Mistral-NeMo-Minitron-8B per task via LoRA Test-Time Training, explore candidates with probability-threshold DFS decoding, and rank outputs by Product-of-Experts log-probability across symmetries (53.5% private)."
    >
      <Box
        x={xs[0]}
        y={22}
        w={150}
        h={146}
        title="1 · Symmetries"
        lines={["k demo grid pairs", "8 dihedral flips/rot", "× colour bijections", "serialised 2D grids", "as token strings"]}
      />
      <Box
        x={xs[1]}
        y={22}
        w={158}
        h={146}
        title="2 · LoRA TTT"
        tone="accent"
        lines={["Mistral-NeMo-8B", "per-task LoRA adapt", "leave-one-out SFT", "on task demos only", "reset after puzzle"]}
      />
      <Box
        x={xs[2]}
        y={22}
        w={158}
        h={146}
        title="3 · DFS Sampling"
        tone="accent"
        lines={["exact tree search", "above prob. cutoff", "avoids greedy trap", "&amp; duplicate beam", "finds rare solutions"]}
      />
      <Box
        x={xs[3]}
        y={22}
        w={162}
        h={146}
        title="4 · PoE Consensus"
        lines={["invert symmetries", "score each candidate", "across perspectives:", "Σ log p(g(ŷ) | g(T))", "top-2 → 53.5% priv"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="arc-ttt" x1={xs[i] + (i === 0 ? 152 : 160)} y1={95} x2={xs[i + 1] - 4} y2={95} />
      ))}

      <text x={10} y={198} className="dg-title">Two-attempt exact-match scoring on 100 hidden ARC-AGI puzzles (12 h offline Kaggle GPU)</text>
      <rect x={10} y={210} width={236} height={24} className="dg-seg dg-seg-a" />
      <rect x={252} y={210} width={224} height={24} className="dg-seg dg-seg-b" />
      <rect x={482} y={210} width={228} height={24} className="dg-cell-on" />
      <text x={128} y={226} className="dg-small" textAnchor="middle">Pre-train: public + synth grids</text>
      <text x={364} y={226} className="dg-small" textAnchor="middle">Test-time: per-puzzle LoRA</text>
      <text x={596} y={226} className="dg-small" textAnchor="middle">Private score: 53.5% (1st)</text>
    </Svg>
  );
}

export function ArielExoplanetGll() {
  return (
    <Svg
      id="ariel-gll"
      width={720}
      height={260}
      label="NeurIPS 2024 Ariel Data Challenge pipeline: noisy AIRS (282 wavelengths) and FGS (1 visible channel) space-telescope time-series frames undergo calibration and physical jitter/drift detrending around the exoplanet transit dip, then predict both transit depth mean and calibrated standard deviation across 283 wavelengths scored by scaled Gaussian log-likelihood."
    >
      {/* Left: Transit light-curve schematic */}
      <text x={16} y={22} className="dg-title">1 · Exoplanet transit light curve</text>
      <text x={16} y={38} className="dg-small">transit depth δ_λ = (R_p / R_s)²</text>

      <rect x={16} y={50} width={196} height={132} rx={6} className="dg-box" />
      {/* Baseline stellar flux with drift and transit dip */}
      <path d="M28,84 L74,88 L88,144 L144,146 L158,92 L200,96" className="dg-vessel dg-vessel-thin" />
      <line x1={28} y1={84} x2={200} y2={96} className="dg-guide" />
      <line x1={116} y1={90} x2={116} y2={145} className="dg-link" />
      <text x={122} y={122} className="dg-small">δ_λ</text>
      <text x={114} y={168} className="dg-faint" textAnchor="middle">ingress → transit → egress</text>
      <text x={16} y={204} className="dg-small">AIRS: 282 IR channels</text>
      <text x={16} y={222} className="dg-faint">FGS: 1 optical guide channel</text>

      <Arrow fig="ariel-gll" x1={216} y1={116} x2={244} y2={116} />

      <Box
        x={248}
        y={46}
        w={150}
        h={140}
        title="2 · Detrending"
        tone="accent"
        lines={["ADC, dark, flat,", "linearity &amp; CDS cal.", "separate telescope", "jitter &amp; star drift", "from transit dip"]}
      />
      <Arrow fig="ariel-gll" x1={400} y1={116} x2={426} y2={116} />

      <Box
        x={430}
        y={46}
        w={136}
        h={140}
        title="3 · Spectrum"
        lines={["283 wavelengths:", "μ_λ = (R_p / R_s)²", "uncertainty σ_λ > 0", "smooth across", "adjacent λ bands"]}
      />
      <Arrow fig="ariel-gll" x1={568} y1={116} x2={594} y2={116} />

      <Box
        x={598}
        y={46}
        w={112}
        h={140}
        title="4 · GLL Score"
        tone="accent"
        lines={["proper scoring:", "log σ + e²/2σ²", "overconfident σ", "causes severe", "GLL penalty"]}
      />

      <rect x={248} y={204} width={462} height={26} rx={4} className="dg-seg-a" />
      <text x={479} y={221} className="dg-small" textAnchor="middle">
        1st / 1,414 (Kohki Horie &amp; Yamato Arai): physical noise model + calibrated heteroskedastic σ_λ
      </text>
    </Svg>
  );
}

export function LuxAiGridnetImpala() {
  return (
    <Svg
      id="lux-ai"
      width={720}
      height={258}
      label="Toad Brigade 1st-place Lux AI Season 1 pure Deep RL architecture: 12x12 to 32x32 game state tensors feed a fully convolutional GridNet issuing simultaneous per-tile policies for all workers, carts, and cities, trained asynchronously via TorchBeast IMPALA actors with sparse win/loss rewards, multi-step TD(lambda), and KL regularisation on a 2-GPU home PC."
    >
      {/* Left: Grid board */}
      <text x={16} y={22} className="dg-title">1 · Spatial Board State</text>
      <text x={16} y={38} className="dg-small">12×12 to 32×32 (30d / 10n cycle)</text>

      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 5 }).map((__, c) => {
          const isCity = (r === 1 && c === 1) || (r === 3 && c === 3);
          const isRes = (r === 0 && c === 3) || (r === 4 && c === 1);
          return (
            <rect
              key={`${r}-${c}`}
              x={22 + c * 28}
              y={52 + r * 28}
              width={28}
              height={28}
              className={isCity ? "dg-cell-on" : isRes ? "dg-seg-a" : "dg-cell"}
            />
          );
        }),
      )}
      <text x={92} y={210} className="dg-faint" textAnchor="middle">resources, units, cities, fuel</text>

      <Arrow fig="lux-ai" x1={168} y1={122} x2={198} y2={122} />

      <Box
        x={202}
        y={48}
        w={164}
        h={146}
        title="2 · GridNet FCN"
        tone="accent"
        lines={["image-in, image-out", "shared spatial conv", "outputs action logits", "for every board tile", "in one forward pass"]}
      />

      <Arrow fig="lux-ai" x1={368} y1={122} x2={398} y2={122} />

      <Box
        x={402}
        y={48}
        w={164}
        h={146}
        title="3 · IMPALA Actors"
        lines={["TorchBeast async", "CPU self-play pool", "V-trace off-policy", "clipping + TD(λ)", "sparse ±1 win/loss"]}
      />

      <Arrow fig="lux-ai" x1={568} y1={122} x2={594} y2={122} />

      <Box
        x={598}
        y={48}
        w={112}
        h={146}
        title="4 · KL Anchor"
        tone="accent"
        lines={["regularise to", "frozen teacher", "prevents drift", "2-GPU PC beat", "all rule bots"]}
      />

      <rect x={202} y={210} width={508} height={26} rx={4} className="dg-seg-b" />
      <text x={456} y={227} className="dg-small" textAnchor="middle">
        Pure RL from scratch surpassed the team&apos;s rule-based bot within one month without plateauing
      </text>
    </Svg>
  );
}

export function KuzushijiCascadeHrnet() {
  const xs = [10, 184, 366, 548];
  return (
    <Svg
      id="kuzushiji"
      width={720}
      height={254}
      label="tascj 1st-place Kuzushiji Recognition architecture: densely written historical Japanese woodblock pages are cropped at 1024x1024 with multi-scale training, encoded by HRNet-w32 and HRNet-w48 maintaining parallel high-resolution streams, refined through a 3-stage Cascade R-CNN detector, and ensembled with multi-scale full-page TTA to reach 0.950 modified F1."
    >
      <Box
        x={xs[0]}
        y={22}
        w={150}
        h={144}
        title="1 · Woodblock Page"
        lines={["ROIS-DS CODH books", "dense vertical script", "1024 × 1024 crops", "multi-scale train:", "512–768 → 768–1280"]}
      />
      <Box
        x={xs[1]}
        y={22}
        w={158}
        h={144}
        title="2 · HRNet-w32/w48"
        tone="accent"
        lines={["parallel high-res", "streams throughout", "preserves fine brush", "strokes of cursive", "adjacent glyphs"]}
      />
      <Box
        x={xs[2]}
        y={22}
        w={158}
        h={144}
        title="3 · Cascade R-CNN"
        tone="accent"
        lines={["3 progressive IoU", "refinement stages", "jointly localises box", "&amp; predicts Unicode", "character class"]}
      />
      <Box
        x={xs[3]}
        y={22}
        w={162}
        h={144}
        title="4 · Full-Page TTA"
        lines={["inference on full", "manuscript pages", "multi-scale TTA +", "w32/w48 ensemble", "LB F1: 0.950 (1st)"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="kuzushiji" x1={xs[i] + (i === 0 ? 152 : 160)} y1={94} x2={xs[i + 1] - 4} y2={94} />
      ))}

      <text x={10} y={196} className="dg-title">Two competing paradigms in Kuzushiji Recognition</text>
      <rect x={10} y={208} width={344} height={24} className="dg-cell-on" />
      <rect x={362} y={208} width={348} height={24} className="dg-seg dg-seg-a" />
      <text x={182} y={224} className="dg-small" textAnchor="middle">1st (tascj): Cascade R-CNN + HRNet-w32/w48 (0.950 F1)</text>
      <text x={536} y={224} className="dg-small" textAnchor="middle">8th (t-hanya): CenterNet keypoints + MobileNetV3 classifier</text>
    </Svg>
  );
}

export function BiomasstersSarOptical() {
  return (
    <Svg
      id="biomassters"
      width={720}
      height={262}
      label="Kirill Brodt 1st-place DrivenData BioMassters architecture: 12 monthly composites of Sentinel-1 SAR and Sentinel-2 optical bands (15 channels/month over 2,560 x 2,560 m Finnish forest patches) pass through a shared spatial U-Net encoder, temporal self-attention aggregation across months, and a U-Net decoder with TTA to predict pixel-wise above-ground biomass at 27.63 RMSE."
    >
      <Box
        x={12}
        y={42}
        w={154}
        h={146}
        title="12-Month Stack"
        lines={["2,560 × 2,560 m", "Finnish forest chip", "Sentinel-1 SAR", "+ Sentinel-2 optical", "15 bands × 12 mos"]}
      />
      <Arrow fig="biomassters" x1={168} y1={115} x2={196} y2={115} />

      <Box
        x={200}
        y={42}
        w={148}
        h={146}
        title="Shared Encoder"
        lines={["same 2D spatial", "encoder applied to", "each month t=1..12", "handles cloud-free", "&amp; radar cues"]}
      />
      <Arrow fig="biomassters" x1={350} y1={115} x2={376} y2={115} />

      <Box
        x={380}
        y={42}
        w={162}
        h={146}
        title="Temporal Attention"
        tone="accent"
        lines={["self-attention over", "12 monthly features", "down-weights snow /", "clouded frames", "fuses seasonal cycle"]}
      />
      <Arrow fig="biomassters" x1={544} y1={115} x2={570} y2={115} />

      <Box
        x={574}
        y={42}
        w={136}
        h={146}
        title="U-Net + TTA"
        tone="accent"
        lines={["pixel-wise AGBM", "(tonnes/ha)", "AdamW + Cosine", "RMSE loss + TTA", "RMSE: 27.63 (1st)"]}
      />

      <text x={12} y={216} className="dg-title">DrivenData MIT-licensed solution vs competition baseline (LiDAR ground truth)</text>
      <rect x={12} y={228} width={344} height={22} className="dg-seg dg-seg-a" />
      <rect x={364} y={228} width={346} height={22} className="dg-cell-on" />
      <text x={184} y={243} className="dg-small" textAnchor="middle">Competition baseline RMSE: ~101.98</text>
      <text x={537} y={243} className="dg-small" textAnchor="middle">1st place (Kirill Brodt, MIT): 27.63 RMSE (−73%)</text>
    </Svg>
  );
}

export function CgiarMaizeIndices() {
  const xs = [10, 188, 372, 552];
  return (
    <Svg
      id="cgiar-maize"
      width={720}
      height={256}
      label="Team a_MAIZE_ing 1st-place Zindi CGIAR Crop Yield pipeline: Sentinel-2 multispectral time series over the East African maize season (March-October) are transformed into vegetation indices (NDVI, GNDVI, WDRVI, NDRE) with temporal statistics and Yeo-Johnson normalisation, combined with climate features, filtered by field quality, and modelled with 5-fold LightGBM and XGBoost (~1.64 private RMSE)."
    >
      <Box
        x={xs[0]}
        y={22}
        w={154}
        h={146}
        title="1 · Satellite Data"
        lines={["Kenya &amp; Uganda", "smallholder plots", "Mar–Oct growing", "season Sentinel-2", "+ precip &amp; temp"]}
      />
      <Box
        x={xs[1]}
        y={22}
        w={160}
        h={146}
        title="2 · Veg. Indices"
        tone="accent"
        lines={["NDVI, GNDVI,", "WDRVI, NDRE, EVI", "seasonal min / max /", "median trajectories", "Yeo–Johnson norm"]}
      />
      <Box
        x={xs[2]}
        y={22}
        w={156}
        h={146}
        title="3 · Quality Filter"
        lines={["filter noisy field-", "quality labels", "align multi-year", "climate anomalies", "5-fold CV split"]}
      />
      <Box
        x={xs[3]}
        y={22}
        w={158}
        h={146}
        title="4 · GBDT Ensemble"
        tone="accent"
        lines={["5-fold LightGBM", "+ XGBoost blend", "crop-cut maize yield", "(tonnes / acre)", "private RMSE ~1.64"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="cgiar-maize" x1={xs[i] + (i === 0 ? 156 : i === 1 ? 162 : 158)} y1={95} x2={xs[i + 1] - 4} y2={95} />
      ))}

      <text x={10} y={198} className="dg-title">Why spectral vegetation indices beat raw pixels on small field-survey datasets</text>
      <rect x={10} y={210} width={344} height={24} className="dg-seg dg-seg-a" />
      <rect x={362} y={210} width={348} height={24} className="dg-seg dg-seg-b" />
      <text x={182} y={226} className="dg-small" textAnchor="middle">NIR vs Red/Red-Edge ratios isolate chlorophyll &amp; canopy</text>
      <text x={536} y={226} className="dg-small" textAnchor="middle">Compact tabular summaries generalise across smallholder plots</text>
    </Svg>
  );
}
