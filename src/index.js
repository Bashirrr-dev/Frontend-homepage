import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter as Router } from 'react-router-dom'; // Import BrowserRouter
import reportWebVitals from './reportWebVitals';

// Create the root element
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App wrapped in Router for routing functionality
root.render(
  <React.StrictMode>
    <Router>  {/* Wrap the App component with Router */}
      <App />
    </Router>
  </React.StrictMode>
);

// Measure performance (optional)
reportWebVitals();
