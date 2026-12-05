'use client';

import { useEffect, useState } from 'react';
import { getMediaUrl } from '@/services/akademikService';

export default function HeroCarousel({ slides, nama, deskripsi }) {
  const slideList = slides && slides.length ? slides : [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slideList.length <= 1) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideList.length);
    }, 5000);
    return () => clearInterval(id);
  }, [slideList.length]);

  const activeSlide = slideList.length ? slideList[activeIndex] : null;

  return (
    <section className="hero hero-carousel">
      <div className="hero-slides">
        {slideList.length ? (
          slideList.map((slide, i) => (
            <div
              key={slide.id}
              className={`hero-slide ${activeIndex === i ? 'active' : ''}`}
              style={{
                backgroundImage: slide.image
                  ? `linear-gradient(rgba(10, 30, 50, 0.65), rgba(10, 30, 50, 0.65)), url("${getMediaUrl(slide.image)}")`
                  : undefined,
              }}
            />
          ))
        ) : (
          <div className="hero-slide active" />
        )}
      </div>

      <div className="container hero-content">
        <span className="hero-label">Selamat Datang di Website</span>
        <h1>{nama || 'Website Sekolah'}</h1>
        <p>{deskripsi || 'Membangun generasi cerdas, berkarakter, dan berprestasi.'}</p>
      </div>

      {slideList.length > 1 && (
        <div className="hero-dots">
          {slideList.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${activeIndex === i ? 'active' : ''}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
