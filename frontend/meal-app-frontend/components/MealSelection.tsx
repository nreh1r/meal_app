"use client"

import { submitSelectedMeals } from "@/lib/meals"
import {
    createContext,
    useContext,
    useState,
    type ReactNode
} from "react"

type SelectionContextValue = {
    selectedMealIds: number[]
    toggleMeal: (mealId: number) => void
}

const selectionContext = createContext<SelectionContextValue | null>(null)

function useMealSelection() {
    const context = useContext(selectionContext)

    if (!context) {
        throw new Error("MealSelectionCheckbox must be inside MealSelection")
    }

    return context
}

export function MealSelction({ children }: { children: ReactNode }) {
    const [selectedMealIds, setSelectedMealIds] = useState<number[]>([])
    
    function toggleMeal(mealId: number) {
        setSelectedMealIds((selected) =>
            selected.includes(mealId)
                ? selected.filter((id) => id !== mealId)
                : [...selected, mealId]
        )
    }

    return (
        <selectionContext.Provider value={{ selectedMealIds, toggleMeal }}>
            {children}

            <div className="mt-8 flex justify-center">
                <button
                    type="submit"
                    disabled={selectedMealIds.length === 0}
                    className="rounded-full bg-[#a7b695] px-6 py-3 text-sm font-semibold text-[#182018] transition enabled:hover:bg-[#bdcbb2] disabled:cursor-not-allowed disabled:opacity-40"
                    onClick={() => submitSelectedMeals(selectedMealIds)}
                >
                    Continue with selected meals
                </button>
            </div>
        </selectionContext.Provider>
    )
}

export function MealSelectionCheckbox({ mealId }: {mealId: number}) {
    const { selectedMealIds, toggleMeal } = useMealSelection()

    return (
        <label className="absolute right-6 top-6 z-20 grid size-8 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#151a15]/70 backdrop-blur">
            <input
                type="checkbox"
                checked={selectedMealIds.includes(mealId)}
                onChange={() => toggleMeal(mealId)}
                aria-label="Select this meal"
                className="size-4 cursor-pointer accent-[#a7b695]"
            />
        </label>
    )
}