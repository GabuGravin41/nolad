import { Arrow, Box, Svg } from "./primitives";

export function UbcOceanChowder() {
  const xs = [10, 184, 364, 548];
  return (
    <Svg
      id="ubc-ocean"
      width={720}
      height={254}
      label="Owkin UBC-OCEAN pipeline: Otsu HSV thresholding extracts up to 200 20x tiles from WSIs (224 px) and TMAs (448 resized to 224 px); frozen Phikon ViT-Base computes 768-dim embeddings; CHOWDER selects the top-10 and bottom-10 tile scores per class across a 65-model ensemble; high-entropy slides are assigned to the unseen Other class (0.66 private balanced accuracy)."
    >
      <Box
        x={xs[0]}
        y={22}
        w={150}
        h={142}
        title="1 · Tissue &amp; Tiles"
        lines={["Otsu on HSV thumb", "WSI 20×: 224 px", "TMA 40×: 448→224", "≤200 tiles / slide", "(<2% of WSI area)"]}
      />
      <Box
        x={xs[1]}
        y={22}
        w={156}
        h={142}
        title="2 · Frozen Phikon"
        lines={["ViT-Base (86M)", "iBOT self-supervised", "on 40M TCGA tiles", "no fine-tuning on", "competition labels"]}
      />
      <Box
        x={xs[2]}
        y={22}
        w={160}
        h={142}
        title="3 · CHOWDER MIL"
        tone="accent"
        lines={["tile score s_i,c", "sort per class c", "keep top-10 +", "bottom-10 scores", "65-model ensemble"]}
      />
      <Box
        x={xs[3]}
        y={22}
        w={162}
        h={142}
        title="4 · Entropy Gate"
        tone="accent"
        lines={["5 subtype probs p", "H(p) = −Σ p log p", "high H(p) → 'Other'", "(unseen rare class)", "private BA: 0.66"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="ubc-ocean" x1={xs[i] + (i === 0 ? 152 : i === 1 ? 158 : 162)} y1={93} x2={xs[i + 1] - 4} y2={93} />
      ))}

      {/* Bottom extreme-score illustration */}
      <text x={10} y={196} className="dg-title">CHOWDER extreme layer (per subtype, sorted across n ≤ 200 tiles)</text>
      <rect x={10} y={208} width={170} height={24} className="dg-cell-on" />
      <rect x={180} y={208} width={360} height={24} className="dg-cell" />
      <rect x={540} y={208} width={170} height={24} className="dg-seg-a" />
      <text x={95} y={224} className="dg-small" textAnchor="middle">top-10 (evidence for)</text>
      <text x={360} y={224} className="dg-faint" textAnchor="middle">middle stroma / uninformative tiles dropped</text>
      <text x={625} y={224} className="dg-small" textAnchor="middle">bottom-10 (against)</text>
    </Svg>
  );
}

