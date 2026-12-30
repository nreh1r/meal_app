package meals

import (
	"fmt"
	"strings"
)

func BuildQueryForSelectedMeals(numMeals int) string {
	var baseString strings.Builder
	baseString.WriteString("SELECT name, quantity, quantity_type, is_spice, meal_id FROM ingredients WHERE meal_id IN (")
	argStrings := make([]string, 0)

	for idx := range numMeals {
		argStrings = append(argStrings, fmt.Sprintf("$%d", idx+1))
	}

	baseString.WriteString(strings.Join(argStrings, ","))
	baseString.WriteString(")")

	return baseString.String()
}
