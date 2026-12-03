/** Server entry used only at build time by scripts/prerender.mjs. */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { App } from './App';
import { dicts } from './i18n';
import { LANGS } from './i18n/languages';
import { allRoutes, getHead, renderHead, sitePaths } from './seo/head';
import { site } from './config/site';

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  const head = getHead(url);
  return { html, head: renderHead(head), lang: head.lang, dir: head.dir };
}

export { allRoutes, sitePaths, LANGS, site, dicts };