export function PandaDenoising() {
  return (
    <Svg
      id="panda"
      width={720}
      height={278}
      label="PANDA winning workflow: top row shows end-to-end tile pooling from 64 tissue-dense tiles (256x256) through a shared CNN and pooled feature vector to a continuous ISUP grade; bottom row shows duplicate-aware 5-fold CV (image hash > 0.90) and out-of-fold residual filtering with centre-specific thresholds before retraining EfficientNet-B0 and B1 (0.940 private QWK)."
    >
      {/* Top row: Tile pooling */}
      <text x={14} y={20} className="dg-title">1 · End-to-end tile pooling (bag of 64 tiles = 4.19M pixels per slide)</text>

      <Box x={14} y={32} w={154} h={90} title="H&amp;E Biopsy WSI" lines={["intermediate TIFF", "cut grid, keep 64", "darkest tissue tiles"]} />
      <Arrow fig="panda" x1={170} y1={77} x2={196} y2={77} />

      <Box x={200} y={32} w={154} h={90} title="Shared CNN" lines={["EfficientNet-B0 / B1", "or ResNeXt-50", "encodes all 64 tiles"]} />
      <Arrow fig="panda" x1={356} y1={77} x2={382} y2={77} />

      <Box x={386} y={32} w={154} h={90} title="Tile Pooling" tone="accent" lines={["concat tile maps", "avg + max / GeM", "order-invariant bag"]} />
      <Arrow fig="panda" x1={542} y1={77} x2={568} y2={77} />

      <Box x={572} y={32} w={134} h={90} title="ISUP Grade" lines={["regress 0–5 grade", "round with OOF", "QWK thresholds"]} />

      {/* Divider */}
      <line x1={14} y1={138} x2={706} y2={138} className="dg-guide" />

      {/* Bottom row: Duplicate-aware OOF denoising */}
      <text x={14} y={160} className="dg-title">2 · Duplicate-aware out-of-fold label denoising (handles student vs pathologist noise)</text>

      <Box
        x={14}
        y={172}
        w={210}
        h={90}
        title="Image-Hash Group CV"
        lines={["group near-duplicates (>0.90)", "keeps copies in same fold so", "OOF residuals stay honest"]}
      />
      <Arrow fig="panda" x1={226} y1={217} x2={254} y2={217} />

      <Box
        x={258}
        y={172}
        w={222}
        h={90}
        title="Drop Large |ỹ − ŷ_OOF|"
        tone="accent"
        lines={["Radboud: 0.8 (1.3 at 0 &amp; 5)", "Karolinska: 1.0 (1.5 at 0, 5)", "(v1 flat cutoff: |err| > 1.6)"]}
      />
      <Arrow fig="panda" x1={482} y1={217} x2={508} y2={217} />

      <Box
        x={512}
        y={172}
        w={194}
        h={90}
        title="Retrain on Clean Set"
        lines={["B0 alone: 0.934 private", "B0 + B1 (1:1): 0.940", "private QWK (1st place)"]}
      />
    </Svg>
  );
}

export function RsnaCspineTwoStage() {
  return (
    <Svg
      id="rsna-cspine"
      width={720}
      height={268}
      label="Qishen Ha two-stage cervical spine fracture pipeline: Stage 1 runs a 7-channel 3D U-Net at 128x128x128 trained on 87 masks to crop vertebrae C1 to C7; each crop yields 15 6-channel slices (5 adjacent slices plus the vertebra mask), classified by Type 1 per-vertebra 2D CNN + LSTM models and Type 2 patient-level 105-slice 2D CNN + LSTM models."
    >
      <Box
        x={12}
        y={58}
        w={148}
        h={148}
        title="1 · 3D U-Net"
        lines={["whole CT at 128³", "trained on 87 masks", "ResNet18d +", "EffNetV2-S (10×)", "→ 7 masks C1–C7"]}
      />
      <Arrow fig="rsna-cspine" x1={162} y1={132} x2={188} y2={132} />

      <Box
        x={192}
        y={58}
        w={156}
        h={148}
        title="2.5D + Mask Crop"
        tone="accent"
        lines={["7 crops / patient", "15 slices / vertebra", "6 channels / slice:", "• 5 adjacent (±2)", "• + vertebra mask", "(disambiguates C4–C6)"]}
      />

      <Arrow fig="rsna-cspine" x1={350} y1={106} x2={384} y2={72} />
      <Arrow fig="rsna-cspine" x1={350} y1={158} x2={384} y2={192} />

      <Box
        x={388}
        y={16}
        w={194}
        h={108}
        title="Type 1 · Per-Vertebra"
        lines={["15 slices → 2D CNN + LSTM", "EffNetV2-S, ConvNeXt-tiny", "10 models, ~14k samples", "predicts C_k fracture"]}
      />
      <Box
        x={388}
        y={140}
        w={194}
        h={108}
        title="Type 2 · Per-Patient"
        tone="accent"
        lines={["all 7 × 15 = 105 slices", "ConvNeXt-N/P/T, NFNet-L0", "11 models (batch size 1)", "C1–C7 + patient_overall"]}
      />

      <Arrow fig="rsna-cspine" x1={584} y1={72} x2={610} y2={118} />
      <Arrow fig="rsna-cspine" x1={584} y1={192} x2={610} y2={146} />

      <Box
        x={614}
        y={64}
        w={96}
        h={136}
        title="8 Labels"
        lines={["C1–C7", "(w: 1 / 2)", "overall", "(w: 7 / 14)", "7.5 h / 9 h"]}
      />
    </Svg>
  );
}

