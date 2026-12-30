package server

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"

	"github.com/nreh1r/meal_app/internal/dto"
	"github.com/nreh1r/meal_app/internal/meals"
	"github.com/nreh1r/meal_app/internal/notifications"
)

func (app *Application) GetMeals(w http.ResponseWriter, r *http.Request) {
	app.Logger.Debug("Getting meals")
	mealData, err := app.MealStore.All(context.Background())
	if err != nil {
		app.Logger.Error(fmt.Sprintf("Error occurred retrieving meals: %+v", err))
		http.Error(w, "could not get meals", http.StatusInternalServerError)
		return
	}

	mealDataToReturn := []meals.Meal{}

	for _, meal := range mealData {
		mealDataToReturn = append(mealDataToReturn, *meal)
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(dto.MealsResponse{Meals: mealDataToReturn})
	app.Logger.Debug("Meals written")
}

func (app *Application) CreateMeal(w http.ResponseWriter, r *http.Request) {
	defer r.Body.Close()

	var requestBody dto.CreateMealRequest
	err := json.NewDecoder(r.Body).Decode(&requestBody)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	meal, err := app.MealStore.CreateMeal(r.Context(), requestBody.Name)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	for _, ingredient := range requestBody.Ingredients {
		app.MealStore.CreateIngredient(r.Context(), ingredient.Name, ingredient.Quantity, ingredient.IsSpice, meal.ID, ingredient.QuantityType)
	}

	json.NewEncoder(w).Encode(dto.MealResponse{Meal: *meal})
	app.Logger.Info(fmt.Sprintf("Meal %d saved", meal.ID))
}

func (app *Application) GetIngredients(w http.ResponseWriter, r *http.Request) {
	params := r.URL.Query()
	app.Logger.Info(fmt.Sprintf("Query Parameters: %+v", params))

	if _, present := params["mealId"]; !present {
		http.Error(w, "mealId parameter required", http.StatusBadRequest)
		return
	}

	mealId, err := strconv.ParseInt(params["mealId"][0], 10, 64)
	if err != nil {
		http.Error(w, "error reading mealId", http.StatusInternalServerError)
		return
	}

	ingredients, err := app.MealStore.GetIngredients(r.Context(), mealId)
	if err != nil {
		http.Error(w, "error retrieving ingredients", http.StatusInternalServerError)
		return
	}

	ingredientsToSend := make([]dto.Ingredient, 0)

	for _, ingredient := range ingredients {
		ingredientsToSend = append(ingredientsToSend, dto.Ingredient{
			Name:         ingredient.Name,
			Quantity:     ingredient.Quantity,
			QuantityType: ingredient.QuantityType,
			IsSpice:      ingredient.IsSpice,
		})
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(dto.IngredientsResponse{Ingredients: ingredientsToSend})
}

func (app *Application) SelectMeals(w http.ResponseWriter, r *http.Request) {
	defer r.Body.Close()

	var requestBody dto.SelectMealsRequest
	err := json.NewDecoder(r.Body).Decode(&requestBody)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	selectedMealsData, err := app.MealStore.GetIngredientsForSelectedMeals(r.Context(), requestBody.Meals)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	selectedMeals, err := app.MealStore.All(r.Context())

	app.Logger.Info(fmt.Sprintf("Selected meals: %+v", selectedMealsData))
	for meal, ingredients := range selectedMealsData {
		app.Logger.Info(fmt.Sprintf("%d: %d", meal, len(ingredients)))
	}
	app.NotificationProvider.SendNotification(notifications.Notification{Message: GenerateMealsMessage(selectedMeals, selectedMealsData)})
}
