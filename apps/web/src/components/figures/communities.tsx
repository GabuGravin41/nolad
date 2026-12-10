import { Arrow, Box, Svg } from "./primitives";

export function MagnetDstBilstm() {
  const xs = [10, 184, 366, 548];
  return (
    <Svg
      id="magnet-dst"
      width={720}
      height={254}
      label="Ammar Ali 1st-place DrivenData MagNet pipeline: real-time DSCOVR/ACE solar-wind plasma and IMF telemetry aggregated hourly with frequency imputation feeds a Bidirectional LSTM connected to a Bidirectional GRU and three dense layers to forecast geomagnetic Dst at t and t+1, scoring 11.131 nT private RMSE and 5.9 nT on unseen post-competition NOAA data."
    >
      <Box
        x={xs[0]}
        y={22}
        w={150}
        h={144}
        title="1 · L1 Solar Wind"
        lines={["DSCOVR &amp; ACE", "IMF B_x, B_y, B_z,", "speed, density,", "temperature +", "sunspot number"]}
      />
      <Box
        x={xs[1]}
        y={22}
        w={158}
        h={144}
        title="2 · Hourly Window"
        lines={["drop sat. position", "1-hour aggregations", "simple frequency", "imputation for", "telemetry gaps"]}
      />
      <Box
        x={xs[2]}
        y={22}
        w={158}
        h={144}
        title="3 · BiLSTM → BiGRU"
        tone="accent"
        lines={["Bidirectional LSTM", "connected to", "Bidirectional GRU", "→ flatten + 3 dense", "sequence layers"]}
      />
      <Box
        x={xs[3]}
        y={22}
        w={162}
        h={144}
        title="4 · Dst Forecast"
        tone="accent"
        lines={["Dst(t) &amp; Dst(t+1)", "private: 11.131 nT", "unseen NOAA test:", "5.9 nT (beats NCEI", "benchmark 6.5 nT)"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="magnet-dst" x1={xs[i] + (i === 0 ? 152 : 160)} y1={94} x2={xs[i + 1] - 4} y2={94} />
      ))}

      <text x={10} y={196} className="dg-title">Post-competition NOAA unseen verification (DrivenData MIT solution)</text>
      <rect x={10} y={208} width={344} height={24} className="dg-seg dg-seg-a" />
      <rect x={362} y={208} width={348} height={24} className="dg-cell-on" />
      <text x={182} y={224} className="dg-small" textAnchor="middle">NOAA NCEI experimental benchmark: 6.5 nT RMSE</text>
      <text x={536} y={224} className="dg-small" textAnchor="middle">1st place (Ammar Ali BiLSTM–BiGRU): 5.9 nT RMSE</text>
    </Svg>
  );
}

export function KelpWantedEnsemble() {
  return (
    <Svg
      id="kelp-wanted"
      width={720}
      height={264}
      label="Team Epoch IV 1st-place DrivenData Kelp Wanted pipeline: 350x350 Landsat multispectral chips around the Falkland Islands enter diverse segmentation backbones (VGG-UNet, SwinUNetR, ConvNeXt) alongside XGBoost spectral features, fused by weighted logit averaging and validation-tuned Dice thresholding to reach 0.7332 private Dice."
    >
      <Box
        x={12}
        y={54}
        w={150}
        h={148}
        title="Landsat Tile"
        lines={["350 × 350 px chip", "Falkland Islands", "SWIR, NIR, RGB,", "DEM + cloud mask", "Floating Forests GT"]}
      />

      <Arrow fig="kelp-wanted" x1={164} y1={96} x2={198} y2={58} />
      <Arrow fig="kelp-wanted" x1={164} y1={128} x2={198} y2={128} />
      <Arrow fig="kelp-wanted" x1={164} y1={160} x2={198} y2={198} />

      <Box x={202} y={16} w={184} h={64} title="VGG-UNet + ConvNeXt" lines={["multi-scale CNN decoders"]} />
      <Box x={202} y={96} w={184} h={64} title="SwinUNetR" tone="accent" lines={["hierarchical window attn"]} />
      <Box x={202} y={176} w={184} h={64} title="XGBoost Pixel Feats" lines={["spectral band interactions"]} />

      <Arrow fig="kelp-wanted" x1={388} y1={48} x2={426} y2={112} />
      <Arrow fig="kelp-wanted" x1={388} y1={128} x2={426} y2={128} />
      <Arrow fig="kelp-wanted" x1={388} y1={208} x2={426} y2={144} />

      <Box
        x={430}
        y={54}
        w={146}
        h={148}
        title="Logit Blend"
        tone="accent"
        lines={["weighted average", "over raw logits", "tuned on OOF CV", "preserves model", "sharpness"]}
      />
      <Arrow fig="kelp-wanted" x1={578} y1={128} x2={602} y2={128} />

      <Box
        x={606}
        y={54}
        w={104}
        h={148}
        title="Dice Mask"
        lines={["tuned cutoff", "public:", "0.7237", "private:", "0.7332"]}
      />
    </Svg>
  );
}

