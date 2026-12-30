package meals

import (
	"strings"
	"testing"
)

func TestBuildQueryForSelectedMealsFiltersByMealID(t *testing.T) {
	query := BuildQueryForSelectedMeals(2)

	if !strings.Contains(query, "WHERE meal_id IN ($1,$2)") {
		t.Fatalf("query does not filter by selected meal IDs: %s", query)
	}
}
