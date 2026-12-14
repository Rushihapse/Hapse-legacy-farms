import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin, Pause, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { products } from '../products';
import { farm } from '../farm';
import CropCard from '../components/CropCard';
import Reveal from '../components/Reveal';

const featured = products.filter(({ slug }) => ['sugarcane', 'jowar', 'onion'].includes(slug));

export default function Home() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage || 'en';
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);

  async function toggleFilm() {
    if (!video.current.paused) {
      video.current.pause();
      return;
    }
    setVideoError(false);
    try {
      await video.current.play();
    } catch {
      setVideoError(true);
    }
  }

  return (
    <>
      <section className="hero on-dark">
        <video ref={video} className="hero-media" loop muted playsInline preload="none" poster="/farm-poster.webp"
          onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => {
            setPlaying(false);
            setVideoError(true);
          }} aria-hidden="true">
          <source src="/farm-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap">
          <Reveal immediate>
            <p className="eyebrow mb-5 flex items-center gap-2 text-[var(--brass)]"><MapPin size={15} aria-hidden="true" />{t('v2.location')}</p>
            <h1 className="display hero-title">{t('v2.heroFirst')} <span className="block text-[var(--brass)]">{t('v2.heroSecond')}</span></h1>
          </Reveal>
          <Reveal immediate delay={0.1}>
            <p className="lede mb-7 mt-5">{t('v2.heroIntro')}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/our-harvest" className="farm-button button-brass">{t('home.btn')}<ArrowRight size={17} aria-hidden="true" /></Link>
              <Link to="/contact?topic=wholesale" className="farm-button button-ghost">{t('v2.wholesale')}</Link>
            </div>
          </Reveal>
        </div>
        <div className="hero-play">
          <button type="button" className="farm-button button-ghost" onClick={toggleFilm}>
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {t(playing ? 'common.pause' : 'common.play')}
          </button>
          {videoError && <p role="status" className="mt-1 text-xs">{t('v2.videoError')}</p>}
        </div>
      </section>

      <section className="wrap section-pad" aria-labelledby="featured-title">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="featured-title" className="display section-title">{t('v2.harvestTitle')}</h2>
            <p className="lede mt-4">{t('cropPage.intro')}</p>
          </div>
          <Link to="/our-harvest" className="text-action">{t('v2.allCrops')}<ArrowRight size={18} aria-hidden="true" /></Link>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {featured.map((crop, index) => (
            <Reveal key={crop.slug} delay={index * 0.055}><CropCard crop={crop} t={t} language={language} /></Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[var(--cream)]">
        <div className="wrap section-pad grid items-center gap-9 md:grid-cols-[1fr_0.9fr] md:gap-16">
          <Reveal className="grid grid-cols-[1fr_0.72fr] items-end gap-3">
            <img className="image-fit aspect-[4/5]" src="/sunilkumar.webp" alt={t('people.sunil')} loading="lazy" />
            <img className="image-fit aspect-[3/4]" src="/anilkumar.webp" alt={t('people.anil')} loading="lazy" />
          </Reveal>
          <Reveal>
            <h2 className="display section-title">{t('v2.familyTitle')}</h2>
            <p className="lede my-6">{t('storyPage.intro')}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-4">
              <Link to="/our-story" className="text-action">{t('navbar.story')}<ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link to="/our-legacy" className="text-action">{t('navbar.legacy')}<ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link to="/gallery" className="text-action">{t('navbar.gallery')}<ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="on-dark bg-[var(--forest)] text-[var(--paper)]">
        <Reveal className="wrap section-pad grid gap-8 md:grid-cols-[1fr_0.72fr] md:items-end">
          <div>
            <h2 className="display section-title">{t('v2.adviceTitle')}</h2>
            <p className="lede mt-5">{t('v2.adviceIntro')}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 md:justify-end">
            <Link to="/consultancy" className="text-action">{t('navbar.consultancy')}<ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link to="/contact?topic=consultancy" className="farm-button button-brass">{t('v2.book')}<ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </Reveal>
      </section>

      <section className="wrap section-pad">
        <Reveal className="grid gap-6 md:grid-cols-2 md:items-end">
          <div><h2 className="display section-title">{t('common.reach')}</h2><p className="lede mt-4">{t('common.address')}</p></div>
          <div className="flex flex-wrap gap-x-5 gap-y-4 md:justify-end">
            <a href={farm.phoneHref} className="text-action">{t('inquiry.call')}</a>
            <a href={'mailto:' + farm.email} className="text-action">{t('v2.emailFarm')}</a>
            <a href={farm.map} className="text-action">{t('common.directions')}<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
