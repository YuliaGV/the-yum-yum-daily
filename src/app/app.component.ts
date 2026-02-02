import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Recipe } from './models/recipe.model';
import { RecipeService } from './core/services/recipe.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  private recipeService = inject(RecipeService);

  async cargarDatosPrueba() {
    
    const recetasPrueba: Recipe[] = [
      {
        title: 'Carne Molida con Sazón',
        description: 'Carne molida jugosa y bien sazonada, perfecta para acompañar arroz, arepas o tacos.',
        coverImageUrl: 'https://cdn-ilddihb.nitrocdn.com/MgqZCGPEMHvMRLsisMUCAIMWvgGMxqaj/assets/images/optimized/rev-4111502/www.goya.com/wp-content/uploads/2026/01/P08-A_Sazon-The-Perfect-Ground-Beef-1196x560.jpg',
        authorId: 'test-user-123',
        authorName: 'Chef Digital',
        createdAt: Date.now(),

        ingredients: [
          { item: '500g de carne molida' },
          { item: '1/2 cebolla picada' },
          { item: '2 dientes de ajo' },
          { item: 'Comino al gusto' },
          { item: 'Pimentón en polvo' },
          { item: 'Sal y pimienta' },
          { item: 'Aceite vegetal' }
        ],

        instructions: [
          {
            stepNumber: 1,
            text: 'Calienta un poco de aceite en una sartén y sofríe la cebolla y el ajo.'
          },
          {
            stepNumber: 2,
            text: 'Agrega la carne molida y cocina hasta que se dore uniformemente.'
          },
          {
            stepNumber: 3,
            text: 'Añade las especias, mezcla bien y cocina por unos minutos más.'
          }
        ],

        prepTime: 20,
        servings: 4
      },

      {
        title: 'Empanadas Crujientes de Queso y Carne',
        description: 'Empanadas doradas y crujientes, rellenas de carne y queso derretido.',
        coverImageUrl: 'https://cdn-ilddihb.nitrocdn.com/MgqZCGPEMHvMRLsisMUCAIMWvgGMxqaj/assets/images/optimized/rev-4111502/www.goya.com/wp-content/uploads/2026/01/P10-A_Air-Fryer-Cheesy-Beef-Empanadas-1196x560.jpg',
        authorId: 'test-user-123',
        authorName: 'Chef Digital',
        createdAt: Date.now(),

        ingredients: [
          { item: '2 tazas de harina de maíz precocida' },
          { item: '1 taza de agua' },
          { item: '200g de carne molida cocida' },
          { item: '150g de queso rallado' },
          { item: 'Sal al gusto' },
          { item: 'Aceite para freír' }
        ],

        instructions: [
          {
            stepNumber: 1,
            text: 'Mezcla la harina con el agua y la sal hasta obtener una masa suave.'
          },
          {
            stepNumber: 2,
            text: 'Forma discos, rellena con carne y queso, y ciérralos bien.'
          },
          {
            stepNumber: 3,
            text: 'Fríe las empanadas en aceite caliente hasta que estén doradas y crujientes.'
          }
        ],

        prepTime: 30,
        servings: 6
      }
    ];


    try {
      for (const receta of recetasPrueba) {
        await this.recipeService.saveRecipe(receta);
      }
      alert('¡Datos de prueba cargados correctamente!');
    } catch (error) {
      console.error("Error cargando datos:", error);
      alert('Error al cargar datos. Revisa la consola y las reglas de Firebase.');
    }
  }
}
