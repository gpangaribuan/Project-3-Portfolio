let font;

//background pages
let cover;
let about;
let works;
let subTopics;
let connect;

//first page elements
let aboutNote;
let worksNote;
let connectNote;
//second page elements
let trebleClef;
let bassClef;
let doubleEighth;
let quarterRest;
//third page elements
let twoD;
let threeD;
let video;
let other;
//2d elements
let leafMe;
let midnightStroll;
let ouch;
let theWaterLedMeToYou;

//music notes
let c4;
let cSharp;
let d;
let dSharp;
let e;
let f;
let fSharp;
let g;
let gSharp;
let a;
let aSharp;
let b4;

//moving variables
let objectY = 0;
let speed = 0.2;
let pageIndex = 0;

//slider stuff
let sliderTrebleX; 
let sliderTrebleY; 
let sliderTrebleLength = 500; 
let sliderTrebleValue = 0; 
let sliderBassX; 
let sliderBassY; 
let sliderBassLength = 500; 
let sliderBassValue = 0; 
let sliderRestX; 
let sliderRestY; 
let sliderRestLength = 500; 
let sliderRestValue = 0; 
let sliderEighthX; 
let sliderEighthY; 
let sliderEighthLength = 500; 
let sliderEighthValue = 0; 
let isMovingTreble = false;
let isMovingBass = false;
let isMovingRest = false;
let isMovingEighth = false;
let trebleDirection = 1;
let bassDirection = 1;
let restDirection = 1;
let eighthDirection = 1;

let scroll = 0;

async function setup() {
  createCanvas(windowWidth, windowHeight);
  describe("Portfolio welcome page.");

  //to change pages based on css text
  document.getElementById("homeButton").addEventListener("click", function() {
  pageIndex = 0;
  });
  document.getElementById("aboutButton").addEventListener("click", function() {
  pageIndex = 1;
  });
  document.getElementById("worksButton").addEventListener("click", function() {
  pageIndex = 2;
  });
  document.getElementById("connectButton").addEventListener("click", function() {
  pageIndex = 3;
  });

  //images
  cover = await loadImage('./assets/intro.jpg');
  aboutNote = await loadImage('./assets/aboutnote.png');
  worksNote = await loadImage('./assets/works.png');
  connectNote = await loadImage('./assets/connect.png');
  subTopics = await loadImage('./assets/sheetmusiccover.jpg');
  connect = await loadImage('./assets/connectwme.jpg');
  
  about = await loadImage('./assets/aboutver2.jpg');
  trebleClef = await loadImage('./assets/trebleclef.png');
  bassClef = await loadImage('./assets/bassclef.png');
  doubleEighth = await loadImage('./assets/eighthnote.png');
  quarterRest = await loadImage('./assets/quarterRest.png');

  works = await loadImage('./assets/projectspage.jpg');
  twoD = await loadImage('./assets/projects2d.jpg');
  threeD = await loadImage('./assets/projects3d.jpg');
  video = await loadImage('./assets/projectsVideo.jpg');
  other = await loadImage('./assets/projectsOther.jpg');
  
  leafMe = await loadImage('./assets/leafme.JPG');
  midnightStroll = await loadImage('./assets/midnightstroll.gif');
  ouch = await loadImage('./assets/ouch.jpg');
  theWaterLedMeToYou = await loadImage('./assets/thewaterledmetoyou.jpg');

  //music notes
  c4 = await loadSound('./assets/c4.m4a');
  cSharp = await loadSound('./assets/csharp.m4a');
  d = await loadSound('./assets/d.m4a');
  dSharp = await loadSound('./assets/dsharp.m4a');
  e = await loadSound('./assets/e.m4a');
  f = await loadSound('./assets/f.m4a');
  fSharp = await loadSound('./assets/fsharp.m4a');
  g = await loadSound('./assets/g.m4a');
  gSharp = await loadSound('./assets/gsharp.m4a');
  a = await loadSound('./assets/a.m4a');
  aSharp = await loadSound('./assets/asharp.m4a');
  b4 = await loadSound('./assets/b4.m4a');

  //font
  font = await loadFont('./assets/tangerine.ttf')

  //sliders
  //treble clef
  sliderTrebleLength = width-1000;
  //will draw slider out more
  sliderTrebleX = width-500;
  sliderTrebleY = height/2-120;
  //bass clef
  sliderBassLength = width-1000;
  sliderBassX = width-500;
  sliderBassY = height/2-120;
  //quarter rest
  sliderRestLength = width-1000;
  sliderRestX = width-500;
  sliderRestY = height/2-120;
  //double eighth
  sliderEighthLength = width-1000;
  sliderEighthX = width-500;
  sliderEighthY = height/2-120;

  cursor('assets/cursorresized.png');
  image(cover,0,0,width,height);
  noStroke();
  fill(54, 40, 21);
  rect(0,0,width,50);
}

