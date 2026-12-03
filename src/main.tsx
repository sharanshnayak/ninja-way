import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import { FullscreenProvider } from './context/FullscreenContext.tsx';
import { FullscreenNoticeToast } from './components/GlobalFullscreenButton.tsx';
import './index.css';

// Register Workbox Service Worker with auto-update so installed PWA & public link stay fresh
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let hasReloaded = false;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || hasReloaded) return;
    hasReloaded = true;
    window.location.reload();
  });

  registerSW({
    immediate: true,
    onRegisteredSW(_swUrl, registration) {
      if (registration) {
        registration.update().catch(() => {});
        window.setInterval(() => {
          registration.update().catch(() => {});
        }, 60 * 1000);
      }
    },
  });
}

createRoot(document.getElementById('root')!).render(
  <FullscreenProvider>
    <App />
    <FullscreenNoticeToast />
  </FullscreenProvider>
);
