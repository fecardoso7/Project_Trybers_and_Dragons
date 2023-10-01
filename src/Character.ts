// Imports for the Character class
import Energy from './Energy';
import Archetype, { Mage } from './Archetypes';
import Fighter from './Fighter';
import getRandomInt from './utils';
import Race, { Elf } from './Races';

// Class representing a Character with Fighter interface
class Character implements Fighter {
  // Private member variables for the Character class
  private _energy: Energy;
  private _dexterity: number;
  private _maxLifePoints: number;
  private _race: Race;
  private _archetype: Archetype;
  private _defense: number;
  private _strength: number;
  private _lifePoints: number;

  // Constructor for creating a Character instance
  constructor(name: string) {
    // Initializing private member variables
    this._strength = getRandomInt(1, 10);
    this._defense = getRandomInt(1, 10);
    this._dexterity = getRandomInt(1, 10);
    this._race = new Elf(name, this._dexterity);
    this._maxLifePoints = this._race.maxLifePoints / 2;
    this._lifePoints = this._maxLifePoints;
    this._archetype = new Mage(name);
    this._energy = {
      type_: this._archetype.energyType,
      amount: getRandomInt(1, 10),
    };
  }

  // Getters for private member variables
  get maxLifePoints() { return this._maxLifePoints; }
  get race() { return this._race; }
  get strength() { return this._strength; }
  get lifePoints() { return this._lifePoints; }
  get energy() { return { ...this._energy }; }
  get dexterity() { return this._dexterity; }
  get archetype() { return this._archetype; }
  get defense() { return this._defense; }

  // Method to receive damage and calculate remaining life points
  receiveDamage(attackPoints: number): number {
    const damage = attackPoints - this._defense;
    if (damage > 0) {
      this._lifePoints -= damage;
    } else {
      this._lifePoints = -1;
    }

    if (this._lifePoints <= 0) this._lifePoints = -1;
    return this._lifePoints;
  }

  // Method to attack an enemy Fighter
  attack(enemy: Fighter): void {
    enemy.receiveDamage(this._strength);
  }

   // Special attack method for the Character
   special(enemy: Fighter): void {
    enemy.receiveDamage(this.strength * 2);
  }

  // Method to level up the Character, increasing stats and resetting energy
  levelUp(): void {
    this._maxLifePoints += getRandomInt(1, 10);
    this._strength += getRandomInt(1, 10);
    this._dexterity += getRandomInt(1, 10);
    this._defense += getRandomInt(1, 10);
    this._energy.amount = 10;

    if (this._maxLifePoints > this.race.maxLifePoints) {
      this._maxLifePoints = this.race.maxLifePoints;
    }
    this._lifePoints = this._maxLifePoints;
  }
} 

// Export the Character class
export default Character;
