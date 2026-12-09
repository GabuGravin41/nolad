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
