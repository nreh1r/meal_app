package server

import (
	"net/http"

	"github.com/julienschmidt/httprouter"
)

func (app *Application) Routes() http.Handler {
	router := httprouter.New()

	router.Handler(http.MethodGet, "/meals", http.HandlerFunc(app.GetMeals))
	router.Handler(http.MethodPost, "/meals", http.HandlerFunc(app.CreateMeal))
	router.Handler(http.MethodGet, "/ingredients", http.HandlerFunc(app.GetIngredients))
	router.Handler(http.MethodPost, "/selection", http.HandlerFunc(app.SelectMeals))

	return CORSMiddleware(router)
}
