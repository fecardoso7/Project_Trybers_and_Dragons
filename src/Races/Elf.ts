// Import the base Race class.
import Race from './Race';

// Define the Elf class, extending the Race class.
class Elf extends Race {
  private _maxLifePoints = 99; // Define the maximum life points for an Elf.
  static countInstances = 0; // Keep track of the number of Elf instances created.

  // Constructor for Elf class.
  constructor(name: string, dexterity: number) {
    super(name, dexterity); // Call the constructor of the base class (Race).
    Elf.countInstances += 1; // Increment the count of Elf instances.
  }

  // Getter method for maxLifePoints.
  get maxLifePoints(): number {
    return this._maxLifePoints;
  }

  // Static method to retrieve the count of Elf instances created.
  static createdRacesInstances(): number {
    return Elf.countInstances;
  }
}

export default Elf; // Export the Elf class as the default export.
