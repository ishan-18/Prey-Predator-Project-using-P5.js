// Main game variables
let predator;      // The predator agent (a fish hunting prey)
let preyList = []; // List of all prey agents
let particles = [];// Blood particles when prey is eaten
let plants = [];   // Background plants in the sea
let crabs = [];    // Crab entities
let shells = [];   // Shell entities on the sea floor

function setup() {
  // Create canvas and attach it to the "sketch-holder" div in index.html
  let canvas = createCanvas(1300, 600);
  canvas.parent("sketch-holder");

  // Create the predator at the center of the screen
  predator = new Agent(width / 2, height / 2, color(255, 100, 100), "predator");

  // Create 8 prey at random positions with a blue-ish color
  for (let i = 0; i < 8; i++) {
    preyList.push(
      new Agent(random(width), random(height), color(100, 200, 255), "prey")
    );
  }

  // Create 20 plants with random position, height, and sway offset
  for (let i = 0; i < 20; i++) {
    plants.push({
      x: random(width),         // X position
      height: random(50, 150),  // Plant height
      swayOffset: random(TWO_PI) // Random sway phase for variety
    });
  }

  // Create 3 crabs crawling near the bottom
  for (let i = 0; i < 3; i++) {
    crabs.push(new Crab(random(width), height - 25));
  }

  // Create 8 shells placed randomly near the bottom
  for (let i = 0; i < 8; i++) {
    shells.push(new Shell(random(width), height - random(8, 20)));
  }
}

function draw() {
  // Draw the water background
  drawSea();

  // Draw plants behind all other objects
  drawPlants(true);

  // Show shells on the sea floor
  for (let s of shells) s.show();

  // Update and display all crabs
  for (let c of crabs) {
    c.update();
    c.show();
  }

  // Update prey behavior
  for (let prey of preyList) {
    prey.randomMove();               // Random wandering movement
    prey.avoid(predator);            // Avoid predator
    prey.avoidMouse(mouseX, mouseY); // Avoid mouse pointer (player interaction)
    prey.update();                   // Update movement position
    prey.show();                     // Render prey
  }

  // Find the closest prey for the predator to chase
  let nearest = findNearestPrey();
  if (nearest) predator.seek(nearest); // Move towards nearest prey

  // Update and draw the predator
  predator.update();
  predator.show();

  // Predator eating prey logic
  for (let i = preyList.length - 1; i >= 0; i--) {
    let d = p5.Vector.dist(predator.pos, preyList[i].pos); // Distance to prey
    if (d < 20 && !preyList[i].beingEaten) {               // If close enough and not already eaten
      preyList[i].beingEaten = true;                       // Mark as being eaten
      spawnBlood(preyList[i].pos);                         // Create blood particles
    }
    if (preyList[i].beingEaten) {
      preyList[i].fadeOut();                               // Gradually fade away
      if (preyList[i].opacity <= 0) preyList.splice(i, 1); // Remove from list if invisible
    }
  }

  // Update and display all blood particles
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].show();
    if (particles[i].life <= 0) particles.splice(i, 1);    // Remove dead particles
  }

  // Draw plants in front (adds depth effect)
  drawPlants(false);

  // Display game HUD (score, info, etc.)
  drawHUD();
}

// Finds the prey closest to the predator
function findNearestPrey() {
  let nearest = null;
  let minDist = Infinity;
  for (let prey of preyList) {
    let d = p5.Vector.dist(predator.pos, prey.pos);
    if (d < minDist) {
      minDist = d;
      nearest = prey;
    }
  }
  return nearest;
}

// Spawn prey at mouse position when clicked
function mousePressed() { spawnPrey(mouseX, mouseY); }
// Also spawn prey when dragging mouse
function mouseDragged() { spawnPrey(mouseX, mouseY); }

// Reset predator position to center when spacebar is pressed
function keyPressed() {
  if (key === " ") predator.pos = createVector(width / 2, height / 2);
}
