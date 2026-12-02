import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Native } from '@/services/native';
import { VisualEffects } from '@/services/visual-effects';

import App from './App';

import '@fontsource-variable/geist/wght.css';
import './styles/index.css';

Native.init();
VisualEffects.init();

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
