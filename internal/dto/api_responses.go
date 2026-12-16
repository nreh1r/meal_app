package dto

import "github.com/nreh1r/meal_app/internal/meals"

type MealsResponse struct {
	Meals []meals.Meal `json:"meals"`
}

type MealResponse struct {
	Meal meals.Meal `json:"meal"`
}

type IngredientsResponse struct {
	Ingredients []Ingredient `json:"ingredients"`
}
