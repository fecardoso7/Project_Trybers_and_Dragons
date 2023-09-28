// Import necessary modules
import { EnergyType } from '../Energy';
import Archetype from './Archetype';

// Define the Necromancer archetype class
export default class Necromancer extends Archetype {
  // Private fields
  private _energyType: EnergyType;
  private static _instanceCount = 0;

  // Constructor for the Necromancer archetype
  constructor(name: string) {
    // Call the superclass constructor
    super(name);

    // Initialize the energy type and increment the instance count
    this._energyType = 'mana';
    Necromancer._instanceCount += 1;
  }

  // Getter for the energy type of the Necromancer archetype
  override get energyType(): EnergyType {
    return this._energyType;
  }

  // Static method to get the total number of Necromancer archetype instances created
  static override createdArchetypeInstances(): number {
    return Necromancer._instanceCount;
  }
}
