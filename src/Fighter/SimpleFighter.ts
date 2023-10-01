// Interface representing a simple fighter in the game
interface SimpleFighter {
  lifePoints: number;
  strength: number;
    
  // Method for a fighter to attack another fighter
  attack(enemy: SimpleFighter): void;
  
  // Method to calculate the received damage
  receiveDamage(attackPoints: number): number;
}
  
// Export the SimpleFighter interface
export default SimpleFighter;
