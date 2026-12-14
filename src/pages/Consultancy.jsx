import { ArrowRight, Droplets, Sprout, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeading from '../components/PageHeading';
import Reveal from '../components/Reveal';

const services = [
  { key: 'planning', icon: <Sprout className="mb-5 text-[#765122]" size={27} aria-hidden="true" /> },
  { key: 'yield', icon: <TrendingUp className="mb-5 text-[#765122]" size={27} aria-hidden="true" /> },
  { key: 'soil', icon: <Droplets className="mb-5 text-[#765122]" size={27} aria-hidden="true" /> },
];

export default function Consultancy() {
  const { t } = useTranslation();
  return (
    <>
      <PageHeading title={t('v2.adviceTitle')} description={t('v2.adviceIntro')} />
      <section className="wrap section-pad">
        <h2 className="display mb-8 text-4xl sm:text-5xl">{t('v2.helpTitle')}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {services.map(({ key, icon }, index) => (
            <Reveal key={key} delay={index * 0.06} className="h-full border border-[var(--line)] bg-[#fffcf5] p-6 md:p-8">
              {icon}
              <h3 className="display mb-3 text-3xl">{t('v2.services.' + key + '.0')}</h3>
              <p className="lede">{t('v2.services.' + key + '.1')}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-[var(--cream)]">
        <Reveal className="wrap section-pad grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <h2 className="display section-title">{t('v2.nextStep')}</h2>
            <p className="lede mt-4">{t('v2.adviceDetails')}</p>
          </div>
          <div className="md:justify-self-end">
            <Link to="/contact?topic=consultancy" className="farm-button button-forest">{t('v2.book')}<ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
