// Class representing particles (either blood or bubbles)
class Particle {
  constructor(x, y, col, isBlood) {
    // Position of the particle
    this.pos = createVector(x, y);

    // Velocity: random direction, speed depends on whether it's blood or bubble
    // Blood moves faster, bubbles slower
    this.vel = p5.Vector.random2D().mult(isBlood ? 1 : 0.5);

    // Base color (RGB values come from the col parameter)
    this.col = col;

    // Particle life (used for fading out)
    this.life = 255;

    // Boolean: true = blood particle, false = bubble particle
    this.isBlood = isBlood;
  }

  // Updates particle position and life
  update() {
    // Move the particle according to its velocity
    this.pos.add(this.vel);

    // Gradually reduce its life (opacity) until it disappears
    this.life -= 4;
  }

  // Renders the particle on the screen
  show() {
    noStroke();
    // Keep original color but reduce alpha based on life
    fill(red(this.col), green(this.col), blue(this.col), this.life);
    // Blood is bigger (8px), bubbles are smaller (5px)
    ellipse(this.pos.x, this.pos.y, this.isBlood ? 8 : 5);
  }
}
