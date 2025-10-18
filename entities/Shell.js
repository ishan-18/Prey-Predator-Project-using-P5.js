// Class representing a decorative shell on the seabed
class Shell {
  constructor(x, y) {
    // Position vector of the shell
    this.pos = createVector(x, y);

    // Random pastel-like shell color (light pink/orange tones)
    this.color = color(
      random(200, 255), // Red channel (lighter range)
      random(150, 200), // Green channel
      random(150, 200)  // Blue channel
    );

    // Random size for variety
    this.size = random(12, 20);
  }

  // Draws the shell
  show() {
    push(); // Save current drawing state
    translate(this.pos.x, this.pos.y); // Move origin to shell's position

    // Fill shell with its color and add a light stroke for definition
    fill(this.color);
    stroke(180);
    strokeWeight(1);

    // Begin drawing a wavy circular shape
    beginShape();
    for (let a = 0; a < TWO_PI; a += 0.3) {
      // Create a ripple/wave effect in the shell’s edge
      let r = this.size + sin(a * 3) * 3;
      vertex(r * cos(a), r * sin(a));
    }
    endShape(CLOSE); // Close the shape
    pop(); // Restore previous drawing state
  }
}
