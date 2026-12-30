package server

import (
	"log/slog"

	"github.com/nreh1r/meal_app/internal/meals"
	"github.com/nreh1r/meal_app/internal/notifications"
)

type Application struct {
	Logger               *slog.Logger
	MealStore            *meals.Store
	NotificationProvider notifications.Provider
}
