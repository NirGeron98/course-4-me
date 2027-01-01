import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/rubik';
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
