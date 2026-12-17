import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeading from '../components/PageHeading';
import { products } from '../products';

const photos = [
  { image: '/farm-poster.webp', caption: 'features.fieldPhoto' },
  ...products.filter(({ slug }) => ['jowar', 'sugarcane', 'onion'].includes(slug)),
  { image: '/sunilkumar.webp', caption: 'people.sunil' },
  { image: '/anilkumar.webp', caption: 'people.anil' },
];

export default function Gallery() {
  const { t, i18n } = useTranslation();
  const [selected, setSelected] = useState(0);
  const dialog = useRef(null);
  const opener = useRef(null);
  const language = i18n.resolvedLanguage || 'en';
  const caption = (photo) => photo.name?.[language] || t(photo.caption);
  const photo = photos[selected];

  function open(index, button) {
    opener.current = button;
    setSelected(index);
    dialog.current.showModal();
  }

  function step(direction) {
    setSelected((current) => (current + direction + photos.length) % photos.length);
  }

  return (
    <>
      <PageHeading title={t('navbar.gallery')} description={t('meta.gallery')} image="/farm-poster.webp" />
      <section className="wrap section-pad">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((item, index) => (
            <button key={item.image} type="button" className="crop-tile text-left" onClick={(event) => open(index, event.currentTarget)}>
              <span className="crop-photo block w-full">
                <img src={item.image} alt="" loading="lazy" decoding="async" className={item.caption?.startsWith('people.') ? 'object-top' : ''} />
              </span>
              <span className="flex w-full items-center justify-between gap-2 p-4 font-semibold">
                {caption(item)}<Expand size={17} aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
        <div className="mt-10 border-t border-[var(--line)] pt-8">
          <h2 className="display mb-4 text-3xl">{t('features.film')}</h2>
          <video controls playsInline muted preload="none" poster="/farm-poster.webp" aria-label={t('features.film')}
            className="aspect-video w-full max-w-4xl bg-[var(--deep)]">
            <source src="/farm-hero.mp4" type="video/mp4" />
          </video>
          <Link to="/contact?topic=visit" className="farm-button button-forest mt-5">{t('features.visitAction')}</Link>
        </div>
      </section>
      <dialog ref={dialog} className="farm-photo-dialog on-dark" aria-labelledby="gallery-caption"
        onClose={() => opener.current?.focus()} onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            step(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        <div className="flex justify-end p-2">
          <button type="button" className="p-2" aria-label={t('features.close')} onClick={() => dialog.current.close()}><X aria-hidden="true" /></button>
        </div>
        <img src={photo.image} alt={caption(photo)} className="mx-auto max-h-[65dvh] w-full object-contain" />
        <div className="flex items-center justify-between gap-2 p-3">
          <button type="button" className="p-2" aria-label={t('features.previous')} onClick={() => step(-1)}><ChevronLeft aria-hidden="true" /></button>
          <p id="gallery-caption" className="text-center" aria-live="polite">{caption(photo)}</p>
          <button type="button" className="p-2" aria-label={t('features.next')} onClick={() => step(1)}><ChevronRight aria-hidden="true" /></button>
        </div>
      </dialog>
    </>
  );
}
