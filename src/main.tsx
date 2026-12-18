import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { loadRoute } from './pages/routes';
import { normalizePathname, setRoutePreloader } from './utils/router';
// Fonts are served from the site itself (no trip to Google before the page can show).
import '@fontsource-variable/figtree/wght.css';
import '@fontsource-variable/figtree/wght-italic.css';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import './index.css';
import './look.css';
import { followPointerOnButtons } from './components/look/lensButton';

if (typeof document !== 'undefined') {
  document.documentElement.classList.add('js');
  followPointerOnButtons();
}

// The router waits for a page's code before switching to it.
setRoutePreloader(loadRoute);

// Fetch the opening page's code first, so it appears complete rather than
// flashing an empty frame. Home is part of the main file and needs no wait.
const root = createRoot(document.getElementById('root')!);
loadRoute(normalizePathname(window.location.pathname)).finally(() => root.render(<App />));
