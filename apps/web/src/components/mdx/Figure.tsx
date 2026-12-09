import type { ReactNode } from "react";

export function Figure({ caption, children }: { caption?: string; children: ReactNode }) {
  return (
    <figure className="figure">
      <div className="figure-body">{children}</div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function Facts({ items }: { items: [string, string][] }) {
  return (
    <dl className="facts">
      {items.map(([k, v]) => (
        <div key={k} className="fact">
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function MediaFigure({
  src,
  alt,
  caption,
  credit,
  license,
  sourceUrl,
  maxWidth,
}: {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  license: string;
  sourceUrl: string;
  maxWidth?: number;
}) {
  return (
    <figure className="figure media-figure">
      <div className="figure-body media-figure-body">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="media-figure-img"
          style={maxWidth ? { maxWidth } : undefined}
        />
      </div>
      <figcaption>
        {caption}{" "}
        <span className="figure-meta">
          Image: {credit} ({license},{" "}
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
            source
          </a>
          ).
        </span>
      </figcaption>
    </figure>
  );
}

export function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <p className="source-link">
      Source:{" "}
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    </p>
  );
}
