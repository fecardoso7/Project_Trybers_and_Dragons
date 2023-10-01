// Import the Energy interface
import Energy from '../Energy';

// Define the Fighter interface with shuffled order of properties and methods
export default interface Fighter {
  // Optional special attack method that can be implemented by specific Fighters
  special?(enemy: Fighter): void;

  // Method to level up the Fighter
  levelUp(): void;

  // Properties of the Fighter interface
  strength: number;
  defense: number;
  lifePoints: number;
  energy?: Energy;

  // Method to receive damage from an enemy attack and return the remaining life points
  receiveDamage(attackPoints: number): number;

  // Method to perform a basic attack on the enemy Fighter
  attack(enemy: Fighter): void;
}
