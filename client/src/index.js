import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/heebo/400.css';
import '@fontsource/heebo/500.css';
import '@fontsource/heebo/600.css';
import '@fontsource/heebo/700.css';
import './index.css';
import App from './App';
import { wakeServer } from './utils/serverWake';

// Start waking the API before React renders, so it is often ready by the time
// the user has typed their credentials.
wakeServer();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
