import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

const unlockInitialPaint = () => {
  requestAnimationFrame(() => {
    document.documentElement.classList.remove('is-preloading');
  });
};

const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
const maxWait = new Promise((resolve) => setTimeout(resolve, 1200));

Promise.race([fontsReady, maxWait]).then(unlockInitialPaint);