export function StacOverflowFlood() {
  return (
    <Svg
      id="stac-flood"
      width={720}
      height={264}
      label="Team Moscow Hares 1st-place DrivenData STAC Overflow pipeline: Sentinel-1 VV/VH SAR radar chips and NASADEM elevation bands feed both U-Net semantic segmentation models and CatBoost pixel classifiers, combined via element-wise maximum fusion rather than simple averaging to reach 0.809 private IoU."
    >
      <Box
        x={12}
        y={54}
        w={154}
        h={148}
        title="STAC Radar + DEM"
        lines={["Sentinel-1 SAR", "(VV, VH polaris.)", "+ NASADEM elev.", "Planetary Computer", "all-weather floods"]}
      />

      <Arrow fig="stac-flood" x1={168} y1={102} x2={204} y2={68} />
      <Arrow fig="stac-flood" x1={168} y1={154} x2={204} y2={190} />

      <Box
        x={208}
        y={16}
        w={198}
        h={106}
        title="Branch A · U-Net Family"
        tone="accent"
        lines={["spatial context over SAR", "detects dark specular water", "clean river &amp; flood edges", "handles radar speckle"]}
      />
      <Box
        x={208}
        y={138}
        w={198}
        h={106}
        title="Branch B · CatBoost GBDT"
        lines={["tabular radar + DEM stats", "sharp backscatter &amp; slope", "thresholds per pixel", "complements CNN features"]}
      />

      <Arrow fig="stac-flood" x1={408} y1={68} x2={446} y2={114} />
      <Arrow fig="stac-flood" x1={408} y1={190} x2={446} y2={146} />

      <Box
        x={450}
        y={54}
        w={136}
        h={148}
        title="Max Fusion"
        tone="accent"
        lines={["max(p_UNet,", "  p_CatBoost)", "beats plain mean", "captures missed", "shallow floods"]}
      />
      <Arrow fig="stac-flood" x1={588} y1={128} x2={610} y2={128} />

      <Box
        x={614}
        y={54}
        w={96}
        h={148}
        title="IoU Map"
        lines={["public:", "0.899", "private:", "0.809", "(1st, MIT)"]}
      />
    </Svg>
  );
}

export function AirqoKampalaPm25() {
  const xs = [10, 184, 366, 548];
  return (
    <Svg
      id="airqo-pm25"
      width={720}
      height={254}
      label="Zindi AirQo Ugandan Air Quality Forecast Challenge pipeline: low-cost urban sensor streams across 5 Kampala sites plus hourly weather sequences undergo missing-hour interpolation, diurnal/rush-hour lag engineering, and multi-horizon gradient boosting to forecast 25-hour PM2.5 concentrations at 31.98 private RMSE."
    >
      <Box
        x={xs[0]}
        y={22}
        w={150}
        h={144}
        title="1 · Kampala Nodes"
        lines={["5 AirQo sites", "past hourly PM2.5", "+ temp, humidity,", "wind, precip logs", "sparse sensor gaps"]}
      />
      <Box
        x={xs[1]}
        y={22}
        w={158}
        h={144}
        title="2 · Diurnal &amp; Lags"
        lines={["hour-of-day cycle", "(morning/eve rush)", "rolling PM2.5 stats", "weather dispersion", "&amp; rain washout"]}
      />
      <Box
        x={xs[2]}
        y={22}
        w={158}
        h={144}
        title="3 · GBDT Ensemble"
        tone="accent"
        lines={["LightGBM, CatBoost", "&amp; XGBoost models", "site-aware target", "encoding + CV", "RMSE objective"]}
      />
      <Box
        x={xs[3]}
        y={22}
        w={162}
        h={144}
        title="4 · 25-h PM2.5"
        tone="accent"
        lines={["next 25 hours of", "PM2.5 (μg/m³)", "per Kampala site", "private RMSE:", "31.98 (1st place)"]}
      />
      {[0, 1, 2].map((i) => (
        <Arrow key={i} fig="airqo-pm25" x1={xs[i] + (i === 0 ? 152 : 160)} y1={94} x2={xs[i + 1] - 4} y2={94} />
      ))}

      <text x={10} y={196} className="dg-title">Physical drivers of urban PM2.5 in Kampala (Makerere AirQo network)</text>
      <rect x={10} y={208} width={232} height={24} className="dg-seg dg-seg-a" />
      <rect x={248} y={208} width={226} height={24} className="dg-seg dg-seg-b" />
      <rect x={480} y={208} width={230} height={24} className="dg-seg dg-seg-c" />
      <text x={126} y={224} className="dg-small" textAnchor="middle">Traffic &amp; biomass peaks</text>
      <text x={361} y={224} className="dg-small" textAnchor="middle">Nocturnal boundary inversion</text>
      <text x={595} y={224} className="dg-small" textAnchor="middle">Rainfall &amp; wind dispersion</text>
    </Svg>
  );
}

