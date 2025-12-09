import p5 from "p5";
import Rocket from "./rocket";
import RNG from "./rng";
import MeasuringLine from "./measuringline";


//https://p5js.org/reference/

const sketch = (p: p5) => {
  
  //globals
  let seed: any;
  let outcome: number;

  let measuringLine: any;
  let rocket: Rocket;

  let speed: number;
  let timeRequired: number;
  let startFlag: boolean;
  let gameOverFlag: boolean;

  let num: number;
  let input: string;
  let bet: number;
  let betMultiplier: number;
  let myMultiplier: number;
  let winnings: number;
  let cashOutFlag: boolean;


  p.setup = () => {
    p.createCanvas(800, 800);
    p.frameRate(60);

    //center aligns text and rectangles
    p.rectMode(p.CENTER);
    p.textAlign(p.CENTER);

    //random seed and predetermined result for game
    seed = Math.random() * 1000;
    outcome = new RNG(seed).nextRange(10,100) / 10; //dividing by 10 to turn into a float

    //logging for debugging purposes
    console.log("seed: "+seed);
    console.log("outcome: "+outcome);

    //variables
    speed = 5; //determines the speed
    timeRequired = ((outcome*400)-p.height/2)/speed/60; //time required to reach outcome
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
    measuringLine = new MeasuringLine(p, p.width, p.height);
    rocket = new Rocket(p);
  };

  p.draw = () => {
    p.background(220);

    if(startFlag == false){
      startScreen();
    } else {
      if(!gameOverFlag && !cashOutFlag){
        p.fill(125);
        p.noStroke();
        p.textSize(30);
        p.text("Click to cash out!", p.width/2, p.height-50);
      } else if (!gameOverFlag){
        p.fill(0,125,0);
        p.noStroke();
        p.textSize(30);
        p.text("Locked in at: "+myMultiplier+"x", p.width/2, p.height-50);
      }

      measuringLine.show();
      measuringLine.update(speed, outcome, () => {
        gameOverFlag = true;
        let count = measuringLine.y - p.height;
        let timeLapsed = count / speed / 60;
        console.log("Actual time: " + timeLapsed + " seconds");
      });
      
      multiplier(p.width/2,30);


      rocket.show();
    }
    if(gameOverFlag){
      gameEnd();
    }

    //centeringGuide();
  };


  function startScreen() {
    p.noStroke();
    p.fill(155);
    p.rect(p.width/2, p.height/2, p.width, p.height);
    
    p.fill(0);
    p.textSize(40);
    p.strokeWeight(2);
    p.text("Enter your bet:", p.width/2, p.height/2-100);
    p.textSize(30);
    p.text(input, p.width/2, p.height/2-60);

    //changes the fill colour of the button based on the startButtonHover function
    if(startButtonHover()){
      p.fill(0,0,255);
    } else {
      p.fill(0,100,255);
    }
    p.stroke(0);
    p.strokeWeight(2);
    p.rect(p.width/2, p.height-100, 200, 50);

    p.fill(255);
    p.textSize(25);
    p.text("Start", p.width/2, p.height-90)

    //in case the outcome becomes 1, it is forcefully reset, since that would end the game immediately,
    //which doesn't feel fun
    if(outcome == 1){
      console.log("***Resetting because of outcome: 1***");
      reset();
    }
  };

  p.mouseClicked = () => {
    if(!startFlag && startButtonHover()){    
      if(input != ""){
        bet = parseInt(input);
      }
      console.log("Bet: "+bet);
      input = "";

      startFlag = true;
    } else if (startFlag && !gameOverFlag && !cashOutFlag) {
      cashOut();
    } else if (gameOverFlag){
      delay(1500, () => {
        reset();
      })
    }
  };

  function gameEnd() {
    p.stroke(0);
    p.strokeWeight(2);
    if(cashOutFlag){
      p.fill(0,155,0);
      p.square(p.width/2, p.height/2, 200);
      p.fill(255);
      p.text(myMultiplier+"x", p.width/2, p.height/2-30);
      p.text("You won:", p.width/2, p.height/2);
      p.text(winnings+"!", p.width/2, p.height/2+30);
    } else {
      p.fill(155,0,0);
      p.square(p.width/2, p.height/2,200);
      p.fill(255);
      p.text(betMultiplier+"x", p.width/2, p.height/2-30);
      p.text("You lost:", p.width/2, p.height/2);
      p.text(bet, p.width/2, p.height/2+30);
    }
  };

  function delay(milliseconds: number, callback: () => void){
    setTimeout(callback, milliseconds);
  }

  function cashOut() {
    myMultiplier = betMultiplier;

    winnings = bet*myMultiplier;
    winnings = parseFloat(winnings.toFixed(2));
    console.log("You won: "+winnings);

    cashOutFlag = true;
  };

  function multiplier(x: number, y: number) { 
    p.strokeWeight(2);
    p.fill(125);
    p.rect(x, y, 150, 50);

    if(!gameOverFlag){ //using a flag to control when to stop increasing the number

      //this is kind of a weird way to do it, but the "-1" is necessary since num starts from 1
      num += (outcome-1)/timeRequired/60;
    }

    betMultiplier = parseFloat(num.toFixed(2));

    p.fill(255);
    p.text(num.toFixed(2)+"x", x, y+10);
  };

  function reset() { 
    seed = Math.random() * 1000;
    outcome = new RNG(seed).nextRange(10,100) / 10;
    
    console.log("-----RESET-----");
    console.log("seed: "+seed);
    console.log("outcome: "+outcome);

    timeRequired = ( (outcome*400) - p.height/2 ) / speed / 60;
    console.log("Required time: " + timeRequired + " seconds");

    num = 1;
    measuringLine.reset();
    gameOverFlag = false;
    startFlag = false;
    cashOutFlag = false;
    input = "";
    winnings = 0;
    myMultiplier = 0;
  };

  p.keyTyped = () => {
    if (!startFlag){
      if(/\d/.test(p.key)) {
        input += p.key;
      }
    } else if (p.key == "r" || p.key == "R"){
      //TODO: remove this
      reset();
    }  
  };

  function startButtonHover() {
    if(
        p.mouseX > p.width/2-100 && 
        p.mouseX < p.width/2+100 &&
        p.mouseY > p.height-125 &&
        p.mouseY < p.height-75
      )
    {
      return true;
    } else {
      return false;
    }
  };

  //used for checking alignments
  function centeringGuide() { 
    p.strokeWeight(2);
    p.line(0, p.height/2, p.width, p.height/2);
    p.line(p.width/2, 0, p.width/2, p.height);
  }
};

export default sketch;