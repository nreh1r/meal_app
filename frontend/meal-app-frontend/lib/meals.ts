export type Meal = {
    id: number;
    name: string;
}

export type Ingredient = {
    name: string;
    quantity: number;
    quantityType: string;
    isSpice: boolean;
}

type MealsResponse = {
    meals: Meal[];
}

type IngredientsResponse = {
    ingredients: Ingredient[];
}

const apiBaseUrl = (
    process.env.MEAL_API_URL ?? "http://localhost:8000"
).replace(/\/+$/, "")

async function getJson<T>(path: string): Promise<T> {
    const response = await fetch(`${apiBaseUrl}${path}`, {
        cache: "no-store"
    });

    if (!response.ok) {
        throw new Error(
            `Meal API request failed (${response.status} ${response.statusText}): ${path}`,
        );
    }

    return response.json() as Promise<T>
}

export async function getMeals(): Promise<Meal[]> {
    const data = await getJson<MealsResponse>("/meals")
    return data.meals
}

export async function getIngredients(mealId: number): Promise<Ingredient[]> {
    const data = await getJson<IngredientsResponse>(
        `/ingredients?mealId=${encodeURIComponent(mealId)}`
    )
    
    return data.ingredients
}