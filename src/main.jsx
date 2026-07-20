import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from '@context/AppContext';
import { ToastProvider } from '@context/ToastContext';
import { ThemeProvider } from '@context/ThemeContext';
import { App } from './App';
import '@styles/global.css';
import '@styles/transition.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppProvider>
        <ThemeProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </ThemeProvider>
      </AppProvider>
    </BrowserRouter>
  </StrictMode>
);
