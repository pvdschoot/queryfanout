import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const kzElement = document.getElementById('root');
if (!kzElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(kzElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);