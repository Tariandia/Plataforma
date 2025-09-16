export class SettingsState {
	enter({ audio }) {
		this.items = [
			{ label: 'Volume Master', key: 'master', value: 1.0 },
			{ label: 'Volume Música', key: 'music', value: 0.7 },
			{ label: 'Volume Efeitos', key: 'sfx', value: 0.9 },
		];
		this.selection = 0;
		this.applyVolumes(audio);
	}

	applyVolumes(audio) {
		const get = k => this.items.find(i => i.key === k).value;
		audio.setMasterVolume(get('master'));
		audio.setMusicVolume(get('music'));
		audio.setSfxVolume(get('sfx'));
	}

	update({ input, machine, audio }) {
		if (input.isPressed('Escape')) machine.change('menu');
		if (input.isPressed('ArrowDown')) this.selection = (this.selection + 1) % this.items.length;
		if (input.isPressed('ArrowUp')) this.selection = (this.selection - 1 + this.items.length) % this.items.length;
		if (input.isDown('ArrowLeft')) { this.items[this.selection].value = Math.max(0, this.items[this.selection].value - 0.02); this.applyVolumes(audio); }
		if (input.isDown('ArrowRight')) { this.items[this.selection].value = Math.min(1, this.items[this.selection].value + 0.02); this.applyVolumes(audio); }
	}

	render({ ctx, canvas }) {
		ctx.clearRect(0,0,canvas.width,canvas.height);
		ctx.fillStyle = '#0a0d14';
		ctx.fillRect(0,0,canvas.width,canvas.height);
		ctx.fillStyle = '#fff';
		ctx.font = '40px monospace';
		ctx.textAlign = 'center';
		ctx.fillText('Opções', canvas.width/2, 120);
		ctx.font = '24px monospace';
		this.items.forEach((it, i) => {
			const y = 220 + i*40;
			ctx.fillStyle = (i === this.selection) ? '#6cf' : '#bbb';
			ctx.fillText(`${it.label}: ${(it.value*100)|0}%`, canvas.width/2, y);
		});
		ctx.font = '16px monospace';
		ctx.fillStyle = '#89a';
		ctx.fillText('ESC: Voltar  |  ← → ajustar', canvas.width/2, canvas.height - 32);
	}
}

