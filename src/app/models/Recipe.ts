export interface Ingredient {
  item: string;      // Ej: "Two cups of flour"
}

export interface IngredientSection {
  title: string;     // Ej: "For the dough"
  items: Ingredient[];
}

export interface InstructionStep {
  stepNumber: number;
  text: string;      // The explanation of the step
  imageUrl?: string; // Optional photo for the step
}

export interface Recipe {
  id?: string;
  title: string;
  description: string;
  coverImageUrl: string; // The main photo
  authorId: string;
  createdAt: number;
  
  ingredientSections: IngredientSection[];
  instructions: InstructionStep[];
  
  // Metadata
  prepTime?: number; // preparation time in minutes
  servings?: number; // servings
}