// Abstract class representing a race in the game
export default abstract class Race {
  // Properties for name and dexterity
  private _name: string;
  private _dexterity: number;

  // Constructor to initialize name and dexterity
  constructor(name: string, dexterity: number) {
    this._name = name;
    this._dexterity = dexterity;
  }

  // Getter method for name property
  get name(): string {
    return this._name;
  }

  // Getter method for dexterity property
  get dexterity(): number {
    return this._dexterity;
  }

  // Abstract method to be implemented by subclasses for max life points
  abstract get maxLifePoints(): number;

  // Static method to create instances of races, to be implemented by subclasses
  static createdRacesInstances(): number {
    throw new Error('Not implemented');
  }
}
