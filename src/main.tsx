import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import './0-assets/99-styles/main.scss';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
