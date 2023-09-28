// Import required modules
import { EnergyType } from '../Energy';
import Archetype from './Archetype';

// Define the Mage archetype class
export default class Mage extends Archetype {
  // Private fields
  private _energyType: EnergyType;
  private static _instanceCount = 0;

  // Constructor for the Mage archetype
  constructor(name: string) {
    // Call the superclass constructor
    super(name);
    
    // Initialize the energy type and increment the instance count
    this._energyType = 'mana';
    Mage._instanceCount += 1;
  }

  // Getter for the energy type of the Mage archetype
  override get energyType(): EnergyType {
    return this._energyType;
  }

  // Static method to get the total number of Mage archetype instances created
  static override createdArchetypeInstances(): number {
    return Mage._instanceCount;
  }
}
