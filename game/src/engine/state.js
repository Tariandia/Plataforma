import { BootState } from '../states/boot.js';
import { MenuState } from '../states/menu.js';
import { LevelSelectState } from '../states/levelSelect.js';
import { GameState } from '../states/game.js';
import { SettingsState } from '../states/settings.js';
import { CreditsState } from '../states/credits.js';

export function createStateMachine(services) {
	const states = new Map();
	let current = null;
    let currentName = null;

	function register(name, factory) {
		states.set(name, factory);
	}

	function change(name, params) {
		if (current && current.exit) current.exit(services);
		let instance = null;
		if (name === 'boot') instance = new BootState();
		else if (name === 'menu') instance = new MenuState();
		else if (name === 'levelSelect') instance = new LevelSelectState();
		else if (name === 'game') instance = new GameState();
		else if (name === 'settings') instance = new SettingsState();
		else if (name === 'credits') instance = new CreditsState();
		else if (states.has(name)) instance = states.get(name)(services);
		else throw new Error('Estado desconhecido: ' + name);
		current = instance;
		currentName = name;
		if (current.enter) current.enter(services, params);
	}

	function update() {
		if (current && current.update) current.update(services);
	}

	function render() {
		if (current && current.render) current.render(services);
	}

	return { register, change, update, render, get name() { return currentName; } };
}

