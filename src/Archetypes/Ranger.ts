// Import necessary modules
import { EnergyType } from '../Energy';
import Archetype from './Archetype';

// Define the Ranger archetype class
class Ranger extends Archetype {
  // Private fields
  private _energyType: EnergyType;
  private static _instanceCount = 0;

  // Constructor for the Ranger archetype
  constructor(name: string) {
    // Call the superclass constructor
    super(name);

    // Initialize the energy type and increment the instance count
    this._energyType = 'stamina';
    Ranger._instanceCount += 1;
  }

  // Getter for the energy type of the Ranger archetype
  get energyType(): EnergyType {
    return this._energyType;
  }

  // Static method to get the total number of Ranger archetype instances created
  static createdArchetypeInstances(): number {
    return Ranger._instanceCount;
  }
}

// Export the Ranger archetype class
export default Ranger;
