import { Input } from './input.js';
import { Time } from './time.js';
import { AssetManager } from './assets.js';
import { AudioSystem } from './audio.js';
import { createStateMachine } from './state.js';
import { RNG } from './rng.js';

export function startGame(options) {
	const canvas = document.getElementById(options.canvasId);
	const ctx = canvas.getContext('2d');
	ctx.imageSmoothingEnabled = false;

	const services = {
		canvas,
		ctx,
		input: new Input(canvas),
		time: new Time(),
		assets: new AssetManager(),
		audio: new AudioSystem(),
		rng: new RNG(Date.now()),
	};

	const machine = createStateMachine(services);
	services.machine = machine;
	machine.change(options.initialState || 'boot');

	function frame(now) {
		services.time.update(now);
		services.input.update();
		machine.update(services);
		machine.render(services);
		requestAnimationFrame(frame);
	}

	requestAnimationFrame(frame);
}

