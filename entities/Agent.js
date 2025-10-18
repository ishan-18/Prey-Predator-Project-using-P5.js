// Represents both predators and prey in the simulation
class Agent {
  constructor(x, y, col, type) {
    // Position vector
    this.pos = createVector(x, y);
    // Velocity starts as a random direction
    this.vel = p5.Vector.random2D();
    // Acceleration starts at zero
    this.acc = createVector();
    // Max speed is higher for predators
    this.maxSpeed = type === "predator" ? 3 : 2;
    // Max steering force (how sharply it can turn)
    this.maxForce = 0.15;
    // Color of the agent
    this.col = col;
    // Type: either "predator" or "prey"
    this.type = type;
    // Opacity (for fading when eaten)
    this.opacity = 255;
    // Whether it’s being eaten
    this.beingEaten = false;
  }

  // Apply a force to the agent (affects acceleration)
  applyForce(force) {
    this.acc.add(force);
  }

  // Updates movement and effects each frame
  update() {
    this.vel.add(this.acc);    // Apply acceleration to velocity
    this.pos.add(this.vel);    // Move position by velocity
    this.acc.mult(0);          // Reset acceleration
    this.wrapAround();         // Keep inside canvas boundaries

    // If moving fast enough, create bubbles
    if (this.vel.mag() > 1) spawnBubble(this.pos);
  }

  // Wraps around edges of the screen like in Pac-Man
  wrapAround() {
    if (this.pos.x > width) this.pos.x = 0;
    if (this.pos.x < 0) this.pos.x = width;
    if (this.pos.y > height) this.pos.y = 0;
    if (this.pos.y < 0) this.pos.y = height;
  }

  // Move toward a target (used by predator to chase prey)
  seek(target) {
    let desired = p5.Vector.sub(target.pos, this.pos); // Vector toward target
    let distance = desired.mag(); // How far away target is

    // Predator moves faster when close to prey
    if (this.type === "predator") {
      let speedBoost = map(distance, 0, 200, 5, 3, true);
      this.maxSpeed = speedBoost;
    }

    desired.setMag(this.maxSpeed); // Set desired speed
    let steer = p5.Vector.sub(desired, this.vel); // Steering force
    steer.limit(this.maxForce); // Limit turning ability
    this.applyForce(steer);
  }

  // Prey avoids a predator if it's too close
  avoid(target) {
    let desired = p5.Vector.sub(this.pos, target.pos); // Vector away from target
    let distance = desired.mag();

    if (distance < 150 && this.type === "prey") {
      let escapeBoost = map(distance, 0, 150, 4, 2, true);
      this.maxSpeed = escapeBoost;
      desired.setMag(this.maxSpeed);
      let steer = p5.Vector.sub(desired, this.vel);
      steer.limit(this.maxForce);
      this.applyForce(steer);
    }
  }

  // Prey also avoids the mouse pointer
  avoidMouse(mx, my) {
    let desired = p5.Vector.sub(this.pos, createVector(mx, my));
    let distance = desired.mag();

    if (distance < 100 && this.type === "prey") {
      desired.setMag(this.maxSpeed);
      let steer = p5.Vector.sub(desired, this.vel);
      steer.limit(this.maxForce);
      this.applyForce(steer);
    }
  }

  // Adds small random wandering force
  randomMove() {
    this.applyForce(p5.Vector.random2D().mult(0.05));
  }

  // Fades out agent when eaten
  fadeOut() {
    this.opacity -= 5;
  }

  // Draws the agent
  show() {
    push();
    translate(this.pos.x, this.pos.y);
    rotate(this.vel.heading()); // Face direction of movement
    noStroke();
    fill(red(this.col), green(this.col), blue(this.col), this.opacity);
    if (this.type === "predator") drawFish(40, 20); // Bigger for predator
    else drawFish(20, 10); // Smaller for prey
    pop();
  }
}
