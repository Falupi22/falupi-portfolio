import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { Legal } from './pages/Legal';
import { NotFound } from './pages/NotFound';
import { ProjectDetail } from './pages/ProjectDetail';
import { Projects } from './pages/Projects';
import { Services } from './pages/Services';
import { DEFAULT_LANG } from './i18n/languages';

/**
 * Routes. Every page exists under /he/ and /en/.
 * To add a page: add a <Route> here, its path in sitePaths() (src/seo/head.ts),
 * and its title/description in src/i18n/ui/*.ts.
 */
export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${DEFAULT_LANG}/`} replace />} />
      <Route path="/:lang" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Legal kind="privacy" />} />
        <Route path="accessibility" element={<Legal kind="accessibility" />} />
        <Route path="unauthorized" element={<NotFound kind="unauthorized" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
