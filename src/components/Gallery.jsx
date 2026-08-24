import React, { useEffect, useRef, useState } from 'react';
import { Camera, MapPin } from 'lucide-react';
import { getOptimizedPaths } from './imageUtils';
import { OptimizedImage } from './OptimizedImage';

const imagePaths = {
  drinkingWater: getOptimizedPaths('/optimized-images/drinking_water'),
  borehole: getOptimizedPaths('/optimized-images/borehole'),
  classroom: getOptimizedPaths('/optimized-images/classroom'),
  solarPanels: getOptimizedPaths('/optimized-images/solar_panels'),
  communityGathering: getOptimizedPaths('/optimized-images/community_gathering'),
};

const items = [
  {
    image: imagePaths.drinkingWater,
    title: 'Safe drinking water tap',
    loc: 'Kajiado County',
    gridClass: 'tall',
  },
  {
    image: imagePaths.borehole,
    title: 'Solar pump array installation',
    loc: 'Ildamat Village',
    gridClass: 'wide',
  },
  {
    image: imagePaths.classroom,
    title: 'Empowered learning and health',
    loc: 'Molo Primary School',
    gridClass: '',
  },
  {
    image: imagePaths.solarPanels,
    title: 'Clean energy for water grids',
    loc: 'Nairobi Rural Outposts',
    gridClass: '',
  },
  {
    image: imagePaths.communityGathering,
    title: 'Water management cooperative',
    loc: 'Machakos County',
    gridClass: 'wide',
  },
  {
    image: imagePaths.drinkingWater,
    title: 'Daily health checks at school',
    loc: 'Nakuru County',
    gridClass: '',
  },
];

export default function Gallery() {
  const containerRef = useRef(null);
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const el = containerRef.current.querySelector('.reveal');
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="gallery" ref={containerRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <Camera size={12} style={{ marginRight: '6px' }} />
            From the Field
          </div>
          <h2>Real Stories, Real Livelihoods</h2>
          <p>Every photo is taken directly by our program officers. No stock photos — just the real faces and projects your donations sustain.</p>
        </div>

        <div className="gallery-grid reveal">
                                  {items.map((item, idx) => (
                                    <div
                                      key={idx}
                                      className={`gallery-item ${item.gridClass}`}
                                      tabIndex={0}
                                      role="button"
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                          e.preventDefault();
                                          e.currentTarget.click();
                                        }
                                      }}
                                      onClick={() => setActiveItem(idx)}
                                    >
                                      <OptimizedImage
                                src={item.image.src}
                                avifSrc={item.image.avifSrc}
                                webpSrc={item.image.webpSrc}
                                alt={item.title}
                                width={400}
                                height={300}
                                loading="lazy"
                                decoding="async"
                                className="gallery-img"
                              />
                              <div className={`gallery-caption ${activeItem === idx ? 'visible' : ''}`}>
                                <span className="gallery-caption-title">{item.title}</span>
                                <span className="gallery-caption-location">
                                  <MapPin size={12} style={{ marginRight: '4px', display: 'inline', verticalAlign: 'middle' }} />
                                  {item.loc}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
              .gallery-grid {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                grid-auto-rows: 240px;
                gap: 20px;
              }

              .gallery-item {
                        border-radius: var(--radius-xl);
                        overflow: hidden;
                        position: relative;
                        cursor: pointer;
                        box-shadow: var(--shadow-sm);
                        border: 1px solid rgba(15, 27, 45, 0.08);
                        outline: none;
                      }

                      .gallery-item:focus-visible {
                        outline: none;
                        box-shadow: 0 0 0 3px var(--focus-ring), var(--shadow-sm);
                        border-color: var(--focus-ring);
                      }

                      .gallery-item.tall {
                grid-row: span 2;
              }

              .gallery-item.wide {
                grid-column: span 2;
              }

              .gallery-item img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                transition: transform 0.5s ease;
              }

              .gallery-item:hover img {
                transform: scale(1.04);
              }

              .gallery-caption {
                        position: absolute;
                        inset: 0;
                        background: linear-gradient(
                          to top,
                          rgba(15, 27, 45, 1.0) 0%,
                          rgba(15, 27, 45, 0.95) 30%,
                          rgba(15, 27, 45, 0.7) 60%,
                          rgba(15, 27, 45, 0.3) 85%,
                          transparent 100%
                        );
                        display: flex;
                        flex-direction: column;
                        justify-content: flex-end;
                        padding: 24px;
                        opacity: 0;
                        transition: opacity 0.3s ease;
                      }

              .gallery-item:hover .gallery-caption,
              .gallery-caption.visible {
                opacity: 1;
              }

              .gallery-caption-title {
                font-family: 'Outfit', sans-serif;
                color: var(--white);
                font-weight: 700;
                font-size: 15px;
                line-height: 1.3;
                margin-bottom: 6px;
              }

              .gallery-caption-location {
                font-size: 11px;
                color: var(--teal-glow);
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.5px;
              }

              @media (max-width: 1024px) {
                        .gallery-grid {
                          grid-template-columns: repeat(2, 1fr);
                          grid-auto-rows: 200px;
                        }
                        .gallery-item.tall {
                          grid-row: span 2;
                        }
                        .gallery-item.wide {
                          grid-column: span 2;
                        }
                        /* Touch-friendly: always show captions on tablet */
                        .gallery-caption {
                          opacity: 1;
                          background: linear-gradient(
                            to top,
                            rgba(15, 27, 45, 1.0) 0%,
                            rgba(15, 27, 45, 0.9) 40%,
                            rgba(15, 27, 45, 0.6) 70%,
                            transparent 100%
                          );
                        }
                      }

              @media (max-width: 480px) {
                .gallery-grid {
                  grid-template-columns: 1fr;
                  grid-auto-rows: 180px;
                }
                /* Touch-friendly: always show captions on mobile */
                .gallery-caption {
                  opacity: 1;
                  background: linear-gradient(
                    to top,
                    rgba(15, 27, 45, 1.0) 0%,
                    rgba(15, 27, 45, 0.95) 50%,
                    transparent 100%
                  );
                }
              }
            ` }} />
    </section>
  );
}
