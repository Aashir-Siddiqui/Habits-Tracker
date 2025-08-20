import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export interface Habit {
  id: string;
  name: string;
  frequency: "daily" | "weekly";
  completed: string[];
  createdAt: string;
}

interface HabitState {
  habits: Habit[];
  addHabit: (name: string, frequency: "daily" | "weekly") => void;
  removeHabit: (id: string) => void;
  toggleHabit: (id: string, date: string) => void;
}

const useHabitStore = create<HabitState>()(
  devtools(
    persist(
      (set) => ({
        habits: [],
        addHabit: (name, frequency) => {
          const newHabit: Habit = {
            id: Date.now().toString(),
            name,
            frequency,
            completed: [],
            createdAt: new Date().toISOString(),
          };
          set((state) => ({
            habits: [...state.habits, newHabit],
          }));
        },
        removeHabit: (id) => {
          set((state) => ({
            habits: state.habits.filter((habit) => habit.id !== id),
          }));
        },
        toggleHabit: (id, date) => {
          set((state) => ({
            habits: state.habits.map((habit) =>
              habit.id === id
                ? {
                    ...habit,
                    completed: habit.completed.includes(date)
                      ? habit.completed.filter((d) => d !== date)
                      : [...habit.completed, date],
                  }
                : habit
            ),
          }));
        },
      }),
      { name: "habit-local" }
    )
  )
);

export default useHabitStore;
