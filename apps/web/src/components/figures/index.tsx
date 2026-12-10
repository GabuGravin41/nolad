import type { ReactNode } from "react";
import { AneurysmCircleOfWillis, AneurysmMaskedPooling, AneurysmPipeline } from "./aneurysm";
import {
  BiohubLineage,
  ClimSimColumn,
  ContrailsPixelShift,
  IceCubeGeometry,
  VesuviusDepthInvariance,
} from "./science";
import {
  EediRetrievalRerank,
  NflMultimodalContact,
  OptiverAuctionFusion,
  OttoTwoStage,
} from "./applied";
import {
  Aimo2Pipeline,
  AslSqueezeformer,
  BelkaSmilesStages,
  Cafa5OntologyEnsemble,
  CmiSleepDetection,
  RibonanzaBppmAttention,
} from "./bioscience";
import {
  PandaDenoising,
  RsnaCspineTwoStage,
  RsnaIchSequence,
  RsnaMammoMaxPool,
  RsnaPeResizeGru,
  SiimIsicMulticlassRank,
  UbcOceanChowder,
  UwMadisonGiFusion,
} from "./clinical";
import {
  AmexStatementStack,
  ArcArchitectsTtt,
  ArielExoplanetGll,
  BengaliWhisperBpe,
  BiomasstersSarOptical,
  CgiarMaizeIndices,
  FeedbackEllMcrmse,
  KuzushijiCascadeHrnet,
  LuxAiGridnetImpala,
  M5DrfamPooling,
} from "./diverse";
import {
  AirqoKampalaPm25,
  AmazonKdd23Session,
  Brats2020NnunetRegions,
  KelpWantedEnsemble,
  MagnetDstBilstm,
  StacOverflowFlood,
} from "./communities";

/** Figures drawn for Nolad, referenced from MDX by id. */
const registry: Record<string, () => ReactNode> = {
  "aneurysm-circle-of-willis": AneurysmCircleOfWillis,
  "aneurysm-pipeline": AneurysmPipeline,
  "aneurysm-masked-pooling": AneurysmMaskedPooling,
  "vesuvius-depth-invariance": VesuviusDepthInvariance,
  "contrails-pixel-shift": ContrailsPixelShift,
  "icecube-geometry": IceCubeGeometry,
  "climsim-column": ClimSimColumn,
  "biohub-lineage": BiohubLineage,
  "eedi-retrieval-rerank": EediRetrievalRerank,
  "otto-two-stage": OttoTwoStage,
  "optiver-auction-fusion": OptiverAuctionFusion,
  "nfl-multimodal-contact": NflMultimodalContact,
  "cmi-sleep-detection": CmiSleepDetection,
  "asl-squeezeformer": AslSqueezeformer,
  "aimo2-cot-tir-serving": Aimo2Pipeline,
  "cafa5-ontology-ensemble": Cafa5OntologyEnsemble,
  "belka-smiles-stages": BelkaSmilesStages,
  "ribonanza-bppm-attention": RibonanzaBppmAttention,
  "ubc-ocean-chowder": UbcOceanChowder,
  "panda-tile-denoising": PandaDenoising,
  "rsna-cspine-twostage": RsnaCspineTwoStage,
  "rsna-mammo-maxpool": RsnaMammoMaxPool,
  "rsna-ich-sequence": RsnaIchSequence,
  "rsna-pe-resize-gru": RsnaPeResizeGru,
  "siim-isic-multiclass-rank": SiimIsicMulticlassRank,
  "uw-madison-gi-fusion": UwMadisonGiFusion,
  "m5-drfam-pooling": M5DrfamPooling,
  "amex-statement-stack": AmexStatementStack,
  "feedback-ell-mcrmse": FeedbackEllMcrmse,
  "bengali-whisper-bpe": BengaliWhisperBpe,
  "arc-architects-ttt": ArcArchitectsTtt,
  "ariel-exoplanet-gll": ArielExoplanetGll,
  "lux-ai-gridnet-impala": LuxAiGridnetImpala,
  "kuzushiji-cascade-hrnet": KuzushijiCascadeHrnet,
  "biomassters-sar-optical": BiomasstersSarOptical,
  "cgiar-maize-indices": CgiarMaizeIndices,
  "magnet-dst-bilstm": MagnetDstBilstm,
  "kelp-wanted-ensemble": KelpWantedEnsemble,
  "stac-overflow-flood": StacOverflowFlood,
  "airqo-kampala-pm25": AirqoKampalaPm25,
  "amazon-kdd23-session": AmazonKdd23Session,
  "brats2020-nnunet-regions": Brats2020NnunetRegions,
};

export const diagramIds = Object.keys(registry);

export function Diagram({ id, caption, credit }: { id: string; caption: string; credit?: string }) {
  const Draw = registry[id];
  if (!Draw) {
    return (
      <div className="callout callout-caution">
        <p className="callout-title">Missing figure</p>
        <div className="callout-body">No figure with id “{id}”.</div>
      </div>
    );
  }
  return (
    <figure className="figure">
      <div className="figure-body">
        <Draw />
      </div>
      <figcaption>
        {caption}
        {credit ? <span className="figure-credit"> {credit}</span> : null}
      </figcaption>
    </figure>
  );
}
