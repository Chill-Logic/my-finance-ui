import { useSyncExternalStore } from 'react';

import { VisualEffects } from '@/services/visual-effects';

/* Preferência de efeitos visuais do aparelho, reativa (Configurações → Aparência). */
const useVisualEffects = () => {
	const effects = useSyncExternalStore(VisualEffects.subscribe, VisualEffects.get);
	return { effects, is_light: effects === 'light', setEffects: VisualEffects.set };
};

export default useVisualEffects;
