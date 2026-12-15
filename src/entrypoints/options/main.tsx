import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/zilla-slab/latin-600.css';
import '@fontsource/zilla-slab/latin-700.css';
import '../../ui/style.css';
import { Impostazioni } from './Impostazioni';

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <Impostazioni />
  </StrictMode>,
);
