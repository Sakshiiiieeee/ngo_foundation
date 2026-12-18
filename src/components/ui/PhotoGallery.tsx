import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { foundationPhotos, photoCategories } from '../../app/data/photographs';
import type { InstitutionId } from '../../app/models';

export function PhotoGallery({ institutionId }: { institutionId: InstitutionId }) {
  const [category, setCategory] = useState('All');
  const [active, setActive] = useState(-1);
  const photos = institutionId === 'foundation'
    ? foundationPhotos
    : foundationPhotos.filter((photo) => photo.category === 'Education' || photo.category === 'Technology training');
  const visible = photos.filter((photo) => category === 'All' || photo.category === category);

  useEffect(() => {
    if (active < 0) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(-1);
      if (event.key === 'ArrowRight') setActive((index) => (index + 1) % visible.length);
      if (event.key === 'ArrowLeft') setActive((index) => (index - 1 + visible.length) % visible.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [active, visible.length]);

  const current = visible[active];
  return <>
    <section className="content-section photo-gallery" aria-labelledby="photo-gallery-title">
      <div className="section-heading"><div><p className="eyebrow">SUPPLIED PHOTOGRAPHS</p><h2 id="photo-gallery-title">Learning, skills and community</h2></div></div>
      <p className="photo-gallery__note">Photographs supplied for this website. Their organisational and event provenance has not been independently confirmed.</p>
      <div className="photo-filters" role="group" aria-label="Filter photographs by category">
        {photoCategories.map((item) => <button key={item} type="button" className={category === item ? 'is-active' : ''} aria-pressed={category === item} onClick={() => { setCategory(item); setActive(-1); }}>{item}</button>)}
      </div>
      <div className="photo-gallery__grid">
        {visible.map((photo, index) => <button className="photo-gallery__tile" type="button" key={photo.src} onClick={() => setActive(index)} aria-label={`View ${photo.caption}: ${photo.alt}`}>
          <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
          <span><strong>{photo.caption}</strong><small>{photo.category}</small></span>
        </button>)}
      </div>
    </section>
    {current && <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label={`Photo ${active + 1} of ${visible.length}`} onClick={() => setActive(-1)}>
      <button className="photo-lightbox__close" type="button" aria-label="Close photo" onClick={() => setActive(-1)}><X /></button>
      <button className="photo-lightbox__prev" type="button" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); setActive((active - 1 + visible.length) % visible.length); }}><ChevronLeft /></button>
      <figure onClick={(event) => event.stopPropagation()}><img src={current.src} alt={current.alt} /><figcaption>{current.caption} · {current.category}</figcaption></figure>
      <button className="photo-lightbox__next" type="button" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); setActive((active + 1) % visible.length); }}><ChevronRight /></button>
    </div>}
  </>;
}
