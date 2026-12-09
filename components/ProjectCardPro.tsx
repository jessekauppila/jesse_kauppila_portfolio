/**
 * Project card
 *
 * - Media: nothing (no images), a single image, or the Webflow slider
 * - Title, tools and client
 * - Rich text description; on phones it shows a three-line preview with a
 *   "Read more" button, on wider screens it is always fully visible
 */

'use client';

import { useEffect, useRef, useState } from 'react';
import type { Project } from '@/types/project';
import RichTextRenderer from '@/components/RichText';

// Type declaration for Webflow global object
declare global {
  interface Window {
    Webflow?: {
      redraw?: {
        up?: () => void;
      };
    };
  }
}

const IMAGE_SIZES = '(max-width: 765px) 100vw, min(66vw, 860px)';

export default function ProjectCardPro({
  project,
}: {
  project: Project;
}) {
  const images = (project.images || []).filter((img) => img && img.src);
  const isSlider = images.length > 1;

  const sliderRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);

  const [slideIndex, setSlideIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  // True when the collapsed preview is hiding text (phones only)
  const [isClipped, setIsClipped] = useState(false);

  const altFor = (index: number) =>
    images.length > 1
      ? `${project.title}, image ${index + 1} of ${images.length}`
      : project.title;

  // Ask Webflow to (re)initialise the slider once it is in the DOM
  useEffect(() => {
    if (!isSlider || !sliderRef.current) return;

    const init = () =>
      setTimeout(() => {
        window.Webflow?.redraw?.up?.();
        window.dispatchEvent(new Event('resize'));
      }, 100);

    if (window.Webflow) {
      init();
      return;
    }
    const poll = setInterval(() => {
      if (window.Webflow) {
        clearInterval(poll);
        init();
      }
    }, 50);
    const giveUp = setTimeout(() => clearInterval(poll), 5000);
    return () => {
      clearInterval(poll);
      clearTimeout(giveUp);
    };
  }, [isSlider]);

  // Webflow marks the current dot with .w-active; mirror it as "3 / 8"
  useEffect(() => {
    const nav = sliderRef.current?.querySelector('.w-slider-nav');
    if (!isSlider || !nav) return;

    const sync = () => {
      const active = Array.from(nav.children).findIndex((dot) =>
        dot.classList.contains('w-active')
      );
      if (active >= 0) setSlideIndex(active);
    };
    const observer = new MutationObserver(sync);
    observer.observe(nav, {
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
      subtree: true,
    });
    sync();
    return () => observer.disconnect();
  }, [isSlider]);

  // Only offer "Read more" when the preview is actually cutting text off
  useEffect(() => {
    const el = descRef.current;
    if (!el) return;
    const measure = () => {
      if (isExpanded) return;
      setIsClipped(el.scrollHeight > el.clientHeight + 2);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, [isExpanded]);

  const hasDescription = Boolean(
    project.description || project.descriptionText
  );
  const descId = `desc-${project.slug}`;

  return (
    <article
      className={
        images.length === 0
          ? 'project-card project-card--text-only'
          : 'project-card'
      }
    >
      {images.length === 1 && (
        <div className="project-media">
          <img
            src={images[0].src}
            srcSet={images[0].srcSet}
            sizes={IMAGE_SIZES}
            alt={altFor(0)}
            className="slider-image"
          />
        </div>
      )}

      {isSlider && (
        <div
          ref={sliderRef}
          className="project-media slider-2 w-slider"
          data-delay="4000"
          data-animation="slide"
          data-autoplay="false"
          data-easing="ease"
          data-hide-arrows="false"
          data-disable-swipe="false"
          data-autoplay-limit="0"
          data-nav-spacing="3"
          data-duration="500"
          data-infinite="true"
        >
          <div className="w-slider-mask">
            {images.map((img, index) => (
              <div key={img.src + index} className="w-slide">
                <img
                  src={img.src}
                  srcSet={img.srcSet}
                  sizes={IMAGE_SIZES}
                  alt={altFor(index)}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="slider-image"
                />
              </div>
            ))}
          </div>
          <div className="w-slider-arrow-left">
            <div className="w-icon-slider-left"></div>
          </div>
          <div className="w-slider-arrow-right">
            <div className="w-icon-slider-right"></div>
          </div>
          <div className="w-slider-nav w-round"></div>
          <div className="slide-counter" aria-hidden="true">
            {slideIndex + 1} / {images.length}
          </div>
        </div>
      )}

      <div className="project-body">
        <div className="project-meta">
          <h3 className="project-title">{project.title}</h3>
          {project.scope && (
            <p className="project-fact">
              <strong>Tools:</strong> {project.scope}
            </p>
          )}
          {project.client && (
            <p className="project-fact">
              <strong>Client:</strong> {project.client}
            </p>
          )}
        </div>

        {hasDescription && (
          <div className="project-desc">
            <div
              id={descId}
              ref={descRef}
              className="project-desc_text"
              data-expanded={isExpanded}
              data-clipped={isClipped}
            >
              {project.description ? (
                <RichTextRenderer content={project.description} />
              ) : (
                <p style={{ whiteSpace: 'pre-line' }}>
                  {project.descriptionText}
                </p>
              )}
            </div>
            {(isClipped || isExpanded) && (
              <button
                type="button"
                className="project-desc_toggle"
                aria-expanded={isExpanded}
                aria-controls={descId}
                onClick={() => setIsExpanded(!isExpanded)}
              >
                {isExpanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
