//https://p5js.org/reference/

//globals
let seed;
let outcome;

let measuringLine;
let speed;
let timeRequired;
let multSpeed;
let num;
let betMultiplier;
let flag;

function setup() {
  createCanvas(800, 800);
  frameRate(60);

  //center aligns text and rectangles
  rectMode(CENTER);
  textAlign(CENTER);

  //random seed and predetermined result for game
  seed = Math.random() * 1000;
  outcome = new RNG(seed).nextRange(10,100) / 10; //dividing by 10 to turn into a float

  //logging for debugging purposes
  console.log("seed: "+seed);
  console.log("outcome: "+outcome);

  //variables
  speed = 5; //determines the speed
  timeRequired = ((outcome*400)-height/2)/speed/60; //time required to reach outcome
  console.log("Required time: "+timeRequired+" seconds"); //prints time to check
  multSpeed = outcome/timeRequired/60; //calculates the per fps tick increment required for the multiplier
  num = 1;
  flag = true;

  //objects
  measuringLine = new MeasuringLine(width, height, timeRequired);
}

function draw() {
  background(220);

  measuringLine.show();
  measuringLine.update(speed, outcome);
  
  multiplier(width/2,30);


  rocket();

  //centeringGuide();
}





function mouseClicked() {
  reset();
}

function reset() { 
  seed = Math.random() * 1000;
  outcome = new RNG(seed).nextRange(10,100) / 10;
  
  console.log("-----RESET-----");
  console.log("seed: "+seed);
  console.log("outcome: "+outcome);

  timeRequired = ((outcome*400)-height/2)/speed/60;
  console.log("Required time: "+timeRequired+" seconds");
  num = 1;
  multSpeed = outcome/timeRequired/60;
  measuringLine.reset();
  flag = true;
}

function multiplier(x, y) { 
  strokeWeight(2);
  fill(125);
  rect(x,y,150,50);

  if(flag){ //using a flag to control when to stop increasing the number
    //this is kind of a weird way to do it, but the "-1" is necessary since num starts from 1
    num += (outcome-1)/timeRequired/60;
  }

  betMultiplier = float(num.toFixed(2));

  fill(255);
  text(num.toFixed(2)+"x",x,y+10);
}

function rocket() {
  fill(255,0,0);
  strokeWeight(2);
  triangle(width-30,height/2-10,width-75,50+height/2,width-90,25+height/2);
}

function centeringGuide() { 
  strokeWeight(2);
  line(0,height/2,width,height/2);
  line(width/2,0,width/2,height);
}