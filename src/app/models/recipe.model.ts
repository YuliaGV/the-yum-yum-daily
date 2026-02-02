export interface Ingredient {
  item: string;
}

export interface InstructionStep {
  stepNumber: number;
  text: string;
  imageUrl?: string;
}

export interface Recipe {
  id?: string;
  title: string;
  description: string;
  coverImageUrl: string;
  authorId: string;
  authorName?: string;
  createdAt: number;

  ingredients: Ingredient[];
  instructions: InstructionStep[];

  // Metadata
  prepTime?: number;
  servings?: number;
}