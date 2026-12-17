import { varietyGuides } from '../cropVarieties';

export default function CropVarieties({ slug, language, t }) {
  const guide = varietyGuides[slug];
  return (
    <section className="space-y-4" aria-label={t('features.varieties')}>
      {guide.farmNote && <p className="leading-relaxed">{guide.farmNote[language]}</p>}
      <p className="text-sm leading-relaxed text-[var(--muted)]">{t('features.varietyAvailability')}</p>
      <ul className="space-y-4">
        {guide.groups.map(({ names, note, source }) => (
          <li className="border-t border-[var(--line)] pt-3" key={names.en}>
            <p className="font-semibold">{names[language]}</p>
            <p className="mt-1 text-sm leading-relaxed">{note[language]}</p>
            <a href={source} className="text-action mt-2 text-sm">{t('features.source')}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