export function RsnaMammoMaxPool() {
  const gx = 20;
  const gy = 180;
  const cell = 14;
  return (
    <Svg
      id="rsna-mammo"
      width={720}
      height={276}
      label="Top: RSNA breast cancer winning pipeline cropping with YOLOX-nano, resizing to 2048x1024, classifying with 4 ConvNeXt-small networks trained with 5 external datasets and soft positive target 0.8, and binarising per-breast means at 0.31 (0.55 private pF1). Bottom: stride-32 feature map (64x32 = 2,048 cells) comparing global max pooling against average pooling for a small lesion."
    >
      {/* Top pipeline */}
      <text x={14} y={20} className="dg-title">1 · High-resolution crop-then-classify pipeline (2% positive rate)</text>

      <Box x={14} y={32} w={144} h={90} title="YOLOX-nano" lines={["416 px crop (Otsu", "fallback), removes", "black background"]} />
      <Arrow fig="rsna-mammo" x1={160} y1={77} x2={184} y2={77} />

      <Box x={188} y={32} w={164} h={90} title="2048 × 1024 Input" lines={["14.2× pixels vs 384²", "keeps calcifications", "+ 5 external datasets"]} />
      <Arrow fig="rsna-mammo" x1={354} y1={77} x2={378} y2={77} />

      <Box x={382} y={32} w={166} h={90} title="4× ConvNeXt-Small" tone="accent" lines={["global max pooling", "pos target 0.8, neg 0", "1:7 batch sampler"]} />
      <Arrow fig="rsna-mammo" x1={550} y1={77} x2={574} y2={77} />

      <Box x={578} y={32} w={132} h={90} title="Cutoff 0.31" lines={["mean over views", "pF1: 0.55 private", "(0.34 → 0.53)"]} />

      {/* Divider */}
      <line x1={14} y1={138} x2={706} y2={138} className="dg-guide" />

      {/* Bottom: Feature-map pooling comparison */}
      <text x={14} y={160} className="dg-title">2 · Why global max pooling beats average pooling on a 64 × 32 (HW = 2,048) feature map</text>

      {/* Mini grid with 1 lesion cell */}
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 10 }).map((__, c) => (
          <rect
            key={`${r}-${c}`}
            x={gx + c * cell}
            y={gy + r * cell}
            width={cell}
            height={cell}
            className={r === 2 && c === 6 ? "dg-cell-on" : "dg-cell"}
          />
        )),
      )}
      <text x={gx + 70} y={266} className="dg-faint" textAnchor="middle">1 lesion cell (a) among 2,047 normal (b)</text>

      <Arrow fig="rsna-mammo" x1={170} y1={214} x2={212} y2={200} />
      <Arrow fig="rsna-mammo" x1={170} y1={214} x2={212} y2={238} />

      <rect x={216} y={178} width={236} height={36} rx={6} className="dg-box" />
      <text x={228} y={200} className="dg-small">Average pool: b + (a − b) / 2,048  (diluted)</text>

      <rect x={216} y={222} width={236} height={36} rx={6} className="dg-box dg-box-accent" />
      <text x={228} y={244} className="dg-title">Max pool: a  (MIL rule in one pass)</text>

      <Box
        x={472}
        y={174}
        w={236}
        h={90}
        title="Threshold Effect on pF1"
        lines={["binarising zeroes 98% small pFP", "optimal F1 cutoff ≈ F1 / 2 ≈ 0.25", "soft pos target 0.8 caps logit"]}
      />
    </Svg>
  );
}

