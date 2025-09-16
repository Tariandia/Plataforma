import { Renderer } from '../engine/renderer.js';
import { Camera } from '../engine/camera.js';
import { TileMap } from '../engine/tilemap.js';
import { EntityManager, Enemy } from '../engine/entities.js';
import { ParticleSystem } from '../engine/particles.js';
import { LevelLoader } from '../engine/levels.js';

export class GameState {
	async enter(services, params) {
		this.renderer = new Renderer(services.ctx);
		this.camera = new Camera(services.canvas.width, services.canvas.height);
		this.entities = new EntityManager();
		this.particles = new ParticleSystem();
		this.levelLoader = new LevelLoader(services.assets);
		// Minimal level inline for now
		const tileSize = 32;
		const width = 60, height = 20;
		const groundY = 16;
		const data = new Array(width*height).fill(0);
		for (let x = 0; x < width; x++) {
			data[(groundY)*width + x] = 2;
			data[(groundY+1)*width + x] = 2;
		}
		for (let i = 5; i < 55; i+=10) {
			data[(groundY-3)*width + i] = 1;
			data[(groundY-6)*width + i+3] = 1;
		}
		const solidLayer = { name: 'solid', solid: true, data };
		const decoLayer = { name: 'deco', solid: false, data: new Array(width*height).fill(0) };
		const tilesetImage = await services.assets.loadImage('./assets/tilesets/tiles.png').catch(() => this._makeTilesFallback(tileSize));
		this.map = new TileMap({ width, height, tileSize, layers: [decoLayer, solidLayer], tileset: { image: tilesetImage, columns: 8, tileSize } });
		this.camera.setBounds(0, 0, width*tileSize, height*tileSize);
		this.player = { x: 64, y: 64, vx: 0, vy: 0, w: 24, h: 28, onGround: false };
		// Spawn some enemies
		for (let i = 0; i < 5; i++) this.entities.add(new Enemy(200 + i*180, 100));
		this.gravity = 1200;
		this.speed = 220;
		this.jumpVel = -420;
		this.paused = false;
	}

	_makeTilesFallback(ts) {
		const c = document.createElement('canvas');
		c.width = ts*8; c.height = ts*8;
		const cx = c.getContext('2d');
		cx.imageSmoothingEnabled = false;
		for (let i = 0; i < 64; i++) {
			const x = (i % 8) * ts, y = Math.floor(i/8) * ts;
			cx.fillStyle = i % 2 === 0 ? '#3a3f5a' : '#2b2f44';
			cx.fillRect(x,y,ts,ts);
			cx.fillStyle = 'rgba(255,255,255,0.08)';
			cx.fillRect(x+2,y+2,ts-4,ts-4);
		}
		return c;
	}

	_updatePlayer(services) {
		const { input, time } = services;
		const p = this.player; const dt = time.dt;
		const left = input.isDown('ArrowLeft') || input.isDown('KeyA');
		const right = input.isDown('ArrowRight') || input.isDown('KeyD');
		const jump = input.isPressed('Space') || input.isPressed('KeyZ') || input.isPressed('KeyX');
		p.vx = 0;
		if (left) p.vx -= this.speed;
		if (right) p.vx += this.speed;
		p.vy += this.gravity * dt;
		if (jump && p.onGround) { p.vy = this.jumpVel; p.onGround = false; }
		this._moveAndCollide(p, dt);
		this.camera.lookAt(p.x + p.w/2, p.y + p.h/2);
	}

	_moveAndCollide(p, dt) {
		const ts = this.map.tileSize;
		// Horizontal
		p.x += p.vx * dt;
		if (this._rectTileCollide(p)) {
			if (p.vx > 0) p.x = Math.floor((p.x + p.w) / ts) * ts - p.w - 0.01;
			else if (p.vx < 0) p.x = Math.floor((p.x) / ts + 1) * ts + 0.01;
		}
		// Vertical
		p.y += p.vy * dt;
		p.onGround = false;
		if (this._rectTileCollide(p)) {
			if (p.vy > 0) { p.y = Math.floor((p.y + p.h) / ts) * ts - p.h - 0.01; p.vy = 0; p.onGround = true; }
			else if (p.vy < 0) { p.y = Math.floor((p.y) / ts + 1) * ts + 0.01; p.vy = 0; }
		}
	}

	_rectTileCollide(r) {
		const ts = this.map.tileSize;
		const x0 = Math.floor(r.x / ts);
		const x1 = Math.floor((r.x + r.w) / ts);
		const y0 = Math.floor(r.y / ts);
		const y1 = Math.floor((r.y + r.h) / ts);
		for (let y = y0; y <= y1; y++) {
			for (let x = x0; x <= x1; x++) {
				for (let li = 0; li < this.map.layers.length; li++) {
					const layer = this.map.layers[li];
					if (!layer.solid) continue;
					if (this.map.get(x, y, li)) return true;
				}
			}
		}
		return false;
	}

	update(services) {
		const { input, machine } = services;
		if (input.isPressed('Escape')) machine.change('menu');
		if (input.isPressed('KeyP')) this.paused = !this.paused;
		if (this.paused) return;
		this._updatePlayer(services);
		this.entities.update({ ...services, state: this });
		this.particles.update(services.time.dt);
	}

	render({ ctx, canvas }) {
		this.renderer.clear('#0a0d14', canvas.width, canvas.height);
		ctx.save();
		this.camera.apply(ctx);
		this.map.draw(ctx, this.camera);
		// Player
		ctx.fillStyle = '#f5d90a';
		ctx.fillRect(Math.floor(this.player.x), Math.floor(this.player.y), this.player.w, this.player.h);
		// Entities
		this.entities.render({ ctx });
		// Particles
		this.particles.render(ctx);
		ctx.restore();
		// HUD
		this.renderer.text('ESC: Menu  |  Setas/AD: mover  |  Espaço: pular  |  P: Pausa', 12, canvas.height - 16, '#9cf', 16, 'left');
		if (this.paused) {
			ctx.fillStyle = 'rgba(0,0,0,0.5)';
			ctx.fillRect(0,0,canvas.width,canvas.height);
			this.renderer.text('PAUSADO', canvas.width/2, canvas.height/2, '#fff', 42, 'center');
			this.renderer.text('Pressione P para continuar', canvas.width/2, canvas.height/2 + 40, '#bbb', 18, 'center');
		}
	}
}

