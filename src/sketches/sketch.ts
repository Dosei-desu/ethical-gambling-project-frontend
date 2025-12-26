import p5 from "p5";
import Rocket from "./rocket";
import RNG from "./rng";
import MeasuringLine from "./measuringline";
import type { GameResultRequest } from "../api/gameresult";


//https://p5js.org/reference/

export default function sketch(
  p: p5, 
  getBalance: () => number, 
  deposit: (amount: number) => Promise<void>, 
  withdrawal: (amount: number) => Promise<void>,
  saveResult: (gameResult: GameResultRequest) => Promise<void>
) {

  //globals
  let seed: any;
  let outcome: number;

  let measuringLine: any;
  let rocket: Rocket;

  let speed: number;
  let timeRequired: number;
  let startFlag: boolean;
  let gameOverFlag: boolean;
  
  let input: number;
  let bet: number;
  let num: number;
  let betMultiplier: number;
  let myMultiplier: number;
  let winnings: number;
  let cashOutFlag: boolean;
  let calledApi: boolean;
  let betAllowed: boolean;


  p.setup = async () => {
    //sketch size and framerate
    p.createCanvas(800, 800);
    p.frameRate(60);

    //center aligns text and rectangles
    p.rectMode(p.CENTER);
    p.textAlign(p.CENTER);

    //random seed and predetermined result for game
    seed = Math.random() * 1000;
    outcome = new RNG(seed).nextRange(10,100) / 10; //dividing by 10 to turn into a float

    //logging for debugging purposes
    //console.log("seed: "+seed);
    //console.log("outcome: "+outcome);

    //variables
    speed = 5; //determines the speed
    timeRequired = ((outcome*400)-p.height/2)/speed/60; //time required to reach outcome
    //("Required time: "+timeRequired+" seconds"); //prints time to check
    num = 1;
    gameOverFlag = false;
    startFlag = false;
    cashOutFlag = false;
    calledApi = false;
    betAllowed = true;
    input = 0;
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
        p.text("Click to cash out!", p.width/2, p.height/2);
      } else if (!gameOverFlag){
        p.fill(0,125,0);
        p.noStroke();
        p.textSize(30);
        p.text("Locked in at: "+myMultiplier+"x", p.width/2, p.height/2);
      }

      measuringLine.show();

      measuringLine.update(speed, outcome, () => {
        gameOverFlag = true;
        let count = measuringLine.y - p.height;
        let timeLapsed = count / speed / 60;
        //console.log("Actual time: " + timeLapsed + " seconds");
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
    p.fill(200);
    p.rect(p.width/2, p.height/2, p.width, p.height);
    
    p.fill(0);
    p.textSize(40);
    p.strokeWeight(2);
    p.text("Your balance: "+getBalance().toFixed(2), p.width/2, p.height/2-200);
    p.text("Choose your bet", p.width/2, p.height/2-75);
    p.text(bet, p.width/2, p.height/2);
    
    betButton("1", p.width/2-140, p.height/2+75);
    betButton("5", p.width/2-70, p.height/2+75);
    betButton("10", p.width/2, p.height/2+75);
    betButton("25", p.width/2+70, p.height/2+75);
    betButton("50", p.width/2+140, p.height/2+75);

    //changes the fill colour of the button based on the startButtonHover function
    if(startButtonHover() && betAllowed){
      p.fill(0,0,255);
    } else if (!betAllowed) {
      p.fill(255,0,0);
    } else {
      p.fill(0,100,255);
    }
    p.stroke(0);
    p.strokeWeight(2);
    p.rect(p.width/2, p.height-100, 200, 50);

    p.fill(255);
    p.textSize(25);
    p.text("Start", p.width/2, p.height-90)

    if(!betAllowed){
      p.noStroke();
      p.fill(255, 0, 0);
      p.text("Bet risk exceeds total balance!", p.width/2, p.height-150)
    }

    //in case the outcome becomes 1, it is forcefully reset, since that would end the game immediately,
    //which doesn't feel fun
    if(outcome == 1){
      //console.log("***Resetting because of outcome: 1***");
      reset();
    }
  };
  
  function betButton(text: string, x: number, y: number){
    if(
      p.mouseX < x+25 && p.mouseX > x-25 &&
      p.mouseY < y+25 && p.mouseY > y-25
    ){
      p.fill(0,100,0);
      input = parseInt(text);
      //console.log("Touching bet: "+input)
    } else {
      p.fill(0,155,0);
    }
    p.stroke(0);
    p.rect(x, y-10, 50);

    p.textSize(25);
    p.noStroke();
    p.fill(0);
    p.text(text, x, y);
  };

  p.mouseClicked = () => {
    if(!startFlag && startButtonHover() && betAllowed){      
      startFlag = true;
    } else if (!startFlag){

      if(getBalance() < input * 10) {
        betAllowed = false;
        bet = input;
        //console.log("Bet of : "+input+" exceeds the potential risk, which could lead to going negative on balance!");
      } else {
        betAllowed = true;
        bet = input;
        //console.log("Bet: "+bet);
      }

    } else if (startFlag && !gameOverFlag && !cashOutFlag) {
      cashOut();
    }
  };

  async function gameEnd() {

    p.stroke(0);
    p.strokeWeight(2);

    if(cashOutFlag){
      p.fill(0,155,0);
      p.square(p.width/2, p.height/2, 200);
      p.fill(255);
      p.text(myMultiplier+"x", p.width/2, p.height/2-30);
      p.text("You won:", p.width/2, p.height/2);
      p.text(winnings.toFixed(2)+"!", p.width/2, p.height/2+30);

      if (calledApi) {
        return;
      }
      calledApi = true;

      //If no bet is picked, it is defaulted to 0, but since the reset is governed normally
      //by the getBalance dependency in rocketgame.tsx, it isn't updated and doesn't reset
      //because a deposit/withdrawal of 0 doesnt make any change to the number.      
      //As such, I am handling that scenario by manually resetting the sketch variables for that scenario.
      if(bet != 0){
        await delay(1500, async () => {
          //saves result to database
          saveResult({
            gameType: "ROCKET",
            gameSeed: seed,
            gameDuration: parseFloat(timeRequired.toFixed(2)),
            multiplierOutcome: outcome+"x",
            gameOutcome: "WIN",
            playerMultiplier: myMultiplier+"x",
            playerBet: bet,
            transactionAmount: "+"+(winnings.toFixed(2))
          });
          //deposits winnings ((bet * multiplier)-bet)
          deposit(parseFloat(winnings.toFixed(2)));
        });
      } else {
        delay(1500, async () => {
          reset();
        })
      }

    } else {
      let loss = (bet * betMultiplier).toFixed(2);

      p.fill(155,0,0);
      p.square(p.width/2, p.height/2,200);
      p.fill(255);
      p.text(betMultiplier+"x", p.width/2, p.height/2-30);
      p.text("You lost:", p.width/2, p.height/2);
      p.text(loss, p.width/2, p.height/2+30);

      if (calledApi) {
        return;
      }
      calledApi = true;

      if(bet != 0){
        await delay(1500, async () => {
          //saves result to database
          saveResult({
            gameType: "ROCKET",
            gameSeed: seed,
            gameDuration: parseFloat(timeRequired.toFixed(2)),
            multiplierOutcome: outcome+"x",
            gameOutcome: "LOSS",
            playerMultiplier: "0x",
            playerBet: bet,
            transactionAmount: "-"+loss
          });
          //withdraws loss (bet * multiplier)
          withdrawal(parseFloat(loss));
        });
      } else {        
        delay(1500, async () => {
          reset();
        })
      }
    }

  };

  //this was such a mess to get working
  //setTimeout is very problematic when functions are async and basically doesn't work
  //if it isn't in an async function itself...
  async function delay(millis: number, callback: () => Promise<any>) {
    await new Promise(resolve => setTimeout(resolve, millis));
    await callback();
  }

  function cashOut() {
    myMultiplier = betMultiplier;

    winnings = (bet*myMultiplier)-bet;
    winnings = parseFloat(winnings.toFixed(2));
    //console.log("You won: "+winnings);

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
    
    //console.log("-----RESET-----");
    //console.log("seed: "+seed);
    //console.log("outcome: "+outcome);

    timeRequired = ( (outcome*400) - p.height/2 ) / speed / 60;
    //console.log("Required time: " + timeRequired + " seconds");
    
    num = 1;
    measuringLine.reset();
    gameOverFlag = false;
    startFlag = false;
    cashOutFlag = false;
    calledApi = false;
    input = 0;
    winnings = 0;
    myMultiplier = 0;
    bet = 0;
  };

  p.keyTyped = () => {
    if (!startFlag){

      if(/\d/.test(p.key)) {
        //Was used to manually write numbers to make bet
        //but this idea was scrapped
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
  /*
  function centeringGuide() { 
    p.strokeWeight(2);
    p.line(0, p.height/2, p.width, p.height/2);
    p.line(p.width/2, 0, p.width/2, p.height);
  }
  */
}