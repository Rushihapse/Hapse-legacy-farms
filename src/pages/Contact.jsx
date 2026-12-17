import PageHeading from '../components/PageHeading';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { farm } from '../farm';
import { products } from '../products';
import { regions } from '../regions';

const blank = { firstName: '', lastName: '', email: '', message: '' };
const inputs = [
  { name: 'firstName', autoComplete: 'given-name', maxLength: 80, required: true },
  { name: 'lastName', autoComplete: 'family-name', maxLength: 80 },
  { name: 'email', autoComplete: 'email', type: 'email', maxLength: 254, required: true },
];
const fieldStyle = 'field-input';
const topicKeys = {
  general: 'inquiry.general',
  consultancy: 'inquiry.consultancy',
  wholesale: 'v2.wholesaleTopic',
  visit: 'features.visit',
};

export default function Contact() {
  const { t, i18n } = useTranslation();
  const [params, setParams] = useSearchParams();
  const [fields, setFields] = useState(blank);
  const [status, setStatus] = useState('idle');
  const [sentTo, setSentTo] = useState('');
  const crop = products.find(({ slug }) => slug === params.get('crop'));
  const topicId = Object.hasOwn(topicKeys, params.get('topic')) ? params.get('topic') : 'general';
  const selectedTopic = crop ? 'crop:' + crop.slug : topicId;
  const language = i18n.resolvedLanguage || 'en';
  const region = regions.find(({ slug }) => slug === params.get('area'));
  const topic = crop ? t('inquiry.askCrop', { crop: crop.name[language] }) : t(topicKeys[topicId]);
  const sending = status === 'sending';

  function changeTopic(value) {
    const next = new URLSearchParams(params);
    next.delete('crop');
    next.delete('topic');
    if (value.startsWith('crop:')) next.set('crop', value.slice(5));
    else if (value !== 'general') next.set('topic', value);
    setParams(next, { replace: true });
  }

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    setStatus('sending');
    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, topic: region ? topic + ' · ' + region[language] : topic }),
        signal: AbortSignal.timeout(12000),
      });
      if (response.ok && (await response.json()).ok === true) {
        setSentTo(fields.email);
        setFields(blank);
        setStatus('success');
        return;
      }
      setStatus(response.status === 429 ? 'limited' : 'error');
    } catch {
      setStatus('error');
    }
  }

  function update(event) {
    const { name, value } = event.target;
    setFields((previous) => ({ ...previous, [name]: value }));
  }

  return (
    <>
      <PageHeading title={t('navbar.contact')} description={t('inquiry.intro')} />
      <div className="wrap section-pad">
        <div className="grid gap-6 lg:grid-cols-[0.72fr_1fr]">
          <section className="self-start border border-[var(--line)] bg-[var(--cream)] p-5 sm:p-8">
            <h2 className="display mb-7 text-3xl sm:text-4xl">{t('inquiry.headquarters')}</h2>
            <address className="space-y-6 not-italic">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 shrink-0" size={19} aria-hidden="true" />
                <div><p className="mb-2">{t('common.address')}</p>
                  <a className="text-action" href={farm.map}>{t('common.directions')}<ArrowUpRight size={15} aria-hidden="true" /></a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-1 shrink-0" size={19} aria-hidden="true" />
                <div><a className="text-action" href={farm.phoneHref}>{farm.phone}</a><p className="mt-1 text-sm">{t('inquiry.hours')}</p></div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-1 shrink-0" size={19} aria-hidden="true" />
                <a className="min-w-0 break-words font-semibold underline underline-offset-4" href={'mailto:' + farm.email}>{farm.email}</a>
              </div>
            </address>
          </section>
          <section className="min-w-0 border border-[var(--line)] bg-[#fffcf5] p-5 sm:p-8">
            {status === 'success' ? (
              <>
                <div role="status">
                  <h2 className="mb-3 font-serif text-3xl font-bold">{t('inquiry.success')}</h2>
                  <p className="break-words">{t('inquiry.received', { email: sentTo })}</p>
                </div>
                <button type="button" className="mt-4 font-bold underline" onClick={() => setStatus('idle')}>
                  {t('inquiry.another')}
                </button>
              </>
            ) : (
              <form onSubmit={submit} aria-busy={sending}>
                {region && <p className="mb-4 text-sm">{region[language]}</p>}
                <fieldset disabled={sending} className="space-y-4">
                  <label className="block space-y-1">
                    <span className="block font-semibold">{t('inquiry.topic')}</span>
                    <select className={fieldStyle} value={selectedTopic} onChange={(event) => changeTopic(event.target.value)}>
                      {Object.entries(topicKeys).map(([value, label]) => <option key={value} value={value}>{t(label)}</option>)}
                      {products.map(({ slug, name }) => (
                        <option key={slug} value={'crop:' + slug}>{t('inquiry.askCrop', { crop: name[language] })}</option>
                      ))}
                    </select>
                  </label>
                  {inputs.map(({ name, ...props }) => (
                    <label key={name} className="block space-y-1">
                      <span className="block font-semibold">{t('inquiry.' + name)}</span>
                      <input name={name} value={fields[name]} onChange={update} className={fieldStyle} {...props} />
                    </label>
                  ))}
                  <label className="block space-y-1">
                    <span className="block font-semibold">{t('inquiry.message')}</span>
                    <textarea required name="message" rows={5} maxLength={3000} value={fields.message}
                      onChange={update} className={fieldStyle} />
                  </label>
                  <button type="submit" className="farm-button button-forest disabled:opacity-60">
                    {t(sending ? 'inquiry.sending' : 'inquiry.submit')}
                  </button>
                </fieldset>
                {(status === 'error' || status === 'limited') && (
                  <p role="alert" className="mt-4 text-red-800">{t('inquiry.' + status)}</p>
                )}
              </form>
            )}
          </section>
        </div>
        <iframe src={farm.mapEmbed} title={t('inquiry.map')} loading="lazy" referrerPolicy="no-referrer"
          className="mt-8 block h-80 w-full border border-[var(--line)]" />
      </div>
    </>
  );
}