export function RsnaIchSequence() {
  return (
    <Svg
      id="rsna-ich"
      width={720}
      height={268}
      label="RSNA 2019 intracranial haemorrhage winning architecture: head CT slices ordered by ImagePositionPatient[2] enter 2D CNNs (SE-ResNeXt-101, DenseNet-169/121) using three CT windows and 2.5D adjacent slices; Sequence Model 1 runs MLP and recurrent layers over concatenated embeddings, and Sequence Model 2 fuses CNN logits, Seq 1 outputs, and slice spacing delta z_t via 1D CNN and recurrent layers (0.04383 private log loss)."
    >
      {/* Top: Slice stack + 2D CNN */}
      <Box
        x={12}
        y={24}
        w={144}
        h={146}
        title="Ordered Slices"
        lines={["sorted by z_t", "(24–60 slices/scan)", "3-channel inputs:", "• 3 CT windows", "• or 3 adj. slices"]}
      />
      <Arrow fig="rsna-ich" x1={158} y1={97} x2={182} y2={97} />

      <Box
        x={186}
        y={24}
        w={144}
        h={146}
        title="1 · 2D CNNs"
        lines={["SE-ResNeXt-101", "DenseNet-169 (256)", "DenseNet-121 (512)", "→ embeddings e_t", "→ 6 logits s_t"]}
      />

      <Arrow fig="rsna-ich" x1={332} y1={68} x2={364} y2={62} />
      <Arrow fig="rsna-ich" x1={332} y1={128} x2={364} y2={146} />

      {/* Stage 2 sequence models */}
      <Box
        x={368}
        y={18}
        w={182}
        h={74}
        title="Seq 1 · Embeddings"
        lines={["concat [e_t⁽¹⁾ … e_t⁽ᴹ⁾]", "MLP + RNN → 6 logits o_t"]}
      />
      <Arrow fig="rsna-ich" x1={459} y1={94} x2={459} y2={108} />

      <Box
        x={368}
        y={112}
        w={182}
        h={90}
        title="Seq 2 · Logits + Δz_t"
        tone="accent"
        lines={["CNN logits + o_t + Δz_t", "1D CNN + RNN along scan", "end-to-end with Seq 1"]}
      />

      <Arrow fig="rsna-ich" x1={552} y1={157} x2={578} y2={157} />

      <Box
        x={582}
        y={58}
        w={128}
        h={144}
        title="6 Labels / Slice"
        lines={["epidural", "subdural", "subarachnoid", "intraparench.", "intraventric.", "+ any (0.04383)"]}
      />

      {/* Bottom stage-1 progression strip */}
      <text x={12} y={228} className="dg-title">Stage-1 public log loss progression (−10% from sequence continuity)</text>
      <rect x={12} y={238} width={186} height={20} className="dg-seg dg-seg-a" />
      <rect x={198} y={238} width={174} height={20} className="dg-seg dg-seg-b" />
      <rect x={372} y={238} width={166} height={20} className="dg-seg dg-seg-c" />
      <rect x={538} y={238} width={172} height={20} className="dg-cell-on" />
      <text x={105} y={252} className="dg-small" textAnchor="middle">4× 2D CNN: 0.060</text>
      <text x={285} y={252} className="dg-small" textAnchor="middle">+ 1D CNN stack: 0.057</text>
      <text x={455} y={252} className="dg-small" textAnchor="middle">+ GRU &amp; Δz_t: 0.056</text>
      <text x={624} y={252} className="dg-small" textAnchor="middle">+ Seq 1: 0.054</text>
    </Svg>
  );
}

