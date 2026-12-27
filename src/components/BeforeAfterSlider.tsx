"use client";

import { useId, useState, type CSSProperties } from "react";
import type { ServiceComparison } from "@/data/service-media";

function SliderImage({
  src,
  mobileSrc,
  alt,
  width,
  height,
}: {
  src: string;
  mobileSrc: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <img
      src={src}
      srcSet={`${mobileSrc} 640w, ${src} ${width}w`}
      sizes="(max-width: 700px) 100vw, 680px"
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
    />
  );
}

export function BeforeAfterSlider({ comparison }: { comparison: ServiceComparison }) {
  const [value, setValue] = useState(50);
  const labelId = useId();

  return (
    <figure className="compare-figure">
      <figcaption className="compare-caption">
        <h2 id={labelId}>{comparison.heading}</h2>
        <span className="ai-badge">AI illustration</span>
      </figcaption>
      <p className="compare-kicker">{comparison.title}</p>
      <noscript>
        <img
          className="compare-fallback"
          src={comparison.staticSrc}
          alt={comparison.staticAlt}
          width={comparison.staticWidth}
          height={comparison.staticHeight}
        />
      </noscript>
      <div className="compare-slider" style={{ "--cut": `${value}%` } as CSSProperties}>
        <SliderImage
          src={comparison.after.src}
          mobileSrc={comparison.after.mobileSrc}
          alt={comparison.after.alt}
          width={comparison.width}
          height={comparison.height}
        />
        <div className="compare-before">
          <SliderImage
            src={comparison.before.src}
            mobileSrc={comparison.before.mobileSrc}
            alt={comparison.before.alt}
            width={comparison.width}
            height={comparison.height}
          />
        </div>
        <span className="compare-label compare-label-before">Before</span>
        <span className="compare-label compare-label-after">After</span>
        <div className="compare-grip" aria-hidden="true">
          <span>‹ ›</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          aria-labelledby={labelId}
          aria-valuetext={`${value}% before, ${100 - value}% after`}
          onChange={(event) => setValue(Number(event.target.value))}
        />
      </div>
      <p className="compare-disclosure">{comparison.caption}</p>
      <div className="compare-notes">
        <p>
          <strong>Before. </strong>
          {comparison.beforeLabel}
        </p>
        <p>
          <strong>After. </strong>
          {comparison.afterLabel}
        </p>
      </div>
    </figure>
  );
}
