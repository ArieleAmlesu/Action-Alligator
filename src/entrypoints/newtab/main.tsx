import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../ui/style.css';
import { Sfondo } from '../../ui/Sfondo';
import { Tana } from './Tana';

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <Sfondo />
    <Tana />
  </StrictMode>,
);
