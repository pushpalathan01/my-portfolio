import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './styles/index.css';

// Scroll reveal may hide below-the-fold content only once this script runs, so the
// prerendered page stays fully visible without JavaScript (PRD AC9).
document.documentElement.classList.add('js');

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <App />
  </StrictMode>,
);
