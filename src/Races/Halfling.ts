// Import the base Race class.
import Race from './Race';

// Define the Halfling class, extending the Race class.
class Halfling extends Race {
  private _maxLifePoints = 60; // Define the maximum life points for a Halfling.
  static countInstances = 0; // Keep track of the number of Halfling instances created.

  // Constructor for Halfling class.
  constructor(name: string, dexterity: number) {
    super(name, dexterity); // Call the constructor of the base class (Race).
    Halfling.countInstances += 1; // Increment the count of Halfling instances.
  }

  // Getter method for maxLifePoints.
  get maxLifePoints(): number {
    return this._maxLifePoints;
  }

  // Static method to retrieve the count of Halfling instances created.
  static createdRacesInstances(): number {
    return Halfling.countInstances;
  }
}

export default Halfling; // Export the Halfling class as the default export.
