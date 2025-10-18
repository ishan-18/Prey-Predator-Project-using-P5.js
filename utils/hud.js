// Draws a heads-up display (HUD) showing game stats
function drawHUD() {
  // Set text color to white
  fill(255);
  // Set font size to 16 pixels
  textSize(16);
  // Disable stroke so text has no outline
  noStroke();

  // Display number of prey still in the game
  text(`Prey Remaining: ${preyList.length}`, 10, 20);

  // Display predator's max speed, formatted with 1 digit before decimal, 2 after
  text(`Predator Speed: ${nf(predator.maxSpeed, 1, 2)}`, 10, 40);
}
