(function() {
	const c = {
		frameMs: 20,
		hopMs: 10,
		historyMs: 500,
		minRms: .015,
		attackRatio: 1.45,
		fluxThreshold: .025,
		refractoryMs: 200
	};
	var m = class {
		constructor(t, e = {}) {
			if (this.sampleRate = t, this.ring = new Float32Array(0), this.writeIndex = 0, this.sampleCount = 0, this.lastFrameAtSample = 0, this.nextFrameAt = 0, this.frames = [], this.lastAcceptedTime = Number.NEGATIVE_INFINITY, this.nextId = 0, this.laneHistory = [], this.cancelled = !1, !Number.isFinite(t) || t <= 0) throw new RangeError("sampleRate must be positive");
			this.options = {
				...c,
				...e
			}, this.ring = new Float32Array(Math.max(1, Math.ceil(t * this.options.frameMs / 1e3)));
		}
		get retainedSampleCapacity() {
			return this.ring.length;
		}
		get retainedFrameCount() {
			return this.frames.length;
		}
		get isCancelled() {
			return this.cancelled;
		}
		get finalizedThroughMs() {
			return Math.max(0, (this.lastFrameAtSample - 1) * 1e3 / this.sampleRate);
		}
		push(t) {
			if (this.cancelled) return [];
			const e = [], s = Math.max(1, Math.round(this.sampleRate * this.options.hopMs / 1e3));
			for (let i = 0; i < t.length; i++) if (this.ring[this.writeIndex] = t[i], this.writeIndex = (this.writeIndex + 1) % this.ring.length, this.sampleCount++, this.sampleCount >= this.nextFrameAt + this.ring.length) {
				this.lastFrameAtSample = this.sampleCount;
				const r = this.measureFrame(), n = this.acceptFrame(r);
				n && e.push(n), this.nextFrameAt += s;
			}
			return e;
		}
		finish() {
			return [];
		}
		cancel() {
			this.cancelled = !0, this.ring = new Float32Array(0), this.frames = [];
		}
		reset() {
			this.cancelled = !1, this.ring = new Float32Array(Math.max(1, Math.ceil(this.sampleRate * this.options.frameMs / 1e3))), this.writeIndex = 0, this.sampleCount = 0, this.lastFrameAtSample = 0, this.nextFrameAt = 0, this.frames = [], this.lastAcceptedTime = Number.NEGATIVE_INFINITY, this.nextId = 0, this.laneHistory = [];
		}
		measureFrame() {
			let t = 0, e = 0, s = 0;
			for (let r = 0; r < this.ring.length; r++) {
				const n = this.ring[(this.writeIndex + r) % this.ring.length];
				t += n * n, r > 0 && n * s < 0 && e++, s = n;
			}
			const i = this.ring.length;
			return {
				timeMs: (this.sampleCount - 1) * 1e3 / this.sampleRate,
				rms: Math.sqrt(t / i),
				zcr: e / i
			};
		}
		acceptFrame(t) {
			const e = Math.max(1, Math.ceil(this.options.historyMs / this.options.hopMs)), s = this.frames;
			let i = 0;
			for (const o of s) i += o.rms;
			i = s.length ? i / s.length : t.rms;
			const r = s.at(-1), n = Math.max(0, t.rms - (r?.rms ?? 0)), p = t.rms >= this.options.minRms && t.rms >= Math.max(this.options.minRms, i * this.options.attackRatio) && n >= this.options.fluxThreshold && t.timeMs - this.lastAcceptedTime >= this.options.refractoryMs;
			if (s.push(t), s.length > e && s.shift(), !p) return;
			this.lastAcceptedTime = t.timeMs;
			let a = t.zcr < .02 ? 0 : t.zcr < .05 ? 1 : t.zcr < .12 ? 2 : 3;
			const u = this.laneHistory.at(-1);
			if (a === u && (a = (a + 2) % 4), this.laneHistory.length >= 2) {
				const o = this.laneHistory.slice(-2), d = o.every((l) => l < 2), g = o.every((l) => l >= 2);
				d && a < 2 ? a += 2 : g && a >= 2 && (a -= 2);
			}
			return this.laneHistory.push(a), this.laneHistory.length > 8 && this.laneHistory.shift(), {
				id: this.nextId++,
				time: t.timeMs,
				lane: a,
				pitch: 0,
				duration: 0
			};
		}
	};
	let h = null;
	self.onmessage = (t) => {
		const { type: e, id: s } = t.data;
		if (e === "cancel") {
			h?.cancel(), h = null;
			return;
		}
		if (e === "finish") {
			self.postMessage({ type: "done" });
			return;
		}
		if (e !== "push" || !t.data.pcm || !t.data.sampleRate) return;
		h ??= new m(t.data.sampleRate);
		const i = h.push(t.data.pcm);
		self.postMessage({
			type: "chart",
			id: s,
			notes: i,
			throughMs: h.finalizedThroughMs
		});
	};
})();
