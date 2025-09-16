export class AudioSystem {
	constructor() {
		this.ctx = null;
		this.masterGain = null;
		this.musicGain = null;
		this.sfxGain = null;
		this.muted = false;
	}

	ensureContext() {
		if (!this.ctx) {
			this.ctx = new (window.AudioContext || window.webkitAudioContext)();
			this.masterGain = this.ctx.createGain();
			this.musicGain = this.ctx.createGain();
			this.sfxGain = this.ctx.createGain();
			this.musicGain.connect(this.masterGain);
			this.sfxGain.connect(this.masterGain);
			this.masterGain.connect(this.ctx.destination);
		}
	}

	setMasterVolume(v) {
		this.ensureContext();
		this.masterGain.gain.value = v;
	}

	setMusicVolume(v) {
		this.ensureContext();
		this.musicGain.gain.value = v;
	}

	setSfxVolume(v) {
		this.ensureContext();
		this.sfxGain.gain.value = v;
	}

	resume() { this.ensureContext(); return this.ctx.resume(); }
}

