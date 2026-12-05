
import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App.jsx';

// Load original styles first
import './styles.css';

// Load new homepage styles LAST so they take priority
import './styles-reference-home.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