export function RsnaPeResizeGru() {
  const xs = [10, 174, 344, 524];
  return (
    <Svg
      id="rsna-pe"
      width={720}
      height={252}
      label="Guanshuo Xu RSNA-STR pulmonary embolism pipeline: an EfficientNet-B0 localiser crops the lungs, SE-ResNeXt-50/101 encodes 3 adjacent slices in 1 epoch to 2048-dim embeddings, OpenCV linear resizing maps 100-1000+ slices to fixed length M=192 with first-order differences, a bidirectional GRU outputs per-slice PE logits and attention+max pooled exam labels, and minimum-KL post-processing enforces label consistency."
    >
      <Box
        x={xs[0]}
        y={22}
        w={140}
        h={144}
        title="1 · Crop + Slice"
        lines={["EffNet-B0 lung box", "3 adjacent slices", "(576 px, PE win)", "SE-ResNeXt-50/101", "1 epoch (AUC 0.964)"]}
      />
      <Box
        x={xs[1]}
        y={22}
        w={146}
        h={144}
        title="2 · Resize to M"
        tone="accent"
        lines={["n ∈ [100, 1000+]", "cv2.resize along z", "→ M = 192 × 2048", "concat [e, e−e₋₁,", "  e−e₊₁] (3 × 2048)"]}
      />
      <Box
        x={xs[2]}
        y={22}
        w={156}
        h={144}
        title="3 · BiGRU Study"
        tone="accent"
        lines={["1× bidirectional GRU", "slice head: M → n", "  (inverse resize)", "exam head: [att; max]", "→ 9 exam labels"]}
      />
      <Box
        x={xs[3]}
        y={22}
        w={186}
        h={144}
        title="4 · Consistency Repair"
        lines={["rules forbid conflict", "(neg > 0.5 vs pos slice)", "compare nearest neg vs", "pos consistent config", "pick lower expected loss"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="rsna-pe" x1={xs[i] + (i === 0 ? 142 : i === 1 ? 148 : 158)} y1={94} x2={xs[i + 1] - 4} y2={94} />
      ))}

      {/* Bottom consistency rules strip */}
      <text x={10} y={196} className="dg-title">Two valid regimes enforced by minimum-KL post-processing</text>
      <rect x={10} y={208} width={344} height={24} className="dg-seg dg-seg-a" />
      <rect x={362} y={208} width={348} height={24} className="dg-seg dg-seg-b" />
      <text x={182} y={224} className="dg-small" textAnchor="middle">Negative / Indeterminate: all slices ≤ 0.5, all PE exam labels ≤ 0.5</text>
      <text x={536} y={224} className="dg-small" textAnchor="middle">Positive: ≥1 slice &gt; 0.5, 1 RV/LV, ≥1 location, ≤1 chronicity</text>
    </Svg>
  );
}

