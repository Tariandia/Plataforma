export class BootState {
	enter(services) {
		// Prepare splash and load minimal assets
		this.progress = 0;
		this.done = false;
		this.load(services);
	}

	async load({ assets, audio }, ) {
		try {
			await audio.resume().catch(() => {});
			// Preload minimal assets; real content will be loaded later
			await Promise.all([
				assets.loadImage('./assets/tilesets/tiles.png').catch(() => new Image()),
			]);
			this.done = true;
		} catch (e) {
			this.done = true;
		}
	}

	update({ time, input, ctx, canvas, rng, assets, audio }) {
		if (this.done) {
			this.next = this.next || 'menu';
		}
	}

	render({ ctx, canvas, time }) {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		ctx.fillStyle = '#0b0d10';
		ctx.fillRect(0,0,canvas.width,canvas.height);
		ctx.fillStyle = '#fff';
		ctx.font = '28px monospace';
		ctx.textAlign = 'center';
		ctx.fillText('Carregando...', canvas.width/2, canvas.height/2);
	}

	exit({ machine }){ machine.change('menu'); }
}

