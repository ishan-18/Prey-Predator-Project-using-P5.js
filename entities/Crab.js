// Represents a decorative crab that wanders left and right
class Crab {
  constructor(x, y) {
    this.pos = createVector(x, y);     // Position on the canvas
    this.dir = random([1, -1]);        // Initial movement direction (1 = right, -1 = left)
    this.speed = 0.5;                  // Constant movement speed
    this.clawAngle = 0;                // Angle for claw animation
  }

  // Handles crab movement and claw animation
  update() {
    // Move horizontally in the current direction
    this.pos.x += this.speed * this.dir;

    // Occasionally reverse direction
    if (random() < 0.01) this.dir *= -1;

    // Animate claw movement with a sine wave
    this.clawAngle = sin(frameCount * 0.1) * 5;
  }

  // Draws the crab
  show() {
    push();
    translate(this.pos.x, this.pos.y);
    scale(1.2);

    // Main body
    fill(200, 50, 50);
    ellipse(0, 0, 30, 20);

    // Legs (3 lines on each side)
    stroke(200, 50, 50);
    strokeWeight(2);
    for (let i = -1; i <= 1; i += 2) {
      line(i * 12, 5, i * 18, 10);
      line(i * 12, 0, i * 18, 5);
    }

    // Claws
    push();
    rotate(radians(this.clawAngle));   // Rotate claws for animation
    ellipse(-18, -10, 8, 8);           // Left claw
    ellipse(18, -10, 8, 8);            // Right claw
    pop();

    pop();
  }
}
