import p5 from "p5";

export default class MeasuringLine {
  private p: p5;
  public x: number;
  public y: number;

  constructor(p: p5, w: number, h: number) {
    this.p = p;
    this.x = w;
    this.y = h;
  }

  show() {
    const p = this.p;
    let lineInterval = p.height/2/10;
    //the idea is just to make one long object that expands outside of the screen at the top,
    //and then incrementing the Y value to animate it until it hits a certain length
    p.stroke(0);
    p.strokeWeight(5);
    p.line(this.x-30, (this.y*-5), this.x-30, this.y);
    p.fill(255);
    p.textSize(25);
    //draws lines between each of the numbers
    for (let index = 1; index < 110; index++) {
      if(index % 10 != 0){ //modulo 10 != 0 means it will skip spots where the numbers are
        p.text('-',this.x-15,this.y-(lineInterval*index));
      }
    }
    //numbers to tell what the multiplier is
    p.text('0', this.x-15, this.y);
    p.text('1', this.x-15, this.y-p.height/2);
    p.text('2', this.x-15, this.y-p.height);
    p.text('3', this.x-15, this.y-p.height*1.5);
    p.text('4', this.x-15, this.y-p.height*2);
    p.text('5', this.x-15, this.y-p.height*2.5);
    p.text('6', this.x-15, this.y-p.height*3);
    p.text('7', this.x-15, this.y-p.height*3.5);
    p.text('8', this.x-15, this.y-p.height*4);
    p.text('9', this.x-15, this.y-p.height*4.5);
    p.text('10', this.x-15, this.y-p.height*5);
    p.text('11', this.x-15, this.y-p.height*5.5); 
  }

  update(speed: number, distance: number, gameOver?: () => void) {
    const p = this.p;

    if(this.y < (distance*400)+ p.height/2) {
      this.y += speed;
    } else {
      if (gameOver) {
        gameOver();
      }
    }
  }

  reset() {
    this.y = this.p.height;
  }
}