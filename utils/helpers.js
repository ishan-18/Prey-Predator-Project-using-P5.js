// Spawns "blood" particles at a given position (when predator eats prey)
function spawnBlood(pos) {
  // Create 10 red particles at the given position
  for (let i = 0; i < 10; i++) {
    // true flag marks this particle as blood
    particles.push(new Particle(pos.x, pos.y, color(255, 0, 0), true));
  }
}

// Spawns a "bubble" particle at a given position with a random chance
function spawnBubble(pos) {
  // Only spawn a bubble 10% of the time
  if (random(1) < 0.1) {
    // false flag marks this particle as a bubble
    particles.push(new Particle(pos.x, pos.y, color(200, 220, 255), false));
  }
}

// Creates a new prey agent at given x, y coordinates
function spawnPrey(x, y) {
  // Adds a new prey to the list, with light blue color and type "prey"
  preyList.push(new Agent(x, y, color(100, 200, 255), "prey"));
}
