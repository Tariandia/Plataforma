export class TileMap {
	constructor({ width, height, tileSize, layers, tileset }) {
		this.width = width;
		this.height = height;
		this.tileSize = tileSize;
		this.layers = layers; // array of { name, data: Uint16Array or number[], solid: boolean }
		this.tileset = tileset; // { image: HTMLImageElement, columns: number, tileSize: number }
	}

	static fromJSON(json, tilesetImage) {
		const { width, height, tileSize, layers, tileset } = json;
		const ts = { image: tilesetImage, columns: tileset.columns, tileSize };
		const parsedLayers = layers.map(l => ({
			name: l.name,
			solid: !!l.solid,
			data: (l.data instanceof Array) ? new Uint16Array(l.data) : l.data,
		}));
		return new TileMap({ width, height, tileSize, layers: parsedLayers, tileset: ts });
	}

	get(x, y, layerIndex = 0) {
		if (x < 0 || y < 0 || x >= this.width || y >= this.height) return 0;
		const layer = this.layers[layerIndex];
		return layer.data[y * this.width + x];
	}

	isSolidAtWorld(px, py) {
		const x = Math.floor(px / this.tileSize);
		const y = Math.floor(py / this.tileSize);
		for (let i = 0; i < this.layers.length; i++) {
			const layer = this.layers[i];
			if (!layer.solid) continue;
			const t = this.get(x, y, i);
			if (t !== 0) return true;
		}
		return false;
	}

	draw(ctx, camera) {
		const ts = this.tileSize;
		const img = this.tileset.image;
		const cols = this.tileset.columns;
		const x0 = Math.max(0, Math.floor(camera.x / ts));
		const y0 = Math.max(0, Math.floor(camera.y / ts));
		const x1 = Math.min(this.width-1, Math.floor((camera.x + camera.w) / ts) + 1);
		const y1 = Math.min(this.height-1, Math.floor((camera.y + camera.h) / ts) + 1);
		for (let li = 0; li < this.layers.length; li++) {
			const layer = this.layers[li];
			for (let y = y0; y <= y1; y++) {
				for (let x = x0; x <= x1; x++) {
					const t = this.get(x, y, li);
					if (!t) continue;
					const sx = ((t-1) % cols) * ts;
					const sy = Math.floor((t-1) / cols) * ts;
					ctx.drawImage(img, sx, sy, ts, ts, x*ts, y*ts, ts, ts);
				}
			}
		}
	}
}

