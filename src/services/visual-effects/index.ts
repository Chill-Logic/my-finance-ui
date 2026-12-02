/*
 * Efeitos visuais: "completos" (padrão) ou "leves" (pra aparelho mais fraco ou quem quer poupar bateria).
 * A escolha é do APARELHO (o mesmo usuário pode querer tudo no computador e o leve num celular antigo), por isso fica
 * no `localStorage`, não no `users.preferences`.
 *
 * O modo leve é a classe `effects-light` no <html>: o CSS (fim do index.css) corta vidro (`backdrop-filter`),
 * animações e transições de uma vez; o código com efeito desenhado por JS (shader do login, troca de mês, puxar pra
 * atualizar) consulta `VisualEffects.isLight()`.
 * O `index.html` aplica a classe antes do React montar, com a MESMA chave — mudou a regra aqui, mude lá.
 */

export type TVisualEffects = 'full' | 'light';

const STORAGE_KEY = 'visual-effects';
const CLASS_NAME = 'effects-light';

const read = (): TVisualEffects => {
	try {
		return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'full';
	} catch {
		return 'full';
	}
};

let current = read();
const listeners = new Set<()=> void>();

const apply = () => {
	document.documentElement.classList.toggle(CLASS_NAME, current === 'light');
};

export const VisualEffects = {
	get: () => current,
	isLight: () => current === 'light',
	subscribe: (listener: ()=> void) => {
		listeners.add(listener);
		return () => {
			listeners.delete(listener);
		};
	},
	set: (next: TVisualEffects) => {
		current = next;
		try {
			if (next === 'light') localStorage.setItem(STORAGE_KEY, next);
			else localStorage.removeItem(STORAGE_KEY);
		} catch {
			/* sem storage a escolha vale só até fechar */
		}
		apply();
		listeners.forEach((listener) => listener());
	},
	/* Chamado uma vez antes do React montar (garante a classe mesmo se o script do index.html falhar). */
	init: apply,
};
