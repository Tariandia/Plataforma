export class ParticleSystem {
	constructor() { this.list = []; }
	emit(x, y, count = 8, color = '#fff') {
		for (let i = 0; i < count; i++) {
			this.list.push({ x, y, vx: (Math.random()-0.5)*200, vy: (Math.random()-0.5)*200, life: 0.6, color });
		}
	}
	update(dt) {
		for (let i = this.list.length-1; i >= 0; i--) {
			const p = this.list[i];
			p.life -= dt; if (p.life <= 0) { this.list.splice(i,1); continue; }
			p.x += p.vx*dt; p.y += p.vy*dt; p.vy += 600*dt;
		}
	}
	render(ctx) {
		for (const p of this.list) {
			ctx.globalAlpha = Math.max(0, p.life/0.6);
			ctx.fillStyle = p.color;
			ctx.fillRect(p.x, p.y, 2, 2);
		}
		ctx.globalAlpha = 1;
	}
}

