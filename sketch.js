let cover;
let about;
let works;
let subTopics;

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
let dancingQueen;
let leafMe;
let midnightStroll;
let ouch;
let theWaterLedMeToYou;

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


let objectY = 0;
let speed = 0.2;
let sliderX; 
let sliderY; 
let sliderLength = 500; 
let sliderValue = 0; 
let isMoving = false;
let pageIndex = 0;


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
  
  dancingQueen = await loadImage('./assets/dancingqueen.jpg');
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

  //slider
  sliderLength = width-1000;
  //will draw slider out more
  sliderX = width-500;
  sliderY = height/2-120;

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
  else if(pageIndex == 1){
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

 //if need coordinates on screen live:
 fill(255);
 text(`X: ${int(mouseX)}, Y: ${int(mouseY)}`, 20, height-50);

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
  if (pageIndex == 1){
    //treble clef first point
    if (mouseX > 1371 && mouseX < 1371+trebleClef.width
    && mouseY > 218 && mouseY < 218+trebleClef.height
    ){
      isMoving= true;
    }
    if (mouseX > 1371 && mouseX < 1371+doubleEighth.width
    && mouseY > 337 && mouseY < 337+doubleEighth.height
    ){
      isMoving= true;
    }
    //double eighth second point
    else if (mouseX > 1371 && mouseX < 1371+doubleEighth.width
    && mouseY > 337 && mouseY < 337+doubleEighth.height
    ){
      isMoving= true;
    }
    //quarter rest third point
    else if (mouseX > 1371 && mouseX < 1371+quarterRest.width
    && mouseY > 410 && mouseY < 410+quarterRest.height
    ){
      isMoving= true;
    }
    //bass clef fourth point
    else if (mouseX > 1371 && mouseX < 1371+bassClef.width
    && mouseY > 504 && mouseY < 504+bassClef.height
    ){
      isMoving= true;
    }
  }

  if (pageIndex == 2){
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
  if (isMoving && sliderValue < 500) {
    sliderValue += 5;
  }
  //slider knobs
  image(trebleClef, width-30 - sliderValue-50, sliderY, trebleClef.width/8,trebleClef.height/8);
  image(doubleEighth,width-30 - sliderValue-50, sliderY+120, doubleEighth.width/5,doubleEighth.height/5);
  image(quarterRest,width-30 - sliderValue-50, sliderY+200, quarterRest.width/4,quarterRest.height/4);
  image(bassClef,width-30 - sliderValue-50, sliderY+290, bassClef.width/5,bassClef.height/5);
  
  push();
    fill(255);
    noStroke();
    textSize(16);
    textAlign(LEFT);
    text('Mainly digital focus, but I try my best to mix as many disciplines as I can.', width-50 - sliderValue+50, sliderY+50);
  pop();
  
}

function worksPage(){
  image(works,-49,50,works.width/1.2,works.height/1.55);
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
  }
}

function connectPage(){
  background(0);
  fill("white");
  text("Page four", 175, 350);
  fill(255);
  circle(width/2, height/2,100);  
}

function twoDPage(){
  image(subTopics,0,0,width,height);
  fill(54, 40, 21);
  rect(0,0,width,50);

  //art pieces to scroll between
  image(ouch,50,180,ouch.width/5.5,ouch.height/5.5);
  image(theWaterLedMeToYou,200,180,theWaterLedMeToYou.width/6.3,theWaterLedMeToYou.height/6.3);
  image(leafMe,250,180,leafMe.width/3,leafMe.height/3);
  image(dancingQueen,300,180,dancingQueen.width/4.5,dancingQueen.height/4.5);
  image(midnightStroll,350,180,midnightStroll.width/2.3,midnightStroll.height/2.3);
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
