import Link from "next/link"
import { notFound } from "next/navigation"
import { getIngredients, getMeals } from "@/lib/meals"

type MealPageProps = {
    params: Promise<{ id: string }>
}

export default async function MealPage({ params }: MealPageProps) {
    const { id } = await params
    const mealId = Number(id)

    if (!Number.isInteger(mealId) || mealId < 1) {
        notFound();
    }

    const meals = await getMeals()
    const meal = meals.find((item) => item.id === mealId)

    if (!meal) {
        notFound();
    }

    const ingredients = await getIngredients(meal.id)

    return (
        <main className="min-h-screen bg-[#111510] px-6 py-8 text-[#eeefe9] sm:px-10 sm:py-12">
            <div className="mx-auto max-w-5xl">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#a5ae9c] transition hover:text-[#d4dfca]"
                >
                    <span aria-hidden="true">←</span> All meals
                </Link>

                <article className="mt-8 overflow-hidden rounded-[2.5rem] border border-white/[0.05] bg-[#1b211a] shadow-[0_16px_55px_rgba(0,0,0,0.32)]">
                    <header className="relative overflow-hidden bg-[#26372b] px-7 py-12 text-white sm:px-12 sm:py-16">
                        <div
                            aria-hidden="true"
                            className="absolute -right-20 -top-36 size-[28rem] rounded-full border border-white/10"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute -right-4 -top-20 size-80 rounded-full border border-white/10"
                        />
                        <span
                            aria-hidden="true"
                            className="absolute bottom-6 right-10 text-8xl opacity-30 sm:right-16 sm:text-9xl"
                        >
                            🍲
                        </span>

                        <div className="relative max-w-2xl">
                            <p className="inline-flex rounded-full border border-white/10 bg-black/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-[#cbd7c2]">
                                FROM YOUR COLLECTION
                            </p>
                            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
                                {meal.name}
                            </h1>
                            <p className="mt-5 max-w-md text-sm leading-6 text-white/70">
                                The ingredients for this meal, gathered in one place.
                            </p>
                        </div>
                    </header>

                    <div className="grid gap-10 px-7 py-9 sm:px-12 sm:py-12 lg:grid-cols-[1fr_240px]">
                        <section aria-labelledby="ingredients-heading">
                            <div className="mb-6 flex items-end justify-between gap-4">
                                <div>
                                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#9ba58f]">
                                        GATHER YOUR INGREDIENTS
                                    </p>
                                    <h2
                                        id="ingredients-heading"
                                        className="mt-2 text-2xl font-semibold tracking-tight"
                                    >
                                        What you&apos;ll need
                                    </h2>
                                </div>
                                <span className="rounded-full border border-[#3a4436] bg-[#252d23] px-3 py-1.5 text-xs font-medium text-[#c0cdb3]">
                                    {ingredients.length}{" "}
                                    {ingredients.length === 1 ? "item" : "items"}
                                </span>
                            </div>

                            {ingredients.length > 0 ? (
                                <ul className="divide-y divide-white/[0.08]">
                                    {ingredients.map((ingredient, index) => (
                                        <li
                                            key={`${ingredient.name}-${ingredient.quantity}-${ingredient.quantityType}`}
                                            className="flex items-center justify-between gap-4 py-4"
                                        >
                                            <div className="flex min-w-0 items-center gap-4">
                                                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#2a3328] text-xs font-semibold text-[#b3c0a7]">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>
                                                <div className="min-w-0">
                                                    <p className="truncate font-medium text-[#e5e8df]">
                                                        {ingredient.name}
                                                    </p>
                                                    {ingredient.isSpice && (
                                                        <p className="mt-0.5 text-xs text-[#9ba58f]">
                                                            Spice
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            <span className="shrink-0 text-sm text-[#a0a398]">
                                                {ingredient.quantity} {ingredient.quantityType}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="rounded-2xl border border-white/[0.04] bg-[#20261f] px-5 py-8 text-sm text-[#a0a398]">
                                    No ingredients have been added to this meal yet.
                                </p>
                            )}
                        </section>

                        <aside className="h-fit rounded-3xl border border-white/[0.05] bg-[#232a21] p-6">
                            <span
                                aria-hidden="true"
                                className="grid size-11 place-items-center rounded-2xl bg-[#30392d] text-xl text-[#d3d9c6]"
                            >
                                *
                            </span>
                            <p className="mt-5 text-[10px] font-bold tracking-[0.18em] text-[#9ba58f]">
                                A NOTE FOR YOURSELF
                            </p>
                            <p className="mt-2 font-serif text-xl italic leading-snug text-[#d4dfca]">
                                Good things start with what&apos;s on the list.
                            </p>
                            <div className="mt-5 h-px bg-white/[0.09]" />
                            <p className="mt-4 text-xs leading-5 text-[#a0a398]">
                                Ingredient quantities and types are shown as saved for this
                                meal.
                            </p>
                        </aside>
                    </div>
                </article>
            </div>
        </main>
    )
}