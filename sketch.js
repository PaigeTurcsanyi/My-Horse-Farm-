//My Horse Farm
//Paige Turcsanyi

//references : https://www.youtube.com/watch?v=fNWqZeTG4Aw
//https://p5js.org/reference/p5.Image/getCurrentFrame/,
//p5js objects, classes, framecount, other p5js reference

let state
state = 'home' //for debugging
let horses = []; //array to store horses
let selectedhorse = 0 //for debugging,switch horse
let coins = 50 //start with no coins
let competebgx = 0 //to move scrolling background
let coinwin = 0 //sets random amount of coins to win
let jumptimer = 0 // timer to track frames across jumping animaton
let isJumping = false; //tracks when horse is jumping or not
let jumpFrameCounter = 0; //tracks the jumping frame of the animaton
let horseY = 0 // allows horse to move upwards when jumping
let jumpX = 800 //scrolling jump x 
let extra = 0 // space between two jumps - red and blue
let jumpcount = 0 //counts current cleared jump
//variables to check if jumps were passed
let jump1passed = false
let jump2passed = false
let click = 0 //timer to prevent double clicks
//flags to ensure horses arent bought twice
let baileybought = false
let bettybought = false

function preload() {
  //Images
  homescreen = loadImage('homescreenfarm.png');
  barnInside = loadImage('barnInside.png');
  competelight = loadImage('competelight.png');
  shoplight = loadImage('shoplight.png');
  exitlight = loadImage('exitlight.png');
  enterlight = loadImage('enterlight.png');
  redJump = loadImage('redJump.png');
  blueJump = loadImage('blueJump.png');
  competebg = loadImage('competebg.png');
  failurescreen = loadImage('failurescreen.png');
  victoryscreen = loadImage('victoryscreen.png')
  //red horse images
  //running
  red1 = loadImage('red1.png');
  red2 = loadImage('red2.png');
  red3 = loadImage('red3.png');
  //jumping
  redjump1 = loadImage('redjump1.png');
  redjump2 = loadImage('redjump2.png');
  redjump3 = loadImage('redjump3.png');
  //black horse images
  //running
  black1 = loadImage('black1.png');
  black2 = loadImage('black2.png');
  black3 = loadImage('black3.png');
 //jumping
  blackjump1 = loadImage('blackjump1.png');
  blackjump2 = loadImage('blackjump2.png');
  blackjump3 = loadImage('blackjump3.png');
  //brown horse images
  //running
  brown1 = loadImage('brown1.png');
  brown2 = loadImage('brown2.png');
  brown3 = loadImage('brown3.png');
  //jumping
  brownjump1 = loadImage('brownjump1.png');
  brownjump2 = loadImage('brownjump2.png');
  brownjump3 = loadImage('brownjump3.png');
  choosehorse = loadImage('choosehorse.png');
  savvybutton = loadImage('savvybutton.png');
  baileybutton = loadImage('baileybutton.png');
  baileybuttondark = loadImage('baileybuttondark.png');
  bettybutton = loadImage('bettybutton.png');
  bettybuttondark = loadImage('bettybuttondark.png');
  shopscreen = loadImage('shopscreen.png');
  exit = loadImage('exit.png');
  baileyhead = loadImage('baileyhead.png')
  savvyhead = loadImage('savvyhead.png')
  bettyhead = loadImage('bettyhead.png')
  baileyshop = loadImage('baileyshop.png')
  bettyshop = loadImage('bettyshop.png')
  baileyshopdark = loadImage('baileyshopdark.png')
  bettyshopdark = loadImage('bettyshopdark.png')

  //fonts
  pixel = loadFont('rainyhearts.ttf');
  
  //Music
  music = loadSound('Cute8bit.mp3')
}
//creates the 3 horses, storing name, colour(to keep track), locked/unlocked stat, and running/jumping animation frames
class Horse {
  constructor(name, colour, unlocked, runframes, jumpframes) {
    this.name = name; //name stored
    this.colour = colour;
    this.unlocked = unlocked; //controls if horse is availible to user or not
    this.runFrames = runframes;   // array of running images
    this.jumpFrames = jumpframes; // array of jumping images
    this.currentFrame = 0;  // Keeps track of which frame we're on
  }

