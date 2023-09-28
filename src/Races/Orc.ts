// Import the base Race class.
import Race from './Race';

// Define the Orc class, extending the Race class.
class Orc extends Race {
  private _maxLifePoints = 74; // Define the maximum life points for an Orc.
  static countInstances = 0; // Keep track of the number of Orc instances created.

  // Constructor for Orc class.
  constructor(name: string, dexterity: number) {
    super(name, dexterity); // Call the constructor of the base class (Race).
    Orc.countInstances += 1; // Increment the count of Orc instances.
  }

  // Getter method for maxLifePoints.
  get maxLifePoints(): number {
    return this._maxLifePoints;
  }

  // Static method to retrieve the count of Orc instances created.
  static createdRacesInstances(): number {
    return Orc.countInstances;
  }
}

export default Orc; // Export the Orc class as the default export.
