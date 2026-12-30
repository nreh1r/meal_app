package dto

type Ingredient struct {
	Name         string  `json:"name"`
	Quantity     float32 `json:"quantity"`
	QuantityType string  `json:"quantityType"`
	IsSpice      bool    `json:"isSpice"`
}

type CreateMealRequest struct {
	Name        string       `json:"name"`
	Ingredients []Ingredient `json:"ingredients"`
}

type SelectMealsRequest struct {
	Meals []int64 `json:"meals"`
}
