// src/app/core/services/recipe.service.ts
import { inject, Injectable } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, query, orderBy } from '@angular/fire/firestore';
import { Recipe } from '../../models/recipe.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RecipeService {
  private firestore = inject(Firestore);
  private recipesCollection = collection(this.firestore, 'recipes');

  // Obtain all the list of recipes
  getRecipes(): Observable<Recipe[]> {
    const q = query(this.recipesCollection, orderBy('createdAt', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Recipe[]>;
  }

  // Save a new recipe
  saveRecipe(recipe: Recipe) {
    return addDoc(this.recipesCollection, recipe);
  }
}