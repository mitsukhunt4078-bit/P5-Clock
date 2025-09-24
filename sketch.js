let startTime;

function setup() {
  createCanvas(400, 400);
  startTime = millis(); // record when sketch starts
}

function draw() {
  // calculate elapsed time since start
  let elapsed = int((millis() - startTime) / 1000);

  let fakeMinutes = floor(elapsed / 60);
  let fakeSeconds = elapsed % 60;

  // --- background that shifts over time ---
  background((elapsed*3) % 255, 80, 120);

  translate(width/2, height/2);

  // --- orbiting circle (seconds) ---
  let angle = map(fakeSeconds, 0, 60, 0, TWO_PI);
  let orbitX = cos(angle) * 120;
  let orbitY = sin(angle) * 120;

  fill(255, 200, 50);
  ellipse(orbitX, orbitY, 25, 25);

  // --- spiral growth (minutes) ---
  noFill();
  stroke(100, 200, 255);
  strokeWeight(2);
  beginShape();
  for (let a = 0; a < TWO_PI * fakeMinutes; a += 0.1) {
    let r = 5 + a * 2; // radius grows with angle
    let x = cos(a) * r;
    let y = sin(a) * r;
    vertex(x, y);
  }
  endShape();

  // --- text timer ---
  noStroke();
  fill(255);
  textSize(16);
  textAlign(CENTER);
  text("Timer: " + fakeMinutes + "m " + fakeSeconds + "s", 0, 150);
}

// reset timer with R key
function keyPressed() {
  if (key === 'r' || key === 'R') {
    startTime = millis();
  }
}




