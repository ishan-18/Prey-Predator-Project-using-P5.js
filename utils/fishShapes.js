// Draws a simple fish shape using an ellipse for the body and a triangle for the tail
function drawFish(length, height) {
  // Body: an ellipse centered at (0,0)
  // 'length' is the horizontal size, 'height' is the vertical size
  ellipse(0, 0, length, height);

  // Tail: a triangle positioned to the left of the body
  triangle(
    -length / 2, 0,                  // Point where tail connects to body (center-left)
    -length / 2 - height / 2, -height / 2, // Upper tail tip
    -length / 2 - height / 2, height / 2   // Lower tail tip
  );
}
