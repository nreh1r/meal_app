import Link from "next/link"
import { getIngredients, getMeals } from "@/lib/meals"
import { MealSelction, MealSelectionCheckbox } from "./MealSelection";

const cardStyles = [
  "from-[#77533d] via-[#654635] to-[#49362d]",
  "from-[#40553b] via-[#344833] to-[#28392e]",
  "from-[#704b48] via-[#603e3d] to-[#462f33]",
  "from-[#6d6038] via-[#5d522f] to-[#443f2a]",
  "from-[#3c5a5a] via-[#304a4c] to-[#26383e]",
  "from-[#574568] via-[#493b5b] to-[#352e48]",
];

const illustrations = ["🥘", "🍝", "🥗", "🍲", "🍛", "🥙"];

export default async function MealsComponent() {
    const meals = await getMeals()
    const mealsWithIngredients = await Promise.all(
        meals.map(async (meal) => ({
            ...meal,
            ingredients: await getIngredients(meal.id)
        }))
    )

    if (mealsWithIngredients.length === 0) {
        return (
            <div className="rounded-[2rem] border border-dashed border-[#3b4438] bg-[#1d231c] px-6 py-20 text-center">
                <span className="text-4xl" aria-hidden="true">
                   🍽️ 
                </span>
                <p className="mt-4 font-serif text-2xl italic text-[#c4d0b9]">
                    The recipe box is waiting
                </p>
                <p className="mt-2 text-sm text-[#9a9f94]">
                    Add a meal and it will find a place here.
                </p>
            </div>
        )
    }

    return (
        <MealSelction>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {mealsWithIngredients.map((meal, index) => {
                    const previewIngredients = meal.ingredients.slice(0, 2)

                    return (
                        <article
                            key={meal.id}
                            className="group relative isolate overflow-hidden rounded-[2rem] border border-white/[0.05] bg-[#20261f] shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition duration-300 hover:-translate-y-1 hover:border-white/10 hover:shadow-[0_22px_48px_rgba(0,0,0,0.38)]"
                        >
                            <MealSelectionCheckbox mealId={meal.id} />

                            <Link
                                key={meal.id}
                                href={`/meals/${meal.id}`}
                                aria-label={`View ${meal.name} and its ingredients`}
                                className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a6b694]"
                            >
                                <div
                                    className={`relative grid h-64 place-items-center overflow-hidden bg-gradient-to-br ${cardStyles[index % cardStyles.length]}`}
                                >
                                    <div
                                        aria-hidden="true"
                                        className="absolute -right-12 -top-16 size-64 rounded-full border border-white/15"
                                    />
                                    <div
                                        aria-hidden="true"
                                        className="absolute -right-1 -top-5 size-44 rounded-full border border-white/15"
                                    />
                                    <span className="absolute left-6 top-6 rounded-full border border-white/10 bg-[#151a15]/45 px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-white/85 backdrop-blur">
                                        MEAL {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <span className="grid size-44 place-items-center rounded-full border-[9px] border-white/20 bg-[#171b16]/35 text-7xl shadow-[0_18px_36px_rgba(0,0,0,0.28)] transition duration-300 group-hover:scale-105 group-hover:rotate-3">
                                        <span aria-hidden="true">
                                            {illustrations[index % illustrations.length]}
                                        </span>
                                    </span>

                                    <span className="absolute bottom-5 right-5 rounded-full border border-white/10 bg-[#151a15]/50 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur">
                                        {meal.ingredients.length}{" "}
                                        {meal.ingredients.length === 1 ? "ingredient" : "ingredients"}
                                    </span>
                                </div>

                                <div className="min-h-36 p-6">
                                    <div className="flex items-start justify-between gap-3">
                                        <h3 className="text-xl font-semibold tracking-tight text-[#eeefe9]">
                                            {meal.name}
                                        </h3>
                                        <span
                                            aria-hidden="true"
                                            className="grid size-8 shrink-0 place-items-center rounded-full bg-[#2b3429] text-[#c0cdb3] transition group-hover:bg-[#a7b695] group-hover:text-[#182018]"
                                        >
                                            ↗
                                        </span>
                                    </div>

                                    <p className="mt-2 text-sm leading-6 text-[#a0a398]">
                                        {previewIngredients.length > 0
                                            ? previewIngredients
                                                .map((ingredient) => ingredient.name)
                                                .join(" · ")
                                            : "Open to see the details"}
                                        {meal.ingredients.length > previewIngredients.length ? " · ..." : ""}
                                    </p>

                                    <div className="mt-4 h-px bg-white/[0.08]" />
                                    <p className="mt-3 text-[10px] font-bold tracking-[0.17em] text-[#9ba58f]">
                                        HOVER TO SEE INGREDIENTS
                                    </p>
                                </div>

                                <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-linear-to-t from-[#101710]/[0.98] via-[#18231a]/95 to-[#243127]/85 p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#bdcbb2]">
                                        WHAT YOU&apos;LL NEED
                                    </p>
                                    <h3 className="mt-2 text-2xl font-semibold text-white">
                                        {meal.name}
                                    </h3>

                                    <ul className="mt-4 space-y-2">
                                        {meal.ingredients.length > 0 ? (
                                            meal.ingredients.slice(0, 5).map((ingredient, i) => (
                                                <li
                                                    key={`${ingredient.name}-${ingredient.quantity}-${ingredient.quantityType}-${i}`}
                                                    className="flex items-center justify-between gap-4 border-b border-white/15 pb-2 text-sm text-white/90"
                                                >
                                                    <span>
                                                        {ingredient.name}
                                                        {ingredient.isSpice && (
                                                            <span className="ml-2 text-xs text-[#bdcbb2]">
                                                                spice
                                                            </span>
                                                        )}
                                                    </span>
                                                    <span className="shrink-0 text-white/65">
                                                        {ingredient.quantity} {ingredient.quantityType}
                                                    </span>
                                                </li>
                                            )) 
                                        ): (
                                            <li className="text-sm text-white/75">
                                                No ingredients added yet.
                                            </li>
                                        )}
                                    </ul>

                                    {meal.ingredients.length > 5 && (
                                        <p className="mt-3 text-xs text-white/65">
                                            + {meal.ingredients.length - 5} more - open meal for all
                                        </p>
                                    )}
                                </div>
                            </Link>
                        </article>
                    )
                })}
            </div>
        </MealSelction>
    )
}