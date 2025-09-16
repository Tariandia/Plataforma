export class Input {
	constructor(element) {
		this.element = element;
		this.keysDown = new Set();
		this.keysPressed = new Set();
		this.keysReleased = new Set();
		this.mouse = { x: 0, y: 0, down: false, pressed: false, released: false };

		this._bind();
	}

	_bind() {
		window.addEventListener('keydown', e => {
			if (!this.keysDown.has(e.code)) this.keysPressed.add(e.code);
			this.keysDown.add(e.code);
		});
		window.addEventListener('keyup', e => {
			this.keysDown.delete(e.code);
			this.keysReleased.add(e.code);
		});
		this.element.addEventListener('mousemove', e => {
			const rect = this.element.getBoundingClientRect();
			this.mouse.x = (e.clientX - rect.left) * (this.element.width / rect.width);
			this.mouse.y = (e.clientY - rect.top) * (this.element.height / rect.height);
		});
		this.element.addEventListener('mousedown', () => {
			this.mouse.pressed = !this.mouse.down;
			this.mouse.down = true;
		});
		this.element.addEventListener('mouseup', () => {
			this.mouse.down = false;
			this.mouse.released = true;
		});
	}

	update() {
		this.keysPressed.clear();
		this.keysReleased.clear();
		this.mouse.pressed = false;
		this.mouse.released = false;
	}

	isDown(code) { return this.keysDown.has(code); }
	isPressed(code) { return this.keysPressed.has(code); }
	isReleased(code) { return this.keysReleased.has(code); }
}

