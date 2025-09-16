export class MenuState {
	enter(services) {
		this.selection = 0;
		this.items = [
			{ label: 'Jogar', action: () => services.machine.change('levelSelect') },
			{ label: 'Opções', action: () => services.machine.change('settings') },
			{ label: 'Créditos', action: () => services.machine.change('credits') },
		];
		this.elapsed = 0;
	}

	update({ input, time, ctx, canvas, assets, audio, rng, /* state machine via closure in engine */ }) {
		this.elapsed += time.dt;
		if (input.isPressed('ArrowDown')) this.selection = (this.selection + 1) % this.items.length;
		if (input.isPressed('ArrowUp')) this.selection = (this.selection - 1 + this.items.length) % this.items.length;
		if (input.isPressed('Enter') || input.isPressed('Space')) {
			this.items[this.selection].action();
		}
	}

	render({ ctx, canvas }) {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		ctx.fillStyle = '#0b0d10';
		ctx.fillRect(0,0,canvas.width,canvas.height);
		ctx.fillStyle = '#6cf';
		ctx.font = '48px monospace';
		ctx.textAlign = 'center';
		ctx.fillText('Plataformer Ultra', canvas.width/2, 140);

		ctx.font = '28px monospace';
		this.items.forEach((it, i) => {
			ctx.fillStyle = i === this.selection ? '#fff' : '#aaa';
			ctx.fillText(it.label, canvas.width/2, 240 + i*40);
		});
		ctx.font = '16px monospace';
		ctx.fillStyle = '#888';
		ctx.fillText('Use ↑↓ e Enter', canvas.width/2, canvas.height - 40);
	}
}

