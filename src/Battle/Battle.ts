// Import the Fighter class
import Fighter from '../Fighter';

// Define the Battle abstract class
abstract class Battle {
  // Protected property to store the player instance
  protected player: Fighter;

  // Constructor accepting a Fighter instance as a parameter
  constructor(player: Fighter) {
    this.player = player;
  }

  // Abstract method to be implemented by subclasses
  abstract startBattle(): number;
}

// Export the Battle abstract class
export default Battle;