  // Returns the correct running animation frame based on currentFrame
  getRunFrame() {
    return this.runFrames[this.currentFrame % this.runFrames.length];
  }

  // Returns the correct jumping animation frame based on currentFrame
  getJumpFrame() {
    return this.jumpFrames[this.currentFrame % this.jumpFrames.length];
  }

  // Increases frame by 1 when called
  updateFrame() {
    this.currentFrame++;
  }
}

function setup() {
  music.loop() //always play same music
  extra = int(random(200,500)) //sets random jump spacing
  coinwin = int(random(10,30)) //sets first competition winnings
  createCanvas(400, 300);
  textSize(30);
  textFont(pixel);
  stroke(255);
  fill(255);
  // images needed to be resized for running
red1.resize(red1.width * 0.6, red1.height * 0.6);
red2.resize(red2.width * 0.6, red2.height * 0.6);
red3.resize(red3.width * 0.6, red3.height * 0.6);
redjump1.resize(redjump1.width * 0.6, redjump1.height * 0.6);
redjump2.resize(redjump2.width * 0.6, redjump2.height * 0.6);
redjump3.resize(redjump3.width * 0.6, redjump3.height * 0.6);

black1.resize(black1.width * 0.6, black1.height * 0.6);
black2.resize(black2.width * 0.6, black2.height * 0.6);
black3.resize(black3.width * 0.6, black3.height * 0.6);
blackjump1.resize(blackjump1.width * 0.6, blackjump1.height * 0.6);
blackjump2.resize(blackjump2.width * 0.6, blackjump2.height * 0.6);
blackjump3.resize(blackjump3.width * 0.6, blackjump3.height * 0.6);

brown1.resize(brown1.width * 0.6, brown1.height * 0.6);
brown2.resize(brown2.width * 0.6, brown2.height * 0.6);
brown3.resize(brown3.width * 0.6, brown3.height * 0.6);
brownjump1.resize(brownjump1.width * 0.6, brownjump1.height * 0.6);
brownjump2.resize(brownjump2.width * 0.6, brownjump2.height * 0.6);
brownjump3.resize(brownjump3.width * 0.6, brownjump3.height * 0.6);

  //create 3 horses, savvy, betty, and bailey
  horses.push(new Horse(
    "Savvy", "brown", true,
    [brown1, brown2, brown3], //frames for running established
    [brownjump1, brownjump2, brownjump3] //frames for jumping
  ));

  horses.push(new Horse(
    "Betty", "black", false,
    [black1, black2, black3],//frames for running established
    [blackjump1, blackjump2, blackjump3]//frames for jumping
  ));

  horses.push(new Horse(
    "Bailey", "red", false,
    [red1, red2, red3],//frames for running established
    [redjump1, redjump2, redjump3]//frames for jumping
  ));
}

