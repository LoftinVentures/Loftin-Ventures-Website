// Counts push-ups from tiny grayscale frames taken by a phone lying face up on
// the floor. It learns what this person's top and bottom positions look like,
// then measures how far each new frame has moved from one to the other.
// No face recognition, and no frame is kept or sent anywhere.
(function (root) {
  const W = 16;
  const H = 12;
  // Travel is measured from the last turning point, as a share of the practice
  // rep, so sliding a little off centre during the minute doesn't lose reps.
  const TRAVEL_DOWN = 0.5;
  const TRAVEL_UP = 0.4;
  const LEARN = 0.3; // how far each counted rep pulls the learned positions
  const MIN_SHRINK = 0.7; // learning can't make a rep much easier than practice
  const MIN_REP_MS = 350;
  const MIN_CHANGE = 2.2; // less than this and top and bottom look the same

  // Shape of the picture plus its brightness. Phones brighten dark pictures
  // by themselves, so brightness alone can't be trusted.
  function features(gray) {
    const n = gray.length;
    let mean = 0;
    for (const v of gray) mean += v;
    mean /= n;
    let variance = 0;
    for (const v of gray) variance += (v - mean) ** 2;
    const spread = Math.sqrt(variance / n) + 15;
    const out = new Float32Array(n + 1);
    for (let i = 0; i < n; i++) out[i] = (gray[i] - mean) / spread / Math.sqrt(n) * 4;
    out[n] = mean / 40;
    return out;
  }

  function average(frames) {
    const out = new Float32Array(frames[0].length);
    for (const f of frames) for (let i = 0; i < f.length; i++) out[i] += f[i] / frames.length;
    return out;
  }

  class RepCounter {
    // topFrames and bottomFrames: arrays of gray frames from calibration
    constructor(topFrames, bottomFrames) {
      this.top = average(topFrames.map(features));
      this.bottom = average(bottomFrames.map(features));
      this.measure();
      this.practice2 = this.length2;
      this.usable = Math.sqrt(this.length2) >= MIN_CHANGE;
      this.reps = 0;
      this.depth = 0;
      this.isDown = false;
      this.turn = 0; // highest point while up, lowest point while down
      this.lastRep = -Infinity;
    }

    measure() {
      this.axis = this.bottom.map((v, i) => v - this.top[i]);
      this.length2 = this.axis.reduce((s, v) => s + v * v, 0);
    }

    // Follow someone who slides off centre: after each counted rep, move the
    // learned positions a little towards the ones just seen.
    learn() {
      const before = [this.top, this.bottom];
      this.top = this.top.map((v, i) => v + LEARN * (this.seenTop[i] - v));
      this.bottom = this.bottom.map((v, i) => v + LEARN * (this.seenBottom[i] - v));
      this.measure();
      if (this.length2 < this.practice2 * MIN_SHRINK ** 2) {
        [this.top, this.bottom] = before;
        this.measure();
      }
    }

    // Returns true when this frame completes a rep.
    push(gray, ms) {
      const f = features(gray);
      let dot = 0;
      for (let i = 0; i < f.length; i++) dot += (f[i] - this.top[i]) * this.axis[i];
      this.depth += 0.7 * (dot / this.length2 - this.depth);
      if (this.isDown ? this.depth >= this.turn : this.depth <= this.turn || !this.seenTop) {
        this.turn = this.depth;
        if (this.isDown) this.seenBottom = f;
        else this.seenTop = f;
      }
      if (!this.isDown && this.depth - this.turn > TRAVEL_DOWN) {
        this.isDown = true;
        this.turn = this.depth;
        this.seenBottom = f;
      } else if (this.isDown && this.turn - this.depth > TRAVEL_UP) {
        this.isDown = false;
        this.turn = this.depth;
        this.learn();
        this.seenTop = f;
        if (ms - this.lastRep >= MIN_REP_MS) {
          this.lastRep = ms;
          this.reps++;
          return true;
        }
      }
      return false;
    }
  }

  root.PushupCounter = { RepCounter, W, H };
})(typeof window === "undefined" ? globalThis : window);