function draw() {
  if(pageIndex == 0){
   homePage();
  }
  else if (pageIndex == 1){
    aboutPage();
  }
  else if (pageIndex == 2){
    worksPage();
  }
  else if (pageIndex == 3){
    connectPage();
  }
  else if (pageIndex == 4){
    twoDPage();
  }
  else if (pageIndex == 5){
    threeDPage();
  }
  else if (pageIndex == 6){
    videoPage();
  }
  else if (pageIndex == 7){
    otherPage();
  }

 //if need coordinates live on screen:
 /*fill(255);
 text(`X: ${int(mouseX)}, Y: ${int(mouseY)}`, 20, height-50);*/

}

function mousePressed(){
  if (pageIndex == 0){
    //about page
    if (mouseX > 352 && mouseX < 352+aboutNote.width && mouseY > 172 && mouseY < 172+aboutNote.height){
      pageIndex = 1;
    }

    //works page
    else if (mouseX > 710 && mouseX < 710+worksNote.width/1.5 && mouseY > 110 && mouseY < worksNote.height/1.5+110){
      pageIndex = 2;
    }

    //connect page
    else if (mouseX > 1056 && mouseX < 1056+connectNote.width/1.5
      && mouseY > 14 && mouseY < connectNote.height/1.5+14){
        pageIndex = 3;
    }
  }

  //slider movement on about page
  else if (pageIndex == 1){
    //reset first
    isMovingTreble = false;
    isMovingBass = false;
    isMovingRest = false;
    isMovingEighth = false;

    //treble clef first point
    if (mouseX > width-80-sliderTrebleValue && mouseX < width-80-sliderTrebleValue+trebleClef.width/8 &&
        mouseY > sliderTrebleY && mouseY < sliderTrebleY+trebleClef.height/8){
      isMovingTreble = true;
      if (sliderTrebleValue == 0){
        trebleDirection = 1;
      }
      else {
        trebleDirection = -1;
      }
    }

    //double eighth second point
    else if (mouseX > width-80-sliderEighthValue && mouseX < width-80-sliderEighthValue+doubleEighth.width/5 &&
            mouseY > sliderEighthY+120 && mouseY < sliderEighthY+120+doubleEighth.height/5){
      isMovingEighth = true;
      if (sliderEighthValue == 0){
        eighthDirection = 1;
      }
      else {
        eighthDirection = -1;
      }
    }

    //quarter rest third point
    else if (mouseX > width-80-sliderRestValue && mouseX < width-80-sliderRestValue+quarterRest.width/4 &&
            mouseY > sliderRestY+200 && mouseY < sliderRestY+200+quarterRest.height/4){
      isMovingRest = true;
      if (sliderRestValue == 0){
        restDirection = 1;
      }
      else {
        restDirection = -1;
      }
    }

    //bass clef fourth point
    else if (mouseX > width-80-sliderBassValue && mouseX < width-80-sliderBassValue+bassClef.width/5 &&
            mouseY > sliderBassY+290 && mouseY < sliderBassY+290+bassClef.height/5){
      isMovingBass = true;
      if (sliderBassValue == 0){
        bassDirection = 1;
      }
      else {
        bassDirection = -1;
      }
    }
  }

  else if (pageIndex == 2){
    //clicks into new pages
   if (mouseY > 24 && mouseY < 367){
      if (mouseX > 135 && mouseX < 285){
        pageIndex = 4;
      }
      else if (mouseX > 354 && mouseX < 501){
        pageIndex = 5;
      }
      else if (mouseX > 784 && mouseX < 933){
        pageIndex = 6;
      }
      else if (mouseX > 1202 && mouseX < 1350){
        pageIndex = 7;
      }
    }
    //plays music notes
    if (mouseY > 50 && mouseY < height){
      if (mouseX > 0 && mouseX < 207){
        c4.play();
      }
      else if (mouseX > 207 && mouseX < 428){
        d.play();
      }
      else if (mouseX > 428 && mouseX < 635){
        e.play();
      }
      else if (mouseX > 635 && mouseX < 860){
        f.play();
      }
      else if (mouseX > 1280 && mouseX < width){
        b4.play();
      }
    }
    //these ones have a different height but also music notes
    if (mouseX > 991 && mouseX < 1141 && mouseY > 50 && mouseY < 368){
      gSharp.play();
    }
    else if (mouseX > 860 && mouseX < 1068 && mouseY > 368 && mouseY < height){
      g.play();
    }
    else if (mouseX > 1068 && mouseX < 1280 && mouseY > 368 && mouseY < height){
      a.play();
    }
  }
}

