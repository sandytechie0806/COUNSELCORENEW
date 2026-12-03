"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

interface ImageWithSkeletonProps {
  src?: string | null;
  alt: string;
  /** Container classes (must establish fixed dimensions or aspect ratio to prevent layout shift) */
  containerClassName?: string;
  /** Image element classes */
  className?: string;
  /** Initials fallback rendered on error or empty src */
  fallbackText?: string;
  /** Custom fallback node when error occurs or src is missing */
  fallbackNode?: React.ReactNode;
  /** Render using next/image fill instead of standard img */
  useNextImage?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  quality?: number;
  unoptimized?: boolean;
  onDark?: boolean;
}

/**
 * Image wrapper with fixed container size, pure-CSS shimmer placeholder until onLoad,
 * and initials/icon fallback on error. Prevents layout shift (CLS = 0).
 */
export default function ImageWithSkeleton({
  src,
  alt,
  containerClassName = "relative w-full h-full overflow-hidden",
  className = "w-full h-full object-cover",
  fallbackText,
  fallbackNode,
  useNextImage = false,
  fill = false,
  width,
  height,
  priority = false,
  quality,
  unoptimized = false,
  onDark = false,
}: ImageWithSkeletonProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
    if (!src) {
      setLoaded(true);
      return;
    }
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const showFallback = !src || hasError;

  return (
    <div className={containerClassName}>
      {!showFallback && !loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-10 ${onDark ? "skeleton-on-dark" : "skeleton"}`}
        />
      )}

      {showFallback ? (
        <div className="w-full h-full flex items-center justify-center">
          {fallbackNode ?? (
            <span className="font-bold select-none">
              {fallbackText || alt?.charAt(0)?.toUpperCase() || "?"}
            </span>
          )}
        </div>
      ) : useNextImage ? (
        <Image
          src={src}
          alt={alt}
          fill={fill}
          width={fill ? undefined : width}
          height={fill ? undefined : height}
          priority={priority}
          quality={quality}
          unoptimized={unoptimized}
          className={`${className} transition-opacity duration-200 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setHasError(true);
            setLoaded(true);
          }}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={`${className} transition-opacity duration-200 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setHasError(true);
            setLoaded(true);
          }}
        />
      )}
    </div>
  );
}
