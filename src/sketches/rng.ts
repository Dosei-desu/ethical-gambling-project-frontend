//The main purpose is to produce a random result, but make it replicable with the known seed:
/*For example:
  seed: 240.17088823808385
  outcome: 4.7x
*/

//Electronic Random Number Generator found at the following link and trimmed to only include necessary parts:
//https://stackoverflow.com/questions/424292/seedable-javascript-random-number-generator
export default class RNG {
  private m: number;
  private a: number;
  private c: number;
  private state: number;

  constructor(seed: number) {
    // LCG using GCC's constants
    this.m = 0x80000000; // 2**31;
    this.a = 1103515245;
    this.c = 12345;

    this.state = seed ? seed : Math.floor(Math.random() * (this.m - 1));
  }
  
  nextInt() {
    this.state = (this.a * this.state + this.c) % this.m;
    return this.state;
  }

  nextRange(start: number, end: number) {
    var rangeSize = end - start;
    var randomUnder1 = this.nextInt() / this.m;
    return start + Math.floor(randomUnder1 * rangeSize);
  }
}
