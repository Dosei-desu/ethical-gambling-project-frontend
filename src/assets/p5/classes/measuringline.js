class MeasuringLine {
  constructor(w, h) {
    this.x = w;
    this.y = h;
  }

  show() {
    let lineInterval = height/2/10;
    //the idea is just to make one long object that expands outside of the screen at the top,
    //and then incrementing the Y value to animate it until it hits a certain length
    stroke(0);
    strokeWeight(5);
    line(this.x-30, (this.y*-5), this.x-30, this.y);
    fill(255);
    textSize(25);
    //draws lines between each of the numbers
    for (let index = 1; index < 110; index++) {
      if(index % 10 != 0){ //modulo 10 != 0 means it will skip spots where the numbers are
        text('-',this.x-15,this.y-(lineInterval*index));
      }
    }
    //numbers to tell what the multiplier is
    text('0',this.x-15,this.y);
    text('1',this.x-15,this.y-height/2);
    text('2',this.x-15,this.y-height);
    text('3',this.x-15,this.y-height*1.5);
    text('4',this.x-15,this.y-height*2);
    text('5',this.x-15,this.y-height*2.5);
    text('6',this.x-15,this.y-height*3);
    text('7',this.x-15,this.y-height*3.5);
    text('8',this.x-15,this.y-height*4);
    text('9',this.x-15,this.y-height*4.5);
    text('10',this.x-15,this.y-height*5);
    text('11',this.x-15,this.y-height*5.5); 
  }

  update(speed, distance) {
    if(this.y < (distance*400)+height/2) {
      this.y += speed;
    } else {
      gameOverFlag = true;
      let count = this.y-height;
      let timeLapsed = count/speed/60;
      console.log("Actual time: "+(timeLapsed)+" seconds")
    }
  }

  reset() {
    this.y = height;
  }
}