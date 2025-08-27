// This file serves as the entry point for the dashboard microfrontend.
// It renders the App component into the root div in index.html.

import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);