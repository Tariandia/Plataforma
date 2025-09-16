export class RNG {
	constructor(seed = 123456789) {
		this.seed = seed >>> 0;
	}

	// xorshift32
	float() {
		let x = this.seed;
		x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
		this.seed = x >>> 0;
		return (this.seed >>> 0) / 0xffffffff;
	}

	int(maxExclusive) { return Math.floor(this.float() * maxExclusive); }
	range(min, max) { return min + this.float() * (max - min); }
}

