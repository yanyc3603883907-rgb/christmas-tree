export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b,v));
export const mod = (n, m) => ((n % m) + m) % m;

// 单位质量弹簧。子步限制在 1/120s，手势结束时保留速度。
export class Spring {
  constructor(value = 0) { this.reset(value); }
  reset(value) {
    this.x = this.to = value;
    this.v = 0;
  }
  step(dt, k = 260, c = 24) {
    if (this.rest) return;
    const n = Math.max(1, Math.ceil(dt * 120));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      this.v += (k * (this.to - this.x) - c * this.v) * h;
      this.x += this.v * h;
    }
    if (Math.abs(this.to - this.x) < .00025 && Math.abs(this.v) < .004) this.reset(this.to);
  }
  get rest() { return this.x === this.to && this.v === 0; }
}
