import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/zilla-slab/latin-600.css';
import '@fontsource/zilla-slab/latin-700.css';
import '../../ui/style.css';
import { Sfondo } from '../../ui/Sfondo';
import { Tana } from './Tana';

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <Sfondo />
    <Tana />
  </StrictMode>,
);
