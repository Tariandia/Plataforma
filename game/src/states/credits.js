export class CreditsState {
	enter() { this.elapsed = 0; }

	update({ time, input, machine }) {
		this.elapsed += time.dt;
		if (input.isPressed('Escape') || input.isPressed('Enter') || this.elapsed > 60) machine.change('menu');
	}

	render({ ctx, canvas }) {
		ctx.clearRect(0,0,canvas.width,canvas.height);
		ctx.fillStyle = '#0b0e15';
		ctx.fillRect(0,0,canvas.width,canvas.height);
		ctx.fillStyle = '#fff';
		ctx.font = '36px monospace';
		ctx.textAlign = 'center';
		ctx.fillText('Créditos', canvas.width/2, 100);
		ctx.font = '20px monospace';
		const lines = [
			'Design e Programação: Você + IA',
			'Áudio: Placeholders',
			'Engine: HTML5 Canvas',
			'Agradecimentos: Comunidade Dev',
			'',
			'Pressione ESC para voltar',
		];
		lines.forEach((t, i) => ctx.fillText(t, canvas.width/2, 180 + i*28));
	}
}

