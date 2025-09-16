export class Time {
	constructor() {
		this.last = 0;
		this.dt = 0;
		this.sinceStart = 0;
		this.fps = 0;
	}

	update(nowMs) {
		if (this.last === 0) this.last = nowMs;
		const delta = Math.max(0, Math.min(100, nowMs - this.last));
		this.dt = delta / 1000;
		this.sinceStart += this.dt;
		this.last = nowMs;
		this.fps = 1 / (this.dt || 1/60);
	}
}

