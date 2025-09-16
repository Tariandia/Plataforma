const KEY = 'plataformer-ultra-save-v1';

export class SaveSystem {
	constructor() {
		this.data = { settings: { master: 1, music: 0.7, sfx: 0.9 }, progress: { unlockedLevels: ['nivel1'] } };
		this._load();
	}

	_load() {
		try {
			const raw = localStorage.getItem(KEY);
			if (raw) this.data = JSON.parse(raw);
		} catch {}
	}

	_save() {
		try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch {}
	}

	getSettings() { return this.data.settings; }
	setSettings(s) { this.data.settings = { ...this.data.settings, ...s }; this._save(); }
	getProgress() { return this.data.progress; }
	unlockLevel(id) { if (!this.data.progress.unlockedLevels.includes(id)) this.data.progress.unlockedLevels.push(id); this._save(); }
}

