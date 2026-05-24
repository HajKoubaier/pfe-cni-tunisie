import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

console.log('%c CNI MODERNIZED V2.1 ACTIVE ', 'background: #2563eb; color: #fff; font-weight: bold; padding: 10px; border-radius: 5px;');
// Force refresh check
if (!sessionStorage.getItem('v2_refreshed')) {
  sessionStorage.setItem('v2_refreshed', 'true');
  window.location.reload();
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
