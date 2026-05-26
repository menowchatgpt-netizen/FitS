import React from 'react';
import ReactDOM from 'react-dom/client';
import { configureFitsEnv } from '@fits/core';
import { App } from './App';
import './styles/global.css';

configureFitsEnv({
  PLATFORM: 'web',
  SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL ?? '',
  SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY ?? '',
  GEMINI_API_KEY: import.meta.env.VITE_GEMINI_API_KEY ?? '',
  EXERCISEDB_API_KEY: import.meta.env.VITE_EXERCISEDB_API_KEY ?? '',
  EXERCISEDB_HOST: import.meta.env.VITE_EXERCISEDB_HOST ?? 'exercisedb.p.rapidapi.com',
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
