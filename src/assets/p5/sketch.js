//https://p5js.org/reference/

//globals
let seed;
let outcome;

let measuringLine;
let rocket;

let speed;
let timeRequired;
let startFlag;
let gameOverFlag;

let num;
let input;
let bet;
let betMultiplier;
let myMultiplier;
let winnings;
let cashOutFlag;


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
  num = 1;
  gameOverFlag = false;
  startFlag = false;
  cashOutFlag = false;
  input = "";
  bet = 0;
  winnings = 0;
  myMultiplier = 0;

  //objects
  measuringLine = new MeasuringLine(width, height, timeRequired);
  rocket = new Rocket();
}

function draw() {
  background(220);

  if(startFlag == false){
    startScreen();
  } else {
    if(!gameOverFlag){
      fill(125);
      noStroke();
      textSize(30);
      text("Click to cash out!",width/2,height-50);
    }

    measuringLine.show();
    measuringLine.update(speed, outcome);
    
    multiplier(width/2,30);


    rocket.show();
  }
  if(gameOverFlag){
    gameEnd();
  }

  //centeringGuide();
}



function startScreen() {
  noStroke();
  fill(155);
  rect(width/2,height/2,width,height);
  
  fill(0);
  textSize(40);
  strokeWeight(2);
  text("Enter your bet:",width/2,height/2-100);
  textSize(30);
  text(input,width/2,height/2-60);

  //changes the fill colour of the button based on the startButtonHover function
  if(startButtonHover()){
    fill(0,0,255);
  } else {
    fill(0,100,255);
  }
  stroke(0);
  strokeWeight(2);
  rect(width/2,height-100,200,50);

  fill(255);
  textSize(25);
  text("Start",width/2,height-90)

  //in case the outcome becomes 1, it is forcefully reset, since that would end the game immediately,
  //which doesn't feel fun
  if(outcome == 1){
    console.log("***Resetting because of outcome: 1***");
    reset();
  }
}

function mouseClicked() {
  if(!startFlag && startButtonHover()){    
    if(input != ""){
      bet = input;
    }
    console.log("Bet: "+bet);
    input = "";

    startFlag = true;
  } else if (startFlag && !gameOverFlag) {
    cashOut();
  } else if (gameOverFlag){
    reset();
  }
}

function gameEnd() {
  stroke(0);
  strokeWeight(2);
  if(cashOutFlag){
    fill(0,155,0);
    square(width/2,height/2,200);
    fill(255);
    text(myMultiplier+"x",width/2,height/2-30);
    text("You won:",width/2,height/2);
    text(winnings+"!",width/2,height/2+30);
  } else {
    fill(155,0,0);
    square(width/2,height/2,200);
    fill(255);
    text(betMultiplier+"x",width/2,height/2-30);
    text("You lost:",width/2,height/2);
    text(bet,width/2,height/2+30);
  }
}

function cashOut() {
  myMultiplier = betMultiplier;

  winnings = bet*myMultiplier;
  winnings = float(winnings.toFixed(2));
  console.log("You won: "+winnings);

  cashOutFlag = true;
}

function multiplier(x, y) { 
  strokeWeight(2);
  fill(125);
  rect(x,y,150,50);

  if(!gameOverFlag){ //using a flag to control when to stop increasing the number

    //this is kind of a weird way to do it, but the "-1" is necessary since num starts from 1
    num += (outcome-1)/timeRequired/60;
  }

  betMultiplier = float(num.toFixed(2));

  fill(255);
  text(num.toFixed(2)+"x",x,y+10);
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
  measuringLine.reset();
  gameOverFlag = false;
  startFlag = false;
  cashOutFlag = false;
  input = "";
  winnings = 0;
  myMultiplier = 0;
}

function keyTyped() {
  if (!startFlag){
    if(/\d/.test(key)) {
      input += key;
    }
  } else if (key == "r" || key == "R"){
    reset();
  }  
}

function startButtonHover() {
  if(
      mouseX > width/2-100 && 
      mouseX < width/2+100 &&
      mouseY > height-125 &&
      mouseY < height-75
    )
  {
    return true;
  } else {
    return false;
  }
}

function centeringGuide() { 
  strokeWeight(2);
  line(0,height/2,width,height/2);
  line(width/2,0,width/2,height);
}