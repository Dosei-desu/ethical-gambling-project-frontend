import p5 from "p5";

export default class Rocket {
  p: p5;

  //TODO: add animation for start, explosion, and wiggle as it moves

  constructor(p: p5) {
    this.p = p;
  }

  show() {
    const p = this.p;

    p.fill(255, 0, 0);
    p.strokeWeight(2);
    p.triangle(p.width - 30, p.height / 2 - 10, p.width - 75, 50 + p.height / 2, p.width - 90, 25 + p.height / 2);
  }
}