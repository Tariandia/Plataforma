export class Camera {
	constructor(viewWidth, viewHeight) {
		this.x = 0;
		this.y = 0;
		this.w = viewWidth;
		this.h = viewHeight;
		this.limits = { x: 0, y: 0, w: 100000, h: 100000 };
	}

	setBounds(x, y, w, h) { this.limits = { x, y, w, h }; }

	lookAt(x, y) {
		this.x = Math.floor(x - this.w / 2);
		this.y = Math.floor(y - this.h / 2);
		this.x = Math.max(this.limits.x, Math.min(this.limits.x + this.limits.w - this.w, this.x));
		this.y = Math.max(this.limits.y, Math.min(this.limits.y + this.limits.h - this.h, this.y));
	}

	apply(ctx) { ctx.translate(-this.x, -this.y); }
}

