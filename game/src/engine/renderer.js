export class Renderer {
	constructor(ctx) {
		this.ctx = ctx;
	}

	clear(color, w, h) {
		const c = this.ctx;
		if (color) { c.fillStyle = color; c.fillRect(0,0,w,h); }
		else c.clearRect(0,0,w,h);
	}

	rect(x, y, w, h, color) {
		const c = this.ctx;
		c.fillStyle = color;
		c.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
	}

	text(text, x, y, color = '#fff', size = 16, align = 'left') {
		const c = this.ctx;
		c.fillStyle = color;
		c.font = `${size}px monospace`;
		c.textAlign = align;
		c.fillText(text, Math.floor(x), Math.floor(y));
	}

	image(img, sx, sy, sw, sh, dx, dy, dw, dh) {
		this.ctx.drawImage(img, sx, sy, sw, sh, Math.floor(dx), Math.floor(dy), Math.floor(dw), Math.floor(dh));
	}
}

