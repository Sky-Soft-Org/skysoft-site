import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// the styles first: src/home/motion.js reads them as it loads
import './styles.css';
import './home/home.css';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
// The homepage (src/home). The page before it is App.jsx, still here: importing App instead brings it back.
import Home from './home/Home.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <Home />
    </LanguageProvider>
  </StrictMode>,
);
