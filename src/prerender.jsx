import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import { Site } from './App';
import i18n from './i18n';
import { localizedPath, pageMetadata } from './seo';
export { sitePages as pages } from './pages';

export async function renderPage(page, language, origin) {
  await i18n.changeLanguage(language);
  const location = localizedPath(page.path, language);
  const app = (
    <I18nextProvider i18n={i18n}>
      <StaticRouter location={location} basename={language === 'en' ? '/en' : '/'}>
        <Site />
      </StaticRouter>
    </I18nextProvider>
  );

  const html = await new Promise((resolve, reject) => {
    const output = new PassThrough();
    const chunks = [];
    output.setEncoding('utf8');
    output.on('data', (chunk) => chunks.push(chunk));
    output.on('end', () => resolve(chunks.join('')));
    output.on('error', reject);
    const stream = renderToPipeableStream(app, {
      onAllReady() { stream.pipe(output); },
      onError: reject,
      onShellError: reject,
    });
  });

  return { html, location, ...pageMetadata(page, language, i18n.t, origin) };
}
export { brand, productionOrigin } from './seo';
export { products } from './products';
