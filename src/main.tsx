import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/nunito-sans';
import '@fontsource/yeseva-one/cyrillic.css';
import '@fontsource/yeseva-one/latin.css';
import '@fontsource/lobster/cyrillic.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/theatre-links.css';
import './styles/components.css';
import './styles/pages.css';
import './styles/motion.css';
import { App } from './App';
import { CartProvider } from './context/CartContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { ThemeProvider } from './context/ThemeContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AccessibilityProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </AccessibilityProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
