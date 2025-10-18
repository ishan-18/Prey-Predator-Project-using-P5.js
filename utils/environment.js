// Draws the sea background with a vertical gradient
function drawSea() {
  // Loop through every horizontal line of the canvas
  for (let y = 0; y < height; y++) {
    // Map current y position to a value between 0 and 1
    let inter = map(y, 0, height, 0, 1);
    // Gradually blend from deep blue (top) to dark navy (bottom)
    let c = lerpColor(color(0, 50, 150), color(0, 20, 50), inter);
    stroke(c); // Set stroke color to the gradient color
    line(0, y, width, y); // Draw a horizontal line across the screen
  }
}

// Draws underwater plants, either in the back or front layer
function drawPlants(backLayer = true) {
  let plantBaseY = height - 10; // Base position of plants near bottom of canvas
  let spacing = 6;              // Horizontal distance between stems
  let time = frameCount * 0.01; // Time variable for plant swaying animation

  if (backLayer) {
    // BACKGROUND layer plants
    for (let x = 0; x < width; x += spacing) {
      // Plant height: 120px plus a noise-based variation
      let h = 120 + noise(x * 0.02) * 60;
      // Gentle sway motion for background plants
      let sway = sin(time * 0.6 + x * 0.04) * 8;
      // Draw dark green stems
      drawSeaweedStem(x, plantBaseY, h, sway, color(0, 100, 50));
    }
  } else {
    // FOREGROUND layer plants
    for (let x = 0; x < width; x += spacing) {
      // Plant height: 80px plus noise variation (different noise seed)
      let h = 80 + noise(x * 0.03 + 1000) * 40;
      // Stronger sway for foreground plants
      let sway = sin(time + x * 0.05) * 14;
      // Draw brighter green stems
      drawSeaweedStem(x, plantBaseY, h, sway, color(0, 180, 60));
    }
  }
}

// Helper function to draw a single seaweed stem
function drawSeaweedStem(x, y, height, sway, stemColor) {
  stroke(stemColor); // Stem color
  strokeWeight(3);   // Thickness of the stem
  noFill();          // No fill since it's just a line

  beginShape();
  // Draw the stem using a series of points (vertices)
  for (let i = 0; i <= height; i += 10) {
    // Offset each vertex sideways based on its height, creating the sway effect
    let offset = sway * (i / height);
    vertex(x + offset, y - i); // Place vertex progressively upward
  }
  endShape(); // Connect vertices into a smooth curve
}
