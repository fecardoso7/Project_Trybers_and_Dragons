import { EnergyType } from '../Energy';

// Define an abstract class called Archetype.
abstract class Archetype {
  private _name: string;
  private _cost: number;
  private _special: number;

  // Constructor that takes the name as a parameter.
  constructor(name: string) {
    this._name = name;
    this._cost = 0;
    this._special = 0;
  }

  // Getter for the name property.
  get name(): string {
    return this._name;
  }

  // Getter for the special property.
  get special(): number {
    return this._special;
  }

  // Getter for the cost property.
  get cost(): number {
    return this._cost;
  }

  // Abstract method to be implemented by subclasses.
  abstract get energyType(): EnergyType;

  // Static method to be implemented by subclasses to count instances.
  static createdArchetypeInstances(): number {
    throw new Error('Not implemented');
  }
}

export default Archetype;
