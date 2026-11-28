import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces/full';
import '@fontsource-variable/fraunces/full-italic';
import '@fontsource/nunito-sans/400';
import '@fontsource/nunito-sans/600';
import '@fontsource/nunito-sans/700';
import 'remixicon/fonts/remixicon.css';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
