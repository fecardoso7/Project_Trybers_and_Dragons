// Import the base Race class.
import Race from './Race';

// Define the Dwarf class, extending the Race class.
class Dwarf extends Race {
  private _maxLifePoints = 80; // Define the maximum life points for a Dwarf.
  static countInstances = 0; // Keep track of the number of Dwarf instances created.

  // Constructor for Dwarf class.
  constructor(name: string, dexterity: number) {
    super(name, dexterity); // Call the constructor of the base class (Race).
    Dwarf.countInstances += 1; // Increment the count of Dwarf instances.
  }

  // Getter method for maxLifePoints.
  get maxLifePoints(): number {
    return this._maxLifePoints;
  }

  // Static method to retrieve the count of Dwarf instances created.
  static createdRacesInstances(): number {
    return Dwarf.countInstances;
  }
}

export default Dwarf; // Export the Dwarf class as the default export.