export function SiimIsicMulticlassRank() {
  return (
    <Svg
      id="siim-isic"
      width={720}
      height={254}
      label="Team All Data Are Ext SIIM-ISIC melanoma pipeline: ISIC 2018, 2019, and 2020 datasets are pooled with patient-grouped triple-stratified folds; CNN backbones (EfficientNet-B3 to B7, SE-ResNeXt-101, ResNeSt-101) with optional 14-feature metadata branches predict 9 diagnosis classes (+0.01 AUC over binary); ensembles are selected by cv_all (0.9845) and combined by percentile rank averaging across 5 folds and 8 TTA views (0.9490 private AUC)."
    >
      <Box
        x={12}
        y={22}
        w={152}
        h={144}
        title="ISIC 2018–2020"
        lines={["33,126 (2020) +", "25,331 (2019) + 2018", "patient-grouped", "triple-stratified", "leak-free folds"]}
      />
      <Arrow fig="siim-isic" x1={166} y1={94} x2={192} y2={94} />

      <Box
        x={196}
        y={22}
        w={172}
        h={144}
        title="9-Class Diagnosis"
        tone="accent"
        lines={["EffNet-B3–B7, ResNeSt,", "SE-ResNeXt (384–896)", "+ opt. 14-feat meta", "MEL vs 8 benign classes", "score = P(MEL) (+0.01)"]}
      />
      <Arrow fig="siim-isic" x1={370} y1={94} x2={396} y2={94} />

      <Box
        x={400}
        y={22}
        w={146}
        h={144}
        title="Select by cv_all"
        lines={["public LB ~60 pos", "→ SD ≈ 0.020", "cv_all has many", "more melanomas", "(0.9845 vs 0.9638)"]}
      />
      <Arrow fig="siim-isic" x1={548} y1={94} x2={572} y2={94} />

      <Box
        x={576}
        y={22}
        w={134}
        h={144}
        title="Rank Average"
        tone="accent"
        lines={["5 folds × 8 TTA", "rank(pct=True)", "equalises model", "score scales", "private: 0.9490"]}
      />

      {/* Bottom selection discipline comparison */}
      <text x={12} y={196} className="dg-title">Validation discipline: larger multi-year CV beat public-LB selection</text>
      <rect x={12} y={208} width={346} height={24} className="dg-cell-on" />
      <rect x={366} y={208} width={344} height={24} className="dg-seg dg-seg-a" />
      <text x={185} y={224} className="dg-small" textAnchor="middle">Chosen by cv_all: public 0.9442 → private 0.9490 (1st)</text>
      <text x={538} y={224} className="dg-small" textAnchor="middle">Chosen by cv_2020: public 0.9494 → private 0.9481 (3rd)</text>
    </Svg>
  );
}

export function UwMadisonGiFusion() {
  return (
    <Svg
      id="uw-gi"
      width={720}
      height={268}
      label="Team nccsm UW-Madison GI tract segmentation pipeline: Stage 1 classification U-Nets gate each slice per organ using a >12 pixels above 0.6 rule so empty slices output empty masks without triggering the Dice=0 and 3D Hausdorff penalty; positive slices are segmented by 2.5D stride-2 U-Nets and UPerNets fused 0.6/0.4 in logit space with 3D MONAI SegResNets and thresholded at 0.4."
    >
      <Box
        x={12}
        y={58}
        w={136}
        h={144}
        title="MR-Linac Scan"
        lines={["~144 axial slices", "3 GI organs:", "• stomach", "• small bowel", "• large bowel"]}
      />
      <Arrow fig="uw-gi" x1={150} y1={130} x2={176} y2={130} />

      <Box
        x={180}
        y={58}
        w={156}
        h={144}
        title="Stage 1 · CLS Gate"
        tone="accent"
        lines={["4× EffNet-B4–B7", "U-Net classifiers", ">12 px above 0.6?", "NO → empty mask", "(avoids Dice=0 cliff)"]}
      />

      <Arrow fig="uw-gi" x1={338} y1={104} x2={374} y2={70} />
      <Arrow fig="uw-gi" x1={338} y1={156} x2={374} y2={192} />

      <Box
        x={378}
        y={16}
        w={188}
        h={108}
        title="2 · 2.5D Seg (w = 0.6)"
        lines={["stride-2: (i−2, i, i+2)", "5× U-Net + 2× UPerNet", "BCE:Dice 1:3 + elastic", "2.5D public: 0.889"]}
      />
      <Box
        x={378}
        y={140}
        w={188}
        h={108}
        title="3 · 3D Seg (w = 0.4)"
        lines={["3× MONAI SegResNet", "filters: 12 / 20 / 32", "whole-volume context", "3D baseline: 0.877"]}
      />

      <Arrow fig="uw-gi" x1={568} y1={70} x2={598} y2={116} />
      <Arrow fig="uw-gi" x1={568} y1={192} x2={598} y2={144} />

      <Box
        x={602}
        y={58}
        w={108}
        h={144}
        title="Logit Fuse"
        tone="accent"
        lines={["0.6 z_2.5D", "+ 0.4 z_3D", "cutoff 0.4", "0.4 Dice +", "0.6 (1−HD)"]}
      />
    </Svg>
  );
}
