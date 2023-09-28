// Abstract class representing a Race
abstract class Race {
  // Private fields for name and dexterity
  private _name: string;
  private _dexterity: number;

  // Constructor to initialize name and dexterity
  constructor(name: string, dexterity: number) {
    this._name = name;
    this._dexterity = dexterity;
  }

  // Getter for retrieving the name
  public get name() {
    return this._name;
  }

  // Getter for retrieving the dexterity
  public get dexterity() {
    return this._dexterity;
  }

  // Abstract method to get the maximum life points for a race
  abstract get maxLifePoints(): number;

  // Static method for creating instances of different races (to be implemented in subclasses)
  static createdRacesInstances() {
    throw new Error('Not implemented');
  }
}

// Export the Race class as the default export
export default Race;
