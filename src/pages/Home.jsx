import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin, Pause, Play, Sprout, Tractor, Images } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { products } from '../products';
import { farm } from '../farm';
import Reveal from '../components/Reveal';

const paths = [
  { to: '/our-story', label: 'navbar.story', description: 'storyPage.intro', icon: <Sprout size={23} aria-hidden="true" /> },
  { to: '/consultancy', label: 'navbar.consultancy', description: 'v2.adviceIntro', icon: <Tractor size={23} aria-hidden="true" /> },
  { to: '/gallery', label: 'navbar.gallery', description: 'meta.gallery', icon: <Images size={23} aria-hidden="true" /> },
];

export default function Home() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage || 'en';
  const video = useRef(null);
  const [selectedCrop, setSelectedCrop] = useState(products[0]);
  const cropName = selectedCrop.name[language];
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
      <section className="home-masthead on-dark">
        <div className="wrap masthead-grid">
          <Reveal immediate className="masthead-copy">
            <p className="masthead-location"><MapPin size={15} aria-hidden="true" />{t('v2.location')}</p>
            <h1 className="display masthead-title">{t('v2.heroFirst')} <span>{t('v2.heroSecond')}</span></h1>
            <p className="lede mt-5">{t('v2.heroIntro')}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/our-harvest" className="farm-button masthead-primary">{t('home.btn')}<ArrowRight size={17} aria-hidden="true" /></Link>
              <Link to="/contact?topic=wholesale" className="farm-button button-ghost">{t('v2.wholesale')}</Link>
            </div>
          </Reveal>
          <div className="masthead-media">
            <video ref={video} loop muted playsInline preload="none" poster="/farm-poster.webp"
              onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => {
                setPlaying(false);
                setVideoError(true);
              }} aria-hidden="true">
              <source src="/farm-hero.mp4" type="video/mp4" />
            </video>
            <div className="masthead-film">
              <button type="button" className="farm-button" onClick={toggleFilm}>
                {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                {t(playing ? 'common.pause' : 'common.play')}
              </button>
              {videoError && <p role="status" className="mt-1 text-xs">{t('v2.videoError')}</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section-pad" aria-labelledby="featured-title">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <h2 id="featured-title" className="display section-title">{t('v2.harvestTitle')}</h2>
          <Link to="/our-harvest" className="text-action">{t('v2.allCrops')}<ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="crop-picker" role="group" aria-labelledby="featured-title">
          {products.map((crop) => (
            <button key={crop.slug} type="button" aria-pressed={crop.slug === selectedCrop.slug}
              onClick={() => setSelectedCrop(crop)}>{crop.name[language]}</button>
          ))}
        </div>
        <div className="crop-spotlight" aria-live="polite">
          <img key={selectedCrop.slug} className="spotlight-image" src={selectedCrop.image} alt={cropName} loading="lazy" />
          <div className="spotlight-info">
            <h3 className="display section-title">{cropName}</h3>
            <p className="lede mt-4">{selectedCrop.description[language]}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link to={'/our-harvest/' + selectedCrop.slug} className="text-action">{t('features.cropDetails', { crop: cropName })}</Link>
              <Link to={'/contact?crop=' + selectedCrop.slug} className="farm-button button-forest">
                {t('inquiry.askCrop', { crop: cropName })}<ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-paths" aria-labelledby="farm-paths-title">
        <div className="wrap section-pad">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 id="farm-paths-title" className="display section-title">{t('common.explore')}</h2>
            <Link to="/our-legacy" className="text-action">{t('navbar.legacy')}<ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="path-grid">
            {paths.map(({ to, label, description, icon }) => (
              <Link key={to} to={to} className="path-tile">
                <span className="path-icons">{icon}<ArrowUpRight size={19} aria-hidden="true" /></span>
                <h3 className="display">{t(label)}</h3>
                <p>{t(description)}</p>
              </Link>
            ))}
          </div>
        </div>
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
