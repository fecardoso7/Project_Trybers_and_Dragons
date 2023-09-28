// Import necessary modules
import { EnergyType } from '../Energy';
import Archetype from './Archetype';

// Define the Warrior archetype class
class Warrior extends Archetype {
  // Private fields
  private _energyType: EnergyType;
  private static _instanceCount = 0;

  // Constructor for the Warrior archetype
  constructor(name: string) {
    // Call the superclass constructor
    super(name);

    // Initialize the energy type and increment the instance count
    this._energyType = 'stamina';
    Warrior._instanceCount += 1;
  }

  // Getter for the energy type of the Warrior archetype
  get energyType(): EnergyType {
    return this._energyType;
  }

  // Static method to get the total number of Warrior archetype instances created
  static createdArchetypeInstances(): number {
    return Warrior._instanceCount;
  }
}

// Export the Warrior archetype class
export default Warrior;
