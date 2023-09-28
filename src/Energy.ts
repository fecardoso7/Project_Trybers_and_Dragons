// Define a type called EnergyType, which can have the values 'mana' or 'stamina'.
export type EnergyType = 'mana' | 'stamina';

// Define an interface called Energy with properties type_ and amount.
interface Energy {
  type_: EnergyType; // Indicates the type of energy, either 'mana' or 'stamina'.
  amount: number; // Represents the amount of energy available.
}

export default Energy; // Export the Energy interface as the default export.
