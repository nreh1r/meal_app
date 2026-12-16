package server

import (
	"log/slog"

	"github.com/nreh1r/meal_app/internal/meals"
)

type Application struct {
	Logger    *slog.Logger
	MealStore *meals.Store
}
