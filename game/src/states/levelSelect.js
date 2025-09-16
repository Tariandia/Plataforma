export class LevelSelectState {
	enter({}) {
		this.selection = 0;
		this.levels = [
			{ id: 'nivel1', name: 'Nível 1' },
			{ id: 'nivel2', name: 'Nível 2' },
			{ id: 'nivel3', name: 'Nível 3' },
		];
	}

	update({ input, machine }) {
		if (input.isPressed('Escape')) machine.change('menu');
		if (input.isPressed('ArrowDown')) this.selection = (this.selection + 1) % this.levels.length;
		if (input.isPressed('ArrowUp')) this.selection = (this.selection - 1 + this.levels.length) % this.levels.length;
		if (input.isPressed('Enter')) {
			const lvl = this.levels[this.selection];
			machine.change('game', { levelId: lvl.id });
		}
	}

	render({ ctx, canvas }) {
		ctx.clearRect(0,0,canvas.width,canvas.height);
		ctx.fillStyle = '#091018';
		ctx.fillRect(0,0,canvas.width,canvas.height);
		ctx.fillStyle = '#fff';
		ctx.font = '40px monospace';
		ctx.textAlign = 'center';
		ctx.fillText('Seleção de Nível', canvas.width/2, 120);
		ctx.font = '24px monospace';
		this.levels.forEach((l, i) => {
			ctx.fillStyle = (i === this.selection) ? '#6cf' : '#bbb';
			ctx.fillText(l.name, canvas.width/2, 220 + i*36);
		});
	}
}

