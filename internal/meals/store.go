package meals

import (
	"context"
	"fmt"

	"github.com/nreh1r/meal_app/internal/repository"
)

type Meal struct {
	ID   int64  `json:"id"`
	Name string `json:"name"`
}

type Store struct {
	db repository.DBTX
}

type Ingredient struct {
	Name         string  `json:"name"`
	Quantity     float32 `json:"quantity"`
	QuantityType string  `json:"quantityType"`
	IsSpice      bool    `json:"isSpice"`
}

func NewStore(db repository.DBTX) *Store {
	return &Store{db: db}
}

func (s *Store) Create(ctx context.Context, name string) (*Meal, error) {
	meal := &Meal{}
	err := s.db.QueryRowContext(ctx,
		`INSERT INTO meals (name) VALUES($1)
	     RETURNING id, name`,
		name,
	).Scan(&meal.ID, &meal.Name)
	if err != nil {
		return nil, err
	}

	return meal, nil
}

func (s *Store) Get(ctx context.Context, id int64) (*Meal, error) {
	meal := &Meal{}
	err := s.db.QueryRowContext(ctx,
		`SELECT id, name FROM meals WHERE id = $1`,
		id,
	).Scan(meal.ID, meal.Name)
	if err != nil {
		return nil, err
	}

	return meal, nil
}

func (s *Store) All(ctx context.Context) ([]*Meal, error) {
	rows, err := s.db.QueryContext(ctx, `SELECT id, name FROM meals`)
	if err != nil {
		fmt.Printf("%v+", err)
		return nil, err
	}
	defer rows.Close()

	var meals []*Meal

	for rows.Next() {
		meal := &Meal{}
		if err := rows.Scan(&meal.ID, &meal.Name); err != nil {
			return meals, err
		}

		meals = append(meals, meal)
	}
	if err = rows.Err(); err != nil {
		return meals, err
	}

	return meals, nil
}

func (s *Store) CreateMeal(ctx context.Context, name string) (*Meal, error) {
	meal := &Meal{}
	err := s.db.QueryRowContext(ctx,
		`INSERT INTO meals (name) VALUES($1) RETURNING id`,
		name,
	).Scan(&meal.ID)
	if err != nil {
		return nil, err
	}
	meal.Name = name

	return meal, nil
}

func (s *Store) CreateIngredient(ctx context.Context, name string, quantity float32, isSpice bool, mealId int64, quantity_type string) error {
	_, err := s.db.ExecContext(ctx,
		`INSERT INTO ingredients (name, quantity, is_spice, meal_id, quantity_type)
		 VALUES ($1, $2, $3, $4, $5)`,
		name, quantity, isSpice, mealId, quantity_type)
	if err != nil {
		return err
	}

	return nil
}

func (s *Store) GetIngredients(ctx context.Context, mealId int64) ([]*Ingredient, error) {
	ingredients := make([]*Ingredient, 0)
	res, err := s.db.QueryContext(ctx,
		`SELECT name, quantity, quantity_type, is_spice FROM ingredients WHERE meal_id=$1`,
		mealId,
	)
	if err != nil {
		fmt.Println("Error at the start")
		fmt.Println(err)
		return nil, err
	}
	defer res.Close()

	for res.Next() {
		ingredient := &Ingredient{}
		err := res.Scan(&ingredient.Name, &ingredient.Quantity, &ingredient.QuantityType, &ingredient.IsSpice)
		if err != nil {
			fmt.Println("Error is here")
			return nil, err
		}

		ingredients = append(ingredients, ingredient)
	}

	if err := res.Err(); err != nil {
		return nil, err
	}

	return ingredients, nil
}

func (s *Store) GetIngredientsForSelectedMeals(ctx context.Context, mealIds []int64) (map[int64][]*Ingredient, error) {
	mealMap := make(map[int64][]*Ingredient)
	if len(mealIds) == 0 {
		return mealMap, nil
	}

	args := make([]any, len(mealIds))
	for i, mealId := range mealIds {
		args[i] = mealId
	}

	res, err := s.db.QueryContext(ctx, BuildQueryForSelectedMeals(len(mealIds)), args...)
	if err != nil {
		return nil, err
	}
	defer res.Close()

	for res.Next() {
		var mealId int64
		ingredient := &Ingredient{}
		err := res.Scan(&ingredient.Name, &ingredient.Quantity, &ingredient.QuantityType, &ingredient.IsSpice, &mealId)
		if err != nil {
			return nil, err
		}

		if ingredientSlice, ok := mealMap[mealId]; ok {
			mealMap[mealId] = append(ingredientSlice, ingredient)
		} else {
			mealMap[mealId] = []*Ingredient{ingredient}
		}
	}
	if err := res.Err(); err != nil {
		return nil, err
	}

	return mealMap, nil
}
