package server

import (
	"slices"
	"strconv"
	"strings"

	"github.com/nreh1r/meal_app/internal/meals"
)

func GenerateMealsMessage(selectedMeals []*meals.Meal, selectedMealsData map[int64][]*meals.Ingredient) string {
	var mealsMessage strings.Builder
	for mealId, ingredients := range selectedMealsData {
		index := slices.IndexFunc(selectedMeals, func(m *meals.Meal) bool { return m.ID == mealId })
		if index != -1 {
			mealsMessage.WriteString(selectedMeals[index].Name)
		} else {
			mealsMessage.WriteString(strconv.FormatInt(mealId, 10))
		}
		mealsMessage.WriteString(":\n")

		for idx, ingredient := range ingredients {
			mealsMessage.WriteString("\t")
			mealsMessage.WriteString(strconv.Itoa(idx + 1))
			mealsMessage.WriteString(". ")
			mealsMessage.WriteString(ingredient.Name)
			mealsMessage.WriteString(" ")
			mealsMessage.WriteString(strconv.FormatFloat(float64(ingredient.Quantity), 'f', 2, 32))
			mealsMessage.WriteString(ingredient.QuantityType)
			mealsMessage.WriteString("\n")
		}
	}

	return mealsMessage.String()
}
