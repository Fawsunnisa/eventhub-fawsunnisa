/// <reference types="vite/client" />
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { FavouriteProvider } from './context/FavouriteContext';
import './tailwind.css';
import './tokens.css';
import './events.css';
import './responsive.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <FavouriteProvider><App /></FavouriteProvider>
    </BrowserRouter>
  </React.StrictMode>
);
