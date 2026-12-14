import { useTranslation } from 'react-i18next';
import PageHeading from '../components/PageHeading';
import Reveal from '../components/Reveal';

const family = [
  { key: 'sunil', photo: '/sunilkumar.webp' },
  { key: 'anil', photo: '/anilkumar.webp' },
];

export default function OurLegacy() {
  const { t } = useTranslation();
  return (
    <>
      <PageHeading title={t('navbar.legacy')} description={t('meta.legacy')} />
      <section className="wrap section-pad">
        <Reveal className="grid items-center gap-8 md:grid-cols-[.78fr_1fr] md:gap-16">
          <figure className="legacy-frame legacy-archive">
            <div className="legacy-archive-window">
              <img src="/grandfather.webp" alt={t('people.founder')} width={552} height={560} decoding="async" />
            </div>
          </figure>
          <div>
            <p className="eyebrow mb-3 text-[#765122]">{t('v2.founder')}</p>
            <h2 className="display text-[clamp(2.4rem,6vw,5rem)]">{t('people.founder')}</h2>
            <p className="lede mt-5">{t('storyPage.first.1')}</p>
          </div>
        </Reveal>
      </section>
      <section className="bg-[var(--cream)]">
        <div className="wrap section-pad">
          <h2 className="display section-title mb-8">{t('v2.familyToday')}</h2>
          <div className="grid gap-7 sm:grid-cols-2 lg:max-w-[64rem]">
            {family.map(({ key, photo }, index) => (
              <Reveal key={key} delay={index * 0.07}>
                <article className="legacy-profile">
                  <div className="legacy-frame">
                    <img src={photo} alt={t('people.' + key)} className="legacy-portrait" loading="lazy" decoding="async" />
                  </div>
                  <div className="px-1 pb-2 pt-5 sm:pt-6">
                    <h3 className="display mb-3 text-3xl">{t('people.' + key)}</h3>
                    <p className="lede">{t('people.' + key + 'Bio')}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
