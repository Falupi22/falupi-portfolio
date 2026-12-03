import '@fontsource-variable/heebo';
import './styles/global.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Pages are prerendered at build time, so the browser hydrates the existing HTML.
// In `npm run dev` the container is empty and we render from scratch.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
