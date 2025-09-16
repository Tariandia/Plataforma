export class LevelLoader {
	constructor(assets) { this.assets = assets; }
	async loadById(id) {
		try {
			const json = await this.assets.loadJSON(`./assets/levels/${id}.json`);
			return json;
		} catch {
			return null;
		}
	}
}