export function AmazonKdd23Session() {
  return (
    <Svg
      id="amazon-kdd23"
      width={720}
      height={266}
      label="NVIDIA Merlin 1st-place AIcrowd Amazon KDD Cup 2023 pipeline: multilingual shopping sessions across 6 locales generate candidates via parallel co-visitation graphs, contrastive neural embeddings, and multilingual Transformers, reranked by XGBoost and CatBoost and ensembled with cross-locale transfer to maximise MRR."
    >
      <Box
        x={12}
        y={54}
        w={144}
        h={148}
        title="Amazon-M2"
        lines={["multilingual", "sessions (6 loc:", "DE, JP, UK +", "ES, FR, IT)", "product text"]}
      />

      <Arrow fig="amazon-kdd23" x1={158} y1={94} x2={192} y2={58} />
      <Arrow fig="amazon-kdd23" x1={158} y1={128} x2={192} y2={128} />
      <Arrow fig="amazon-kdd23" x1={158} y1={162} x2={192} y2={198} />

      <Box x={196} y={16} w={194} h={64} title="1a · Co-Visitation" lines={["item-to-item transitions"]} />
      <Box x={196} y={96} w={194} h={64} title="1b · Embeddings" lines={["contrastive item similarity"]} />
      <Box x={196} y={176} w={194} h={64} title="1c · Transformers" tone="accent" lines={["multi-task seq + text attrs"]} />

      <Arrow fig="amazon-kdd23" x1={392} y1={48} x2={430} y2={112} />
      <Arrow fig="amazon-kdd23" x1={392} y1={128} x2={430} y2={128} />
      <Arrow fig="amazon-kdd23" x1={392} y1={208} x2={430} y2={144} />

      <Box
        x={434}
        y={54}
        w={146}
        h={148}
        title="2 · GBDT Rerank"
        tone="accent"
        lines={["XGBoost &amp;", "CatBoost rankers", "over merged pool", "+ cross-locale", "transfer feats"]}
      />
      <Arrow fig="amazon-kdd23" x1={582} y1={128} x2={606} y2={128} />

      <Box
        x={610}
        y={54}
        w={100}
        h={148}
        title="3 · MRR"
        lines={["top-100", "next-item", "ranking", "swept all", "main tracks"]}
      />
    </Svg>
  );
}

export function Brats2020NnunetRegions() {
  return (
    <Svg
      id="brats2020"
      width={720}
      height={262}
      label="Fabian Isensee et al. 1st-place MICCAI BraTS 2020 nnU-Net architecture: 4 co-registered 3D MRI modalities (T1, T1c, T2, FLAIR) undergo aggressive augmentation and region-based 3D nnU-Net training predicting nested Whole Tumor (88.95% Dice), Tumor Core (85.06% Dice), and Enhancing Tumor (82.03% Dice) directly, followed by small-component ET post-processing."
    >
      <Box
        x={12}
        y={32}
        w={148}
        h={142}
        title="4-Modal 3D MRI"
        lines={["skull-stripped", "1 mm³ co-reg.:", "• T1 &amp; T1c", "• T2 &amp; FLAIR", "+ heavy aug."]}
      />
      <Arrow fig="brats2020" x1={162} y1={103} x2={188} y2={103} />

      <Box
        x={192}
        y={32}
        w={164}
        h={142}
        title="3D nnU-Net Core"
        tone="accent"
        lines={["self-configured", "3D U-Net + batch", "Dice + BCE loss", "region targets", "instead of softmax"]}
      />
      <Arrow fig="brats2020" x1={358} y1={103} x2={384} y2={103} />

      <Box
        x={388}
        y={32}
        w={168}
        h={142}
        title="Nested Regions"
        tone="accent"
        lines={["WT: edema+core+ET", "  Dice 88.95%", "TC: core + ET", "  Dice 85.06%", "ET: Dice 82.03%"]}
      />
      <Arrow fig="brats2020" x1={558} y1={103} x2={582} y2={103} />

      <Box
        x={586}
        y={32}
        w={124}
        h={142}
        title="ET Filter"
        lines={["remove tiny", "false-pos ET", "below volume", "cutoff (guards", "empty-ET cliff)"]}
      />

      {/* Nested hierarchy bar */}
      <text x={12} y={206} className="dg-title">Direct region-based supervision mirrors BraTS evaluation hierarchy (ET ⊂ TC ⊂ WT)</text>
      <rect x={12} y={218} width={698} height={24} className="dg-seg dg-seg-a" />
      <rect x={252} y={218} width={458} height={24} className="dg-seg dg-seg-b" />
      <rect x={478} y={218} width={232} height={24} className="dg-cell-on" />
      <text x={132} y={234} className="dg-small" textAnchor="middle">Whole Tumor (88.95% · 8.50 mm)</text>
      <text x={365} y={234} className="dg-small" textAnchor="middle">Tumor Core (85.06% · 17.34 mm)</text>
      <text x={594} y={234} className="dg-small" textAnchor="middle">Enhancing (82.03% · 17.81 mm)</text>
    </Svg>
  );
}