function draw() {
  background(220);
  //home screen
  if (state == 'home') {
    image(homescreen, 0, 0);
    if (mouseX > 130 && mouseX < 270 && mouseY > 170 && mouseY < 220) {
      image(enterlight, 0, 0); //mouseover
    }
  }

  if (state == 'barn') {
    click +=1
    image(barnInside, 0, 0);
    if (mouseX > 10 && mouseX < 120 && mouseY > 5 && mouseY < 40) {
      image(exitlight, 0, 0);//mouseover
    }
    if (mouseX > 280 && mouseX < 390 && mouseY > 250 && mouseY < 280) {
      image(competelight, 0, 0);//mouseover
    }
    if (mouseX > 280 && mouseX < 390 && mouseY > 5 && mouseY < 40) {
      image(shoplight, 0, 0);//mouseover
    }
        // Display heads of unlocked horses
    if (horses[0].unlocked) {
      image(savvyhead, 0, 0); // Always unlocked
    }
    if (horses[1].unlocked) {
      image(bettyhead, 0, 0); // Betty
    }
    if (horses[2].unlocked) {
      image(baileyhead, 0, 0); // Bailey
    }

    //print(coins); // for debugging
  }

  if (state == 'choosehorse') {
    image(choosehorse, 0, 0);

    // Always show Savvy’s button as lit
    image(savvybutton, 0, 0);

    // Show Bailey's button depending on unlock status
    if (horses[2].unlocked) {
      image(baileybutton, 0, 0);//unlocked button
    } else {
      image(baileybuttondark, 0, 0); //dull button for locked
    }

    // Show Betty's button depending on unlock status
    if (horses[1].unlocked) {
      image(bettybutton, 0, 0); //unlocked button
    } else {
      image(bettybuttondark, 0, 0);//dull button for locked
    }
  }

  if (state == 'compete') {
  if (isJumping) jumptimer--; // decrease timer for jump if jumping
    if (!isJumping) horseY = 0 // reset y value when not jumping to 0 to avoid climbing up
    //draw background
    image(competebg, competebgx, 0);
    image(competebg, competebgx + 800, 0);
    //draw a red and a blue jump
    image(redJump,jumpX,200)
    image(blueJump,jumpX+extra,200)
    //scroll layers to the left
    competebgx -= 4;
    jumpX -=4;
    //display jumps left to go until win
    text('Jumps : '+jumpcount + '/'+coinwin,220,30)
    //move bg back to start
    if (competebgx <= -800) competebgx = 0;
    
    //collision detection for leading jump 
    if (!isJumping && jumpX <=120 && jumpX >=40 ) {
      extra = random(200,500) //change gap value
      jumpX = 800
      jumpcount = 0
      state = 'failure'
    }
     //collision detection for following jump 
    if (!isJumping && jumpX <=(120- extra) && jumpX >=(40-extra) ) {
      extra = random(200,500) //change gap value
      jumpX = 800 //reset jump to beginning
      jumpcount = 0 //reset jumps cleared
      state = 'failure'
    }
    let horse = horses[selectedhorse];
    if (jumptimer <=0) {
      jumptimer = 0 //ensure jumptimer is never negative
      isJumping = false //keep it off
    }
  
  
  if (isJumping) { //when the horse is in its jumping sequence
    if (jumptimer >21) horseY -=6 //pushes horse up
    if (jumptimer <22) horseY +=6 //horse falls back down
    // Show jump animation
    let jumpframe;
      if (jumptimer > 35) {
        jumpframe = horse.jumpFrames[0]; // prepare to jump
      } else if (jumptimer > 20) {
        jumpframe = horse.jumpFrames[1]; // mid air
      } else {
        jumpframe = horse.jumpFrames[2]; // falling
      }

      image(jumpframe, -20, horseY + 100);// draws the jumping image depending on the frame


    // After showing all jump frames, stop jumping
    if (jumpFrameCounter >= horse.jumpFrames.length) {
      isJumping = false;
      jumpFrameCounter = 0; //resets to initial frame
      horse.currentFrame = 0; // reset for no glitch 
    }
  } else {
    // Running animation
    if (frameCount % 8 == 0) { //slows down animation a bit so not crazy
      horse.updateFrame(); //switch the frame every 8 frames
    }

    image(horse.getRunFrame(), -20, horseY+100); //draws running image depending on frame
  }
    if (jumpX == 0) jumpcount +=1 //increase score by 1
  //when second jump is cleared
    if ((jumpX+extra) <=-10 ) {
      jumpcount +=1  //add to score
      extra = random(200,500) //change gap value
      jumpX = 800 ///reset the value
    }
    if (jumpcount == coinwin) {//when total jumps achieved 
      extra = random(200,500) //change gap value
      jumpX = 800 //reset jump position
      jumpcount = 0 //reset score
      state = 'victory' //go to victory screen
    }
}
 
  if (state == 'failure') {
    image(failurescreen, 0, 0); //show failure message
  }

  if (state == 'victory') {
    image(victoryscreen, 0, 0) ;//show victory message
    text(coinwin, 210, 180); //show how manny coins were won 
  }
  if (state == 'shop') {
    image(shopscreen,0,0)// show shop screen
    text(coins,340,40) //show user's coins
    image(exit,0,20) //show exit button
    if (mouseX > 10 && mouseX < 120 && mouseY > 20 && mouseY < 50) {
      image(exitlight, 0, 20); //mouseover effect
    }
    image(baileyshop,0,0)
    image(bettyshop,0,0)
    if(baileybought) image(baileyshopdark,0,0)
    if(bettybought) image(bettyshopdark,0,0)
  }
}