function mouseWheel(event){
   scroll -= event.deltaX;

  if (scroll > 0) {
    scroll = 0;
  }
  else if (scroll < -1070) {
    scroll = -1070;
  }
  return false;
}

function homePage(){
  //background
  image(cover,0,0,width,height);
  fill(54, 40, 21);
  rect(0,0,width,50);
  image(aboutNote,352,172,aboutNote.width/1.5,aboutNote.height/1.5);
  image(worksNote,710,110,worksNote.width/1.5,worksNote.height/1.5);
  image(connectNote,1056,14,connectNote.width/1.5,connectNote.height/1.5);

  //if about note is hovered, note will play and float
  if (mouseX > 352 && mouseX < 352+aboutNote.width
  && mouseY > 172 && mouseY < 172+aboutNote.height
  ){
  e.play();
  objectY = objectY + speed;

  //conditions for floating
  push();
    if (objectY > 10){
      speed = -.2;
    }
    else if (objectY < 0){
      speed = .2;
    }
    //need to reset background so no overlapping
    image(cover,0,0,width,height);
    rect(0,0,width,50);
    image(worksNote,710,110,worksNote.width/1.5,worksNote.height/1.5);
    image(connectNote,1056,14,connectNote.width/1.5,connectNote.height/1.5);
    image(aboutNote, 352, objectY+172,aboutNote.width/1.5,aboutNote.height/1.5);
  pop();
  }

  //works note hovered
  else if (mouseX > 710 && mouseX < 710+worksNote.width/1.5
  && mouseY > 110 && mouseY < worksNote.height/1.5+110){
  g.play();
  objectY = objectY + speed;

  push();
    if (objectY > 10){
      speed = -.2;
    }
    else if (objectY < 0){
      speed = .2;
    }
    image(cover,0,0,width,height);
    rect(0,0,width,50);
    image(aboutNote,352,172,aboutNote.width/1.5,aboutNote.height/1.5);
    image(worksNote,710,110+objectY,worksNote.width/1.5,worksNote.height/1.5);
    image(connectNote,1056,14,connectNote.width/1.5,connectNote.height/1.5);
  pop();
  }

 //connect note hovered
  else if (mouseX > 1056 && mouseX < 1056+connectNote.width/1.5
    && mouseY > 14 && mouseY < connectNote.height/1.5+14){
      b4.play();
      objectY = objectY + speed;

    push();
      if (objectY > 10){
        speed = -.2;
      }

      else if (objectY < 0){
        speed = .2;
      }
      image(cover,0,0,width,height);
      rect(0,0,width,50);
      image(aboutNote,352,172,aboutNote.width/1.5,aboutNote.height/1.5);
      image(worksNote,710,110,worksNote.width/1.5,worksNote.height/1.5);
      image(connectNote,1056,14+objectY,connectNote.width/1.5,connectNote.height/1.5);
    pop();
   }
}

function aboutPage(){
  image(about,0,50,width,height);
  fill(54, 40, 21);
  rect(0,0,width,50);

  //slider
  if (isMovingTreble){
    sliderTrebleValue += 5*trebleDirection;

    //changes direction of slider
    if (sliderTrebleValue >= 500){
      sliderTrebleValue = 500;
      isMovingTreble = false;
    }
    else if (sliderTrebleValue <= 0){
      sliderTrebleValue = 0;
      isMovingTreble = false;
    }
  }
  if (isMovingBass) {
    sliderBassValue += 5*bassDirection;
    if (sliderBassValue >= 500){
      sliderBassValue = 500;
      isMovingBass = false;
    }
    else if (sliderBassValue <= 0){
      sliderBassValue = 0;
      isMovingBass = false;
    }
  }
  if (isMovingRest) {
    sliderRestValue += 5*restDirection;
    if (sliderRestValue >= 500){
      sliderRestValue = 500;
      isMovingRest = false;
    }
    else if (sliderRestValue <= 0){
      sliderRestValue = 0;
      isMovingRest = false;
    }
  }
  if (isMovingEighth) {
    sliderEighthValue += 5*eighthDirection;
    if (sliderEighthValue >= 500){
      sliderEighthValue = 500;
      isMovingEighth = false;
    }
    else if (sliderEighthValue <= 0){
      sliderEighthValue = 0;
      isMovingEighth = false;
    }
  }
  //slider knobs
  image(trebleClef, width-30 - sliderTrebleValue-50, sliderTrebleY, trebleClef.width/8,trebleClef.height/8);
  image(doubleEighth,width-30 - sliderEighthValue-50, sliderEighthY+120, doubleEighth.width/5,doubleEighth.height/5);
  image(quarterRest,width-30 - sliderRestValue-50, sliderRestY+200, quarterRest.width/4,quarterRest.height/4);
  image(bassClef,width-30 - sliderBassValue-50, sliderBassY+290, bassClef.width/5,bassClef.height/5);
  
  push();
    fill(255);
    noStroke();
    textFont(font);
    textSize(40);
    textAlign(LEFT);
    text('Mainly focused on film and mixed media work.', width-50 - sliderTrebleValue+50, sliderTrebleY+50);
    textSize(35);
    text('Most comfortable with traditional 2D and digital 3D art.', width-50 - sliderEighthValue+50, sliderEighthY+140);
    textSize(40);
    text('I want my art to leave people feeling something new.', width-50 - sliderRestValue+50, sliderRestY+230);
    textSize(34);
    text('I believe that right now making art is more important than ever.', width-50 - sliderBassValue+50, sliderBassY+315);
  pop();
  
}

