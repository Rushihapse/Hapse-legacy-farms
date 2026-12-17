import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import './index.css';
import App from './App.jsx';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <I18nextProvider i18n={i18n}><App /></I18nextProvider>
  </StrictMode>
);
const path = window.location.pathname.replace(/\/+$/, '') || '/';
if (root.dataset.renderedPath === path && !window.location.search) hydrateRoot(root, app);
else createRoot(root).render(app);
