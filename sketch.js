let angle1 = 0;
let thickness = 1;
let thicknessDir = 1;
let starArray = [];
let starOpacity = 255;
let opacityDir = 1;
let shapeArray = [];
let circleOpacity = 255;
let circleRadius = 100;
let circleDir = 1;

function setup() {
  createCanvas(400, 400);

  for (let i = 0; i < 255; i+=1){
    starX = random(0, width);
    starY = random(0, height);
    starColour = random(0, 255);
    starArray.push([starX, starY, starColour]);
  }

  for (let j = 0; j < 10; j+=1){
    shapeX = random(-200, 200);
    shapeY = random(-200, 200);
    shapeHeight = random(10, 50);
    shapeRotation = random(1, 13);
    shapeArray.push([shapeX, shapeY, shapeHeight, shapeRotation]);
    console.log(shapeArray[j])
  }
  angleMode(DEGREES);
  
}

function draw() {


  // draw background first
  background(0);


  // then draw stars
  for (let i = 0; i < starArray.length; i++){
    stroke(255, 255, starArray[i][2], starOpacity);
    strokeWeight(2);
    point(starArray[i][0], starArray[i][1]);
  }

  // then draw shapes
  
  for (let j = 0; j < shapeArray.length; j++){
    push();
    translate(200, 200);
    translate(shapeArray[j][0], shapeArray[j][1]);
    stroke(255, 255, 255, circleOpacity);
    noFill();
    strokeWeight(random(0.5, 3.));
    rotate(shapeArray[j][3]);
    circle(shapeArray[j][0], shapeArray[j][1], shapeArray[j][2], shapeArray[j][2], random(85, 90), random(265, 270));
    shapeArray[j][3] += 1;
    console.log(sin(shapeArray[j][3]));
    circleOpacity = lerp(100, 255, (sin(shapeArray[j][3]+180)+1)*0.5);
    pop();
  }
  

  noStroke(); 
  //strokeWeight(thickness);
  //stroke(225);
  // pop();
  // translate(200, 400);
  // rotate(angle1);
  // fill(200, 200, 200);
  // circle(0, 0, 100, 100);
  // push();


  // if (thickness > 10) {
  //   thicknessDir = -1;
  // }
  // else if (thickness < 3){
  //   thicknessDir = 1;
  // }
  
  //incrementing opacity
  starOpacity += (1 * opacityDir);
  if (starOpacity > 255){
    opacityDir = -1;
  }
  else if (starOpacity < 0){
    opacityDir = 1;
  }

  //   push();
  // translate(200, 200);
  // stroke(250);
  // noFill();
  // rotate(angle1)
  // arc(0, 0, circleRadius, circleRadius, (0 + random(-5, 5)), (180 + random(-5, 5)));
  // pop();
  //incrementing thickness  
  // thickness += (0.05 * thicknessDir);

  // if (circleRadius > 100){
  //   circleDir = -1;
  // }
  // if (circleRadius < 0){
  //   circleDir = 1;
  // }
  // //incrementing circle
  // circleRadius += (1 * circleDir);

  //incrementing angle
  angle1 += 5;


}