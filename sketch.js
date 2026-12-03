let cover;
let about;

let aboutNote;
let worksNote;
let connectNote;
let trebleClef;
let bassClef;
let doubleEighth;
let quarterRest;

let e;
let g;
let b4;


let objectY = 0;
let speed = 0.2;
let sliderX; 
let sliderY; 
let sliderLength = 500; 
let sliderValue = 0; 
let isMoving = false;
let isDragging = false; 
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
  cover = await loadImage('assets/intro.jpg');
  aboutNote = await loadImage('assets/about note.png');
  worksNote = await loadImage('assets/works.png');
  connectNote = await loadImage('assets/connect.png');
  
  about = await loadImage('assets/aboutver2.jpg');
  trebleClef = await loadImage('assets/trebleclef.png');
  bassClef = await loadImage('assets/bassclef.png');
  doubleEighth = await loadImage('assets/eighth note.png');
  quarterRest = await loadImage('assets/quarterRest.png');

  //music notes
  e = await loadSound('assets/e.m4a');
  g = await loadSound('assets/g.m4a');
  b4 = await loadSound('assets/b4.m4a');

  //slider
  sliderLength = width-1000;
  sliderX = width-70;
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
  }else if(pageIndex == 1){
    aboutPage();
  }else if (pageIndex == 2){
    worksPage();
  }else if (pageIndex ==3){
    connectPage();
  }

 //if need coordinates on screen live:
 fill(255);
 text(`X: ${int(mouseX)}, Y: ${int(mouseY)}`, 20, height-50);

}

function mousePressed(){
  if (pageIndex == 0){
    //about page
    if (mouseX > 352 && mouseX < 352+aboutNote.width
    && mouseY > 172 && mouseY < 172+aboutNote.height
    ){
      pageIndex = 1;
    }

    //works page
    else if (mouseX > 710 && mouseX < 710+worksNote.width/1.5
    && mouseY > 110 && mouseY < worksNote.height/1.5+110){
      pageIndex = 2;
    }

    //connect page
    else if (mouseX > 1056 && mouseX < 1056+connectNote.width/1.5
      && mouseY > 14 && mouseY < connectNote.height/1.5+14){
        pageIndex = 3;
    }
  }

  if (pageIndex == 1){
    if (mouseX > 1371 && mouseX < 1371+trebleClef.width
    && mouseY > 218 && mouseY < 218+trebleClef.height
    ){
      isMoving= true;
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
  
  image(doubleEighth,width-70,height/2,doubleEighth.width/5,doubleEighth.height/5);
  image(trebleClef,width-70,height/2-120,trebleClef.width/8,trebleClef.height/8);
  image(quarterRest,width-70,height/2+75,quarterRest.width/4,quarterRest.height/4);
  image(bassClef,width-70,height/2+170,bassClef.width/5,bassClef.height/5);

  //slider
  if (isMoving && sliderValue < 170) {
    sliderValue += 3;
  }

  image(trebleClef, width-30 - sliderValue-50,sliderY,trebleClef.width/8,trebleClef.height/8);
  push();
    fill(255);
    noStroke();
    textSize(16);
    textAlign(LEFT);
    text('Mainly digital focus, but I try my best to mix as many disciplines as I can.', width-30 - sliderValue-50, sliderY);
  pop();
  
}

function worksPage(){
  background("pink");
  fill("white");
  text("Page Three", 175, 350);
  fill("red");
  circle(width/2, height/2,100);  
}

function connectPage(){
  background(0);
  fill("white");
  text("Page four", 175, 350);
  fill(255);
  circle(width/2, height/2,100);  
}
