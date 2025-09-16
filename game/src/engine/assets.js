export class AssetManager {
	constructor() {
		this.cache = new Map();
	}

	async loadJSON(url) {
		if (this.cache.has(url)) return this.cache.get(url);
		const res = await fetch(url);
		const data = await res.json();
		this.cache.set(url, data);
		return data;
	}

	async loadImage(url) {
		if (this.cache.has(url)) return this.cache.get(url);
		const img = new Image();
		img.decoding = 'async';
		img.src = url;
		await img.decode();
		this.cache.set(url, img);
		return img;
	}

	async loadAudioBuffer(url) {
		if (this.cache.has(url)) return this.cache.get(url);
		const res = await fetch(url);
		const array = await res.arrayBuffer();
		this.cache.set(url, array);
		return array;
	}
}