function worksPage(){
  /*image(works,-49,50,works.width/1.2,works.height/1.55);
  fill(54, 40, 21);
  rect(0,0,width,50);

  //changes color and plays note when hovered
  if (mouseY > 24 && mouseY < 367){
    if (mouseX > 135 && mouseX < 285){
      image(twoD,-49,50,works.width/1.2,works.height/1.55);
      cSharp.play();
    }
    else if (mouseX > 354 && mouseX < 501){
      image(threeD,-49,50,works.width/1.2,works.height/1.55);
      dSharp.play();
    }
    else if (mouseX > 784 && mouseX < 933){
      image(video,-49,50,works.width/1.2,works.height/1.55);
      fSharp.play();
    }
    else if (mouseX > 1202 && mouseX < 1350){
      image(other,-49,50,works.width/1.2,works.height/1.55);
      aSharp.play();
    }
  }*/

  image(subTopics,0,0,width,height);
  fill(54, 40, 21);
  rect(0,0,width,50);

  //art pieces to scroll between
  image(ouch,50+scroll,180,ouch.width/5.5,ouch.height/5.5);
  image(theWaterLedMeToYou,625+scroll,180,theWaterLedMeToYou.width/6.3,theWaterLedMeToYou.height/6.3);
  image(leafMe,1015+scroll,180,leafMe.width/4,leafMe.height/4);
  image(midnightStroll,leafMe.width/4+1065+scroll,180,midnightStroll.width/2.4,midnightStroll.height/2.4);
}

function connectPage(){
  image(connect,0,0,width,height);
  fill(54, 40, 21);
  rect(0,0,width,50);
  textSize(70);
  textAlign(LEFT);
  textFont("sans-serif");
  text('linktr.ee/ijotopia',width*2/3-80,200);
  textSize(50);
  textFont(font);
  text('Artist Statement',width*2/3-80,300);
  textFont("sans-serif");
  textSize(13);
  text('This portfolio was inspired by my love of music and playfulness. I wanted to create',width*2/3-80,350);
  text('something unique while also being a placeholder for all my pieces. I love how I could',width*2/3-80,370);
  text('incorporate interactive parts so that others may be immersed as well. Overall I feel like',width*2/3-80,390);
  text('I achieved the feel I wanted. I created everything on Photoshop and designed this website from',width*2/3-80,410);
  text('scratch, including the coding. I learned a lot in this process and successfully created a portfolio.',width*2/3-80,430);
  textSize(10);
  textAlign(RIGHT);
  text('Images sourced from pixabay. Audio sourced from flat.io personal sheet music. All other components made on Photoshop or taken personally.',width-6,height-20)
}

function twoDPage(){
  /*image(subTopics,0,0,width,height);
  fill(54, 40, 21);
  rect(0,0,width,50);

  //art pieces to scroll between
  image(ouch,50+scroll,180,ouch.width/5.5,ouch.height/5.5);
  image(theWaterLedMeToYou,625+scroll,180,theWaterLedMeToYou.width/6.3,theWaterLedMeToYou.height/6.3);
  image(leafMe,1015+scroll,180,leafMe.width/4,leafMe.height/4);
  image(midnightStroll,leafMe.width/4+1065+scroll,180,midnightStroll.width/2.4,midnightStroll.height/2.4);*/
}

function threeDPage(){
  image(subTopics,0,0,width,height);
  fill(54, 40, 21);
  rect(0,0,width,50);
}

function videoPage(){
  image(subTopics,0,0,width,height);
  fill(54, 40, 21);
  rect(0,0,width,50);
}

function otherPage(){
  image(subTopics,0,0,width,height);
  fill(54, 40, 21);
  rect(0,0,width,50);
}