function mousePressed() {
  if (state == 'home') {
    //enter button
    if (mouseX > 130 && mouseX < 270 && mouseY > 170 && mouseY < 220) {
      state = 'barn'; 
    }
  }
  //shop
  if (state == 'shop') {
    //exit button to barn
    if (mouseX > 10 && mouseX < 120 && mouseY > 20 && mouseY < 50) {
      click = 0 //timer to prevent double click
      state = 'barn';
    }
    //if clicked on betty to purchase
    if(mouseX > 60 && mouseX < 175 && mouseY > 95 && mouseY < 210 && coins>= 60 && !bettybought){
      coins-=60//subtracts coins
      horses[1].unlocked = true; //unlocks betty from array
      bettybought = true //prevents from being bought again
    }
    //if clicked on bailey to purchase
    if(mouseX > 220 && mouseX < 330 && mouseY > 95 && mouseY < 210 && coins>= 10 && !baileybought){
      coins-=100 //subtracts coins
      horses[2].unlocked = true; //unlocks bailey from array
      baileybought = true //prevents from being bought again
    }
  }
  //when in barn
  if (state == 'barn') {
    //exit button to homepage
    if (mouseX > 10 && mouseX < 120 && mouseY > 5 && mouseY < 40 && click >2) {
      state = 'home'; 
    }
    //competebutton to select horse
    if (mouseX > 280 && mouseX < 390 && mouseY > 250 && mouseY < 280) {
      state = 'choosehorse';
    }
    //shop button to shop page
    if (mouseX > 280 && mouseX < 390 && mouseY > 5 && mouseY < 40) {
      state = 'shop';
    }
  }
  if (state == 'choosehorse') {
  // Savvy (always selectable)
  if (mouseX > 15 && mouseX < 130 && mouseY > 150 && mouseY < 180) {
    selectedhorse = 0; //select savvy
    state = 'compete'; //begin competition
  }

  // Betty i 1 — only if unlocked
  if (mouseX > 140 && mouseX < 260 && mouseY > 150 && mouseY < 180) {
    if (horses[1].unlocked) {
      selectedhorse = 1; //select betty
      state = 'compete'; //begin competition
    }
  }

  // Bailey i 2 — only if unlocked
  if (mouseX > 270 && mouseX < 390 && mouseY > 150 && mouseY < 180) {
    if (horses[2].unlocked) {
      selectedhorse = 2; //select bailey
      state = 'compete';//begin competition
    }
  }
}
  print(mouseX,mouseY) //for finding x,y
}

function keyPressed() {
  //when r is pressed
  if ((state == 'failure' || state == 'victory') && keyCode == 82) {
    if (state == 'victory') coins += coinwin; //add the coin winnings to the coins user has
    coinwin = int(random(10,30))
    state = 'barn'; //return home 
  }
  //when spacebar is pressed
  if(state == 'compete' && isJumping == false && keyCode == 32) {
    isJumping = true //set jumping flag to true
    jumptimer = 42 //begin jumping counter, 42 frames.
  }
}
