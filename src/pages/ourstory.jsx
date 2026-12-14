import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeading from '../components/PageHeading';
import Reveal from '../components/Reveal';

const milestones = [
  { year: '1985', key: 'first' }, { year: '1998', key: 'soil' },
  { year: '2010', key: 'modern' }, { year: '2024', key: 'brand' },
];

export default function OurStory() {
  const { t } = useTranslation();
  return (
    <>
      <PageHeading title={t('navbar.story')} description={t('storyPage.intro')} />
      <section className="wrap section-pad grid gap-9 md:grid-cols-[.7fr_1fr] md:gap-16">
        <div>
          <h2 className="display section-title mb-5">{t('storyPage.heading')}</h2>
          <Link to="/our-legacy" className="text-action">{t('navbar.legacy')}<ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <ol className="border-l border-[var(--line)] pl-6 sm:pl-9">
          {milestones.map(({ year, key }) => (
            <li key={key} className="relative pb-9 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[1.82rem] top-2.5 h-2.5 w-2.5 rounded-full bg-[#96703a] sm:-left-[2.57rem]" />
              <Reveal>
                <time dateTime={year} className="text-sm font-bold text-[#765122]">{year}</time>
                <h3 className="display my-2 text-3xl">{t('storyPage.' + key + '.0')}</h3>
                <p className="lede">{t('storyPage.' + key + '.1')}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-[var(--cream)]">
        <div className="wrap section-pad grid gap-8 md:grid-cols-3">
          {['mission', 'vision', 'values'].map((key) => (
            <Reveal key={key} className="border-t border-[var(--line)] pt-5">
              <h2 className="display mb-3 text-3xl">{t('storyPage.' + key + '.0')}</h2>
              <p className="lede">{t('storyPage.' + key + '.1')}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
