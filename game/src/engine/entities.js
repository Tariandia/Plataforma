export class EntityManager {
	constructor() { this.entities = []; }
	add(e) { this.entities.push(e); return e; }
	update(services) { for (const e of this.entities) if (e.update) e.update(services); this.entities = this.entities.filter(e => !e._dead); }
	render(services) { for (const e of this.entities) if (e.render) e.render(services); }
}

export class Enemy {
	constructor(x, y) { this.x = x; this.y = y; this.w = 24; this.h = 24; this.vx = 60; this.vy = 0; this.dir = 1; }
	update({ time, state }) {
		const dt = time.dt;
		this.vy += 1200*dt;
		this.x += this.vx*this.dir*dt;
		this.y += this.vy*dt;
		// simple ground check via game's collision
		if (state.collides({ x: this.x, y: this.y, w: this.w, h: this.h })) {
			this.y -= this.vy*dt;
			this.vy = 0;
		}
		// change dir on edges
		if (Math.random() < 0.005) this.dir *= -1;
	}
	render({ ctx }) { ctx.fillStyle = '#e5484d'; ctx.fillRect(this.x, this.y, this.w, this.h); }
}

